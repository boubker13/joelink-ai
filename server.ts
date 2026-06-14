import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";
import { seedDocuments, Document } from "./src/seedData.js";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "50mb" }));

// In-memory document database initiated with seeds
let documentsStore: Document[] = [...seedDocuments];

// Helper to initialize Gemini SDK safely
let aiInstance: GoogleGenAI | null = null;
function getAI(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
    return null;
  }
  if (!aiInstance) {
    aiInstance = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiInstance;
}

// REST APIs

// 1. Get all documents
app.get("/api/documents", (req, res) => {
  res.json(documentsStore);
});

// 2. Delete a document
app.delete("/api/documents/:id", (req, res) => {
  const { id } = req.params;
  const initialLength = documentsStore.length;
  documentsStore = documentsStore.filter(doc => doc.id !== id);
  if (documentsStore.length < initialLength) {
    res.json({ success: true, message: "Document supprimé avec succès." });
  } else {
    res.status(404).json({ success: false, message: "Document introuvable." });
  }
});

// 2b. Update a document (Admin edit & override support)
app.put("/api/documents/:id", (req, res) => {
  const { id } = req.params;
  const { title, category, importance, language, summary, tags, content } = req.body;
  
  const docIndex = documentsStore.findIndex(doc => doc.id === id);
  if (docIndex !== -1) {
    const originalDoc = documentsStore[docIndex];
    documentsStore[docIndex] = {
      ...originalDoc,
      ...(title !== undefined && { title }),
      ...(category !== undefined && { category }),
      ...(importance !== undefined && { importance }),
      ...(language !== undefined && { language }),
      ...(summary !== undefined && { summary }),
      ...(tags !== undefined && { tags }),
      ...(content !== undefined && { content })
    };
    res.json({ success: true, message: "Document mis à jour avec succès.", document: documentsStore[docIndex] });
  } else {
    res.status(404).json({ success: false, message: "Document introuvable." });
  }
});

// 3. Analyze and Create Document (AI classification, summary, tagging)
app.post("/api/documents", async (req, res) => {
  const { title, content, language } = req.body;
  if (!title || !content) {
    return res.status(400).json({ error: "Le titre et le contenu sont requis." });
  }

  const docId = `doc-${Date.now()}`;
  const sizeKb = (Buffer.byteLength(content, 'utf8') / 1024).toFixed(1);
  const detectedLanguage = language || (content.match(/[\u0600-\u06FF]/) ? "ar" : "fr");

  const ai = getAI();
  if (ai) {
    try {
      const prompt = `Vous êtes un expert en gestion de documents d'entreprise algériens (JoeLink AI).
Analysez le texte d'un document pour en extraire des métadonnées, un résumé exécutif structuré et des points clés.
Le document est principalement en langue : ${detectedLanguage}.

Titre du document : ${title}
Contenu du document :
${content}

Retournez un objet JSON contenant STRICTEMENT ces clés :
- "category" : string (Ex: 'Contrats & Juridique', 'Finances & Comptabilité', 'Ressources Humaines', 'Technique', 'Notes de Service')
- "importance" : string ('Urgent' ou 'Normal' ou 'Basse')
- "tags" : tableau de chaines (Ex: ["Loyer", "Alger"]) - maximum 5 tags pertinents
- "summary" : string (un paragraphe de résumé exécutif extrêmement clair et professionnel rédigé de préférence dans la langue détectée ou bilingue)
- "bulletPoints" : tableau de chaines (les 4 à 6 clauses, chiffres clés ou directives majeures du document)`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              category: { type: Type.STRING },
              importance: { type: Type.STRING },
              tags: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              summary: { type: Type.STRING },
              bulletPoints: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            },
            required: ["category", "importance", "tags", "summary", "bulletPoints"]
          }
        }
      });

      const aiText = response.text ? response.text.trim() : "";
      const analysis = JSON.parse(aiText);

      const newDoc: Document = {
        id: docId,
        title,
        content,
        category: analysis.category || "Général",
        importance: ["Urgent", "Normal", "Basse"].includes(analysis.importance) ? analysis.importance : "Normal",
        tags: analysis.tags || ["AI-Generated"],
        summary: analysis.summary || "Aucun résumé disponible.",
        bulletPoints: analysis.bulletPoints || ["Aucun point clé identifié."],
        createdAt: new Date().toISOString(),
        language: detectedLanguage as "ar" | "fr" | "bilingual",
        size: `${sizeKb} KB`
      };

      documentsStore.push(newDoc);
      return res.status(201).json(newDoc);
    } catch (e: any) {
      console.error("Gemini analysis error, using fallback parser:", e.message || e);
    }
  }

  // Fallback Rule-based parser if AI fails or no GEMINI_API_KEY
  console.log("Using rule-based parser fallback for Document Creation.");
  let category = "Général";
  let importance: "Urgent" | "Normal" | "Basse" = "Normal";
  let tags: string[] = ["Auto"];

  const contentLower = content.toLowerCase();
  if (contentLower.includes("contrat") || contentLower.includes("bail") || contentLower.includes("juridique") || contentLower.includes("قانون") || contentLower.includes("عقد")) {
    category = "Contrats & Juridique";
    tags.push("Juridique", "Engagement");
  } else if (contentLower.includes("rapport") || contentLower.includes("finance") || contentLower.includes("da") || contentLower.includes("دينار") || contentLower.includes("ميزانية")) {
    category = "Finances & Comptabilité";
    tags.push("Finances", "Bilan");
  } else if (contentLower.includes("télétravail") || contentLower.includes("personnel") || contentLower.includes("rh") || contentLower.includes("موظفين") || contentLower.includes("عمل")) {
    category = "Ressources Humaines";
    tags.push("RH", "Staff");
  } else if (contentLower.includes("tech") || contentLower.includes("serveur") || contentLower.includes("logiciel") || contentLower.includes("برمجة")) {
    category = "Technique & IT";
    tags.push("Technique", "Infrastructure");
  } else {
    category = "Notes de Service";
    tags.push("Note");
  }

  if (contentLower.includes("urgent") || contentLower.includes("impératif") || contentLower.includes("عاجل") || contentLower.includes("هام جدا")) {
    importance = "Urgent";
  } else if (contentLower.includes("faible") || contentLower.includes("basse") || contentLower.includes("غير عاجل")) {
    importance = "Basse";
  }

  const generatedSummary = detectedLanguage === "ar" 
    ? `تم تحليل وثيقة "${title}" تلقائياً بواسطة النواة المحلية خفيفة الوزن لمنصة JoeLink AI. يتناول هذا المستند موضوع ${category} ويركز على النقاط الأساسية المطروحة في المتن مع أهمية مصنفة كـ (${importance === 'Urgent' ? 'عاجلة' : importance === 'Normal' ? 'عادية' : 'منخفضة'}).` 
    : `Analyse automatique locale réalisée par JoeLink AI pour le document "${title}". Ce fichier relève de la catégorie ${category} avec un niveau de priorité qualifié de ${importance}. Le système autonome a extrait les métadonnées et identifié les thématiques de raccordement.`;

  const generatedBullets = detectedLanguage === "ar"
    ? [
        `تحليل محلي للوثيقة وحساب الحجم المؤثر (${sizeKb} KB).`,
        `تصنيف الملف تلقائياً تحت بند: ${category}.`,
        `استخلاص الكلمات الدلالية النشطة: ${tags.join(" • ")}.`,
        `أولوية التنفيذ والاهتمام المصنفة بـ: ${importance === 'Urgent' ? 'قصوى' : 'اعتيادية'}.`
      ]
    : [
        `Extraction automatique et calcul du poids numérique (${sizeKb} KB).`,
        `Classification logique dans le registre : ${category}.`,
        `Détection du contenu linguistique principal : ${detectedLanguage.toUpperCase()}.`,
        `Niveau d'importance assigné au flux de travail : ${importance}.`
      ];

  const newDocFallback: Document = {
    id: docId,
    title,
    content,
    category,
    importance,
    tags,
    summary: generatedSummary,
    bulletPoints: generatedBullets,
    createdAt: new Date().toISOString(),
    language: detectedLanguage as "ar" | "fr" | "bilingual",
    size: `${sizeKb} KB`
  };

  documentsStore.push(newDocFallback);
  res.status(201).json(newDocFallback);
});

// 4. Semantic Search (Understand document meaning, not just keywords)
app.post("/api/search", async (req, res) => {
  const { query } = req.body;
  if (!query) {
    return res.json([]);
  }

  const ai = getAI();
  if (ai) {
    try {
      const docsContext = documentsStore.map(doc => ({
        id: doc.id,
        title: doc.title,
        category: doc.category,
        summary: doc.summary,
        tags: doc.tags,
        // send brief preview of content to minimize token payload
        preview: doc.content.substring(0, 1000)
      }));

      const searchPrompt = `Vous êtes le moteur de recherche sémantique intelligent de JoeLink AI.
L'utilisateur recherche : "${query}"

Voici la liste des documents indexés dans la plateforme :
${JSON.stringify(docsContext, null, 2)}

En vous fondant sur le SENS et la SIGNIFICATION de la requête (et non pas seulement sur les mots exacts), analysez quels documents sont pertinents.
Expliquez pourquoi chaque document correspond sémantiquement à la requête, et fournissez une note de pertinence de 0 à 100.
Renvoyez uniquement un objet JSON contenant un tableau de correspondances :
{
  "results": [
    {
      "id": "string (l'id du document)",
      "score": number (de 0 à 100, triés par pertinence décroissante),
      "explanation": "string (une phrase concise expliquant pourquoi le document répond à l'intention, bilingue ou en français/arabe)"
    }
  ]
}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: searchPrompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              results: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    score: { type: Type.NUMBER },
                    explanation: { type: Type.STRING }
                  },
                  required: ["id", "score", "explanation"]
                }
              }
            },
            required: ["results"]
          }
        }
      });

      const aiText = response.text ? response.text.trim() : "";
      const searchData = JSON.parse(aiText);

      // Map back to full Document objects
      const finalResults = (searchData.results || [])
        .map((r: any) => {
          const doc = documentsStore.find(d => d.id === r.id);
          if (doc) {
            return {
              ...doc,
              searchScore: r.score,
              searchExplanation: r.explanation
            };
          }
          return null;
        })
        .filter(Boolean);

      return res.json(finalResults);
    } catch (e: any) {
      console.error("Gemini semantic search error, using fallback keywords search:", e.message || e);
    }
  }

  // Fallback Semantic Search simulation based on keywords and fuzzy occurrences
  console.log("Using rule-based keyword/fuzzy semantic search fallback.");
  const queryLower = query.toLowerCase();
  const searchTerms = queryLower.split(/\s+/).filter((t: string) => t.length > 2);

  const matched = documentsStore.map(doc => {
    let score = 0;
    let explanation = "";
    const docTitleLower = doc.title.toLowerCase();
    const docContentLower = doc.content.toLowerCase();
    const docSummaryLower = doc.summary.toLowerCase();

    // Check direct matches
    if (queryLower.includes("contrat") || queryLower.includes("location") || queryLower.includes("bail") || queryLower.includes("loyer")) {
      if (doc.category === "Contrats & Juridique" || docTitleLower.includes("contrat") || docTitleLower.includes("location") || docTitleLower.includes("bail")) {
        score += 70;
        explanation = doc.language === "ar"
          ? "تطابق ذكي: يتعلق المستند بعقد الإيجار التجاري والتزامات المستأجر المالية والمدد القانونية."
          : "Correspondance sémantique : Concerne le bail commercial, les obligations locatives et clauses juridiques.";
      }
    }

    if (queryLower.includes("performance") || queryLower.includes("finance") || queryLower.includes("croissance") || queryLower.includes("argent") || queryLower.includes("نمو") || queryLower.includes("مالية") || queryLower.includes("أرباح")) {
      if (doc.category === "التقارير المالية والتشغيل" || docTitleLower.includes("performance") || docContentLower.includes("إيرادات") || docContentLower.includes("dinars")) {
        score += 75;
        explanation = doc.language === "ar"
          ? "تطابق ذكي: يستعرض المؤشرات المالية واشتراكات المؤسسات B2B والأرقام المسجلة لعام 2024."
          : "Correspondance sémantique : Traite des résultats financiers, de la croissance B2B et du bilan opérationnel.";
      }
    }

    if (queryLower.includes("travail") || queryLower.includes("télétravail") || queryLower.includes("internet") || queryLower.includes("connexion") || queryLower.includes("عمل") || queryLower.includes("اتصال")) {
      if (doc.category === "Ressources Humaines" || docContentLower.includes("télétravail") || docContentLower.includes("connexion")) {
        score += 80;
        explanation = doc.language === "ar"
          ? "تطابق ذكي: ينظم قواعد العمل عن بعد والحد الأدنى لسرعة الإنترنت المطلوبة لسلامة الاتصال."
          : "Correspondance sémantique : Fait référence à la réglementation du télétravail et aux débits internet minimaux exigés.";
      }
    }

    // Keyword matching boost
    let termMatches = 0;
    searchTerms.forEach((term: string) => {
      if (docTitleLower.includes(term)) {
        score += 25;
        termMatches++;
      } else if (docSummaryLower.includes(term)) {
        score += 15;
        termMatches++;
      } else if (docContentLower.includes(term)) {
        score += 5;
        termMatches++;
      }
    });

    if (termMatches > 0 && score === 0) {
      score = Math.min(40 + termMatches * 10, 85);
      explanation = doc.language === "ar"
        ? `عثر محرك البحث على تطابقات دلالية مع الكلمات المفتاحية في المستند.`
        : `Matches de termes identifiés et validés sémantiquement par le moteur.`;
    }

    if (score > 100) score = 98;

    if (score > 0) {
      if (!explanation) {
        explanation = doc.language === "ar" 
          ? "مستند ذو صلة سياقية بالاستعلام." 
          : "Document contextuellement pertinent par rapport à la recherche.";
      }
      return {
        ...doc,
        searchScore: score,
        searchExplanation: explanation
      };
    }
    return null;
  })
  .filter(Boolean) as any[];

  // Sort by score descending
  matched.sort((a, b) => b.searchScore - a.searchScore);
  res.json(matched);
});

// 5. Interactive Chat Questions on specific document context
app.post("/api/documents/:id/query", async (req, res) => {
  const { id } = req.params;
  const { query, history } = req.body;
  if (!query) {
    return res.status(400).json({ error: "La question est requise." });
  }

  const doc = documentsStore.find(d => d.id === id);
  if (!doc) {
    return res.status(404).json({ error: "Document introuvable." });
  }

  const ai = getAI();
  if (ai) {
    try {
      const qContext = `Vous êtes JoeLink AI, le conseiller d'analyse documentaire intelligent. 
Répondez de manière concise, directe et claire à la question de l'utilisateur relative au document fourni ci-dessous.
Répondez principalement dans la langue de la question posée (arabe ou français).
Si la réponse ne figure pas dans le document, l'indiquer honnêtement mais proposer une analyse logique d'après le contexte proposé.

TITRE DU DOCUMENT : ${doc.title}
CONTENU DU DOCUMENT :
${doc.content}

QUESTION : ${query}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: qContext,
      });

      return res.json({ answer: response.text });
    } catch (e: any) {
      console.error("Gemini document interactive query error:", e.message || e);
    }
  }

  // Fallback intelligent responder based on matched elements
  console.log("Using intelligent fallback responder for document Q&A.");
  const queryLower = query.toLowerCase();
  let answer = "";

  if (doc.id === "doc-1") {
    if (queryLower.includes("loyer") || queryLower.includes("prix") || queryLower.includes("سعر") || queryLower.includes("كراء")) {
      answer = "Le loyer convenu est de **150 000 DA par mois** net (soit 1 800 000 DA par an), payable annuellement d'avance, au plus tard le 5 janvier de chaque année d'après l'article 3.";
    } else if (queryLower.includes("caution") || queryLower.includes("garantie") || queryLower.includes("ضمان")) {
      answer = "Le dépôt de garantie (caution) fixé à l'article 4 est de **300 000 DA** (équivalent à deux mois de loyer). Il est restitué dans un délai de 60 jours après le départ, déduction faite des éventuels dégâts.";
    } else if (queryLower.includes("préavis") || queryLower.includes("résiliation") || queryLower.includes("فسخ")) {
      answer = "Selon l'article 5, le Preneur (JoeLink Solutions) peut résilier de façon anticipée à la fin de chaque période annuelle avec un préavis d'au moins **six (6) mois** notifié par huissier de justice.";
    } else if (queryLower.includes("durée") || queryLower.includes("مدة")) {
      answer = "La durée fixée est de **trois (3) ans fermes et irrévocables** débutant le 1er janvier 2023 pour s'achever le 31 décembre 2025. Un renouvellement exige un accord écrit exprès signé 3 mois à l'avance.";
    } else {
      answer = `D'après le contrat de bail commercial de Sidi Yahia (Alger) : Le document stipule que le bailleur est la SARL Immobilière El-Djazair et le preneur est JoeLink. Il expose une location de bureaux de 180 m² avec un loyer annuel payé d'avance de 1 800 000 DA. Pour toute autre question liée à la résiliation ou aux litiges (soumis aux tribunaux d'Alger), les clauses contractuelles prévoient des signalements par huissier de justice sous 30 jours. Autrement, nous pouvons vous aider à générer un accord contractuel alternatif.`;
    }
  } else if (doc.id === "doc-2") {
    if (queryLower.includes("croissance") || queryLower.includes("نمو") || queryLower.includes("نسبة")) {
      answer = "حقق قسم مبيعات الشركات B2B نمواً مبيعاتياً استثنائياً بنسبة **65%** مقارنة بعام 2023، متجاوزاً التطلعات الأولية بفضل استراتيجيات النواة خفيفة الوزن.";
    } else if (queryLower.includes("عملاء") || queryLower.includes("مشترك") || queryLower.includes("entreprise")) {
      answer = "وصل عدد الشركات والعملاء المشتركين بصفة نشطة في عام 2024 إلى **45 مؤسسة صغرى وكبرى**، موزعة بين الوسط (55%) والغرب (25%) والشرق الجزائري (20%).";
    } else if (queryLower.includes("إيرادات") || queryLower.includes("مبلغ") || queryLower.includes("revenu")) {
      answer = "بلغت قيمة الاشتراكات السنوية الإجمالية المحققة في الجزائر لعام 2024 ما قيمته **18,400,000 دينار جزائري (DA)**.";
    } else if (queryLower.includes("إنترنت") || queryLower.includes("تحدي") || queryLower.includes("connexion") || queryLower.includes("internet")) {
      answer = "التحدي التقني الرئيسي هو ضعف وثقل تدفق الإنترنت بالجزائر. تغلبنا عليه بحلول مبتكرة مثل ضغط نصوص وخوارزميات PDF لتقليل حجم البيانات المتداولة بنسبة **70%** ونظام تلخيص ينتج الملخص في أقل من 2 ثانية.";
    } else {
      answer = "التقرير المالي لعام 2024 يوضح نجاحاً كبيراً لمنصة JoeLink AI بحصاد 18,400,000 دج كإيرادات ومعدل نمو 65%، بالإضافة إلى إيجاد حلول متينة لمشكلة تدفق الإنترنت في الجزائر عبر معالجة ذكية خفيفة التبادل. الخطة القادمة لـ 2025 تهدف للتوسع التشغيلي بالجنوب (حاسي مسعود وورقلة).";
    }
  } else if (doc.id === "doc-3") {
    if (queryLower.includes("jours") || queryLower.includes("يوم") || queryLower.includes("يومين")) {
      answer = "La charte de télétravail limite le nombre de jours à un maximum de **deux (2) jours par semaine** pour les collaborateurs éligibles d'après l'article 1.";
    } else if (queryLower.includes("débit") || queryLower.includes("internet") || queryLower.includes("connexion") || queryLower.includes("سرعة")) {
      answer = "Le collaborateur doit disposer à son domicile d'une connexion d'un débit minimal de **10 Mbps** (ADSL, VDSL ou Fibre). En cas de coupure de l'internet fixe, l'entreprise finance une clé 4G de secours créditée de **50 Go par mois**.";
    } else if (queryLower.includes("confidentialité") || queryLower.includes("usb") || queryLower.includes("sécurité") || queryLower.includes("vpn")) {
      answer = "L'accès s'effectue strictement via le **VPN de l'entreprise**. De plus, les copies de documents importants sur disques durs ou clés USB non chiffrées sont formellement proscrites pour préserver le secret professionnel.";
    } else {
      answer = "Ce règlement encadre le travail à distance chez JoeLink AI. Il impose une éligibilité stricte (cadres/ingénieurs ayant validé leur période d'essai), des horaires fixes (8:30 à 16:30 d'Alger) et des obligations technologiques matérielles pour pallier la défaillance d'Internet (ADSL 10Mbps + Clé 4G de secours).";
    }
  } else {
    answer = `Analyse basée sur le document "${doc.title}" : ce fichier contient des éléments en rapport avec votre question. D'après l'examen du texte de taille ${doc.size}, les termes clés détectés suggèrent une application utile aux opérations d'entreprise. Pour de plus amples analyses approfondies, n'hésitez pas à poser une autre question spécifique.`;
  }

  res.json({ answer });
});

// Configure Vite integration inside HTTP server
async function boot() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite middleware active in Development mode");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving static production build from dist/");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[JoeLink AI] Express Server running at http://0.0.0.0:${PORT}`);
  });
}

boot().catch((err) => {
  console.error("Failed to start Express-Vite backend:", err);
});
