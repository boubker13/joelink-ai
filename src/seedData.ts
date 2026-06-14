export interface Document {
  id: string;
  title: string;
  content: string;
  category: string; // e.g. Contrat, Financement, Ressources Humaines, Technique
  importance: "Urgent" | "Normal" | "Basse";
  tags: string[];
  summary: string;
  bulletPoints: string[];
  createdAt: string;
  language: "ar" | "fr" | "bilingual";
  size: string; // e.g. 15 KB
}

export const seedDocuments: Document[] = [
  {
    id: "doc-1",
    title: "Contrat de Location Professionnel - Sidi Yahia (Alger)",
    createdAt: "2023-01-15T10:00:00Z",
    language: "fr",
    category: "Contrats & Juridique",
    importance: "Urgent",
    size: "14.2 KB",
    tags: ["Contrats", "Sidi Yahia", "Loyer", "Bail Commercial"],
    summary: "Ce document est un bail de location commerciale d'une durée de 3 ans liant la SARL Immobilière El-Djazair à JoeLink AI pour des bureaux situés à Sidi Yahia, Alger. Le bail fixe un loyer de 150 000 DA par mois payable annuellement en avance, assorti d'une caution équivalente à deux mois de loyer. Il contient des clauses strictes d'indexation, de résiliation anticipée sous réserve d'un préavis de 6 mois, et d'attribution de juridiction exclusive aux tribunaux d'Alger.",
    bulletPoints: [
      "Bordereau de loyer : Fixé à 150 000 DA par mois hors charges.",
      "Durée du bail: 3 ans fermes commençant le 1er janvier 2023 pour s'achever le 31 décembre 2025.",
      "Paiement : Payable par année entière anticipée avant le 5 janvier de chaque période annuelle.",
      "Dépôt de garantie : Caution de deux mois de loyer (300 000 DA) restituable en fin de bail sous déduction des dégradations.",
      "Clause de résiliation : Résiliation possible par le preneur à tout moment avec un préavis notifié par huissier de justice d'Alger au moins six (6) mois à l'avance.",
      "Entretien : Les grosses réparations incombent exclusivement au Bailleur conformément au code de commerce algérien."
    ],
    content: `CONTRAT DE BAIL À USAGE PROFESSIONNEL ET COMMERCIAL

ENTRE LES SOUSSIGNÉS :

1. La SARL IMMOBILIÈRE EL-DJAZAIR, au capital social de 10 000 000 DA, ayant son siège social au 12, Rue des Glycines, Alger, immatriculée au RC d'Alger sous le n° 16/00-123456B, représentée par son Gérant, Monsieur Samir BENALI, dûment habilité aux fins des présentes.
Ci-après désignée le "BAILLEUR".

ET :

2. La société JOELINK SOLUTIONS ALGÉRIE (JoeLink AI), au capital de 2 000 000 DA, ayant son siège social à la Villa 45, Sidi Yahia, Hydra, Alger, immatriculée au RC sous le n° 22/01-987654B, représentée par Monsieur Boubker MAZOUNI, en sa qualité de Directeur Général.
Ci-après désignée le "PRENEUR".

IL A ÉTÉ CONVENU ET ARRÊTÉ CE QUI SUIT :

ARTICLE 1 : OBJET DU CONTRAT ET DESIGNATION
Le Bailleur donne à bail à usage professionnel et commercial au Preneur, qui l'accepte, les locaux à usage de bureaux d'une superficie totale de 180 m² situés au 2ème étage de l'immeuble sis au Boulevard de Sidi Yahia, Hydra, Wilaya d'Alger.

ARTICLE 2 : DURÉE
Le présent bail est consenti et accepté pour une durée ferme et irrévocable de trois (3) années entières et consécutives, qui commencera à courir le 1er janvier 2023 pour prendre fin le 31 décembre 2025.
Il ne pourra être reconduit que par accord exprès et écrit entre les parties, signé au moins trois (3) mois avant l'expiration du bail courant.

ARTICLE 3 : LOYER ET FORME DE PAIEMENT
Le présent bail est consenti moyennant un loyer mensuel net de Cent Cinquante Mille Dinars Algériens (150 000 DA), soit Un Million Huit Cent Mille Dinars (1 800 000 DA) par an.
Le loyer est payable annuellement et d'avance, au plus tard le 5 janvier de chaque année. Tout retard de paiement supérieur à quinze (15) jours donnera lieu à une pénalité de plein droit de 5% par mois de retard.

ARTICLE 4 : DÉPÔT DE GARANTIE / CAUTION
À titre de garantie de la parfaite exécution des clauses du présent bail, le Preneur verse ce jour au Bailleur la somme de Trois Cent Mille Dinars Algériens (300 000 DA) correspondant à deux (2) mois de loyer. Cette somme, non productive d'intérêts, sera conservée par le Bailleur pendant toute la durée du bail et restituée dans un délai de soixante (60) jours après le départ effectif du Preneur, déduction faite de toutes sommes qui pourraient être dues au Bailleur.

ARTICLE 5 : CLAUSE DE RÉSILIATION ANTICIPÉE
Le Preneur pourra résilier le présent contrat de bail de manière anticipée à la fin de chaque période annuelle, à la condition expresse de notifier sa décision au Bailleur par acte d'huissier de justice au moins six (6) mois à l'avance.
Le Bailleur pourra résilier immédiatement le présent bail de plein droit et sans mise en demeure préalable en cas de non-paiement du loyer à son échéance exacte, de modification de la destination sans accord, ou de faillite personnelle du Preneur après constatation par huissier sous 30 jours.

ARTICLE 6 : LITIGES & LOI APPLICABLE
Le présent bail est régi et interprété conformément aux dispositions de la législation commerciale algérienne en vigueur.
Tous les litiges qui pourraient survenir quant à l'interprétation ou à l'exécution du présent contrat seront soumis à la compétence exclusive des tribunaux siégeant à Alger.`
  },
  {
    id: "doc-2",
    title: "تقرير الأداء السنوي والنشاط المالي لشركة جو-لينك - غردقة الجزائر",
    createdAt: "2024-12-15T15:30:00Z",
    language: "ar",
    category: "التقارير المالية والتشغيل",
    importance: "Normal",
    size: "18.5 KB",
    tags: ["المالية", "العمليات", "الجزائر", "الأداء التشغيلي", "النمو B2B"],
    summary: "يقدم هذا التقرير تحليلاً شاملاً لأداء منصة JoeLink AI في السوق الجزائري لعام 2024. يبرز التقرير نجاح الشركة في تجاوز حاجز 45 متعاملاً اقتصادياً في الجزائر العاصمة، وهران وقسنطينة مع تحقيق نمو في إيرادات الاشتراكات B2B بنسبة 65%. كما يستعرض التحديات التقنية المتعلقة بضعف تدفق شبكة الإنترنت بالجزائر وكيف تم التغلب عليها بابتكار نظام معالجة محلي خفيف الوزن ونظام تلخيص مدمج يعمل بسلاسة في ظروف الاتصال الضعيف.",
    bulletPoints: [
      "نسبة النمو الاقتصادي: نمو مبيعات الاشتراكات السنوية B2B بنسبة 65% مقارنة بالعام الماضي.",
      "قاعدة العملاء: استقطاب 45 مؤسسة جزائرية متوسطة وكبيرة متوزعة على 3 ولايات رئيسية.",
      "الاستهلاك السحابي: تحسين استهلاك الموارد السحابية بنسبة 40% من خلال ضغط النصوص وتحليل البيانات محلياً.",
      "التطوير التقني: إصدار نظام المعالجة 'Lightweight Core' الموجه خصيصاً للشركات الجزائرية ذات الربط المحدود.",
      "خريطة الطريق لعام 2025: إطلاق ميزة التصنيف التلقائي الذكي وتوسيع نطاق المبيعات نحو الولايات الجنوبية (حاسي مسعود وورقلة)."
    ],
    content: `تقرير الأداء السنوي لشركة JOELINK SOLUTIONS لعام 2024

تمهيد:
يمثل عام 2024 منعطفاً حاسماً لمنصة JoeLink AI في الجزائر، حيث ركزت جهودها على تقديم حلول مرنة لإدارة الوثائق بالاعتماد على الذكاء الاصطناعي وبما يتناسب تماماً مع خصائص البنية التحتية الرقمية لمتعاملينا الاقتصاديين في الجزائر.

المحور الأول: الأداء المالي والاشتراكات B2B
حقق قسم مبيعات الشركات (B2B) طفرة نوعية هذا العام، حيث ارتفع عدد الشركات المشتركة بصفة نشطة ودائمة إلى 45 شركة ومؤسسة عمومية وخاصة.
- إجمالي الإيرادات السنوية: بلغت الاشتراكات ما قيمته 18,400,000 دينار جزائري (DA)، بزيادة قدرها 65% عن سنة 2023.
- توزيع العملاء جغرافياً:
  1. الجزائر العاصمة والبليدة ومناطق الوسط: 55% من إجمالي المشتركين.
  2. وهران ومناطق الغرب: 25%.
  3. قسنطينة ومناطق الشرق: 20%.

المحور الثاني: التحديات التقنية والحلول المبتكرة (سياق الجزائر)
واجه العديد من المشتركين صعوبات في ربط وتدفق الإنترنت الثابت (خاصة في أوقات الذروة)، الأمر الذي شكل خطراً على استجابة خوارزمياتنا السحابية. لمواجهة هذا التحدي، قمنا بتنفيذ الترتيبات التالية:
1. تقنية "النواة خفيفة الوزن" (Lightweight AI Processing): القيام بضغط الوثائق الرقمية وملفات PDF في الخادم العميل قبل إرسالها للتحليل السحابي، مما قلل حجم البيانات المتبادلة بنسبة 70%.
2. خوارزمية التلخيص الفوري: إنتاج نصوص ملخصة باللغتين العربية والفرنسية في زمن استجابة قياسي لا يتعدى 2 ثانية، مما يسمح بحفظ سعة البيانات (Bandwidth).

المحور الثالث: التصنيف الآلي وحوكمة الوثائق
تعتمد منصة JoeLink AI على ثلاثة محاور رئيسية:
- محرك البحث السيميائي (Semantic Search): المطور ليفهم قصد الباحث بالعامية الجزائرية واللغتين العربية والفرنسية معاً دون الاقتصار على مطابقة الحروف.
- محرك التلخيص الآلي (Auto-Summarizer): يقدم قراءة تنفيذية فورية للمستندات والتقارير الطويلة.
- نظام التصنيف التلقائي (Auto-Tagging & Classification): فرز الوثائق حسب الموضوع والأهمية (عاجل، عادي، قليل الأهمية) ونوع الملف (عقد، فاتورة، منشور داخلي).

تطلعات عام 2025:
نهدف في العام الجديد إلى رقمنة الأرشيف الورقي للبلديات ومديريات النشاط الاجتماعي بالتنسيق مع الجهات الوصية، وتوجيه خدماتنا لقطاع الطاقة بالجنوب الكبير (حاسي مسعود، ورقلة، عين أمناس) لما يمثله من قيمة مضافة للاقتصاد الوطني.`
  },
  {
    id: "doc-3",
    title: "Charte de Télétravail et Règlement Intérieur (Internet & Connectivité)",
    createdAt: "2024-05-10T09:00:00Z",
    language: "fr",
    category: "Ressources Humaines",
    importance: "Basse",
    size: "9.8 KB",
    tags: ["RH", "Télétravail", "Connectivité", "Sécurité Intellectuelle"],
    summary: "Ce document cadre les conditions de télétravail chez JoeLink AI en Algérie, en insistant sur les prérequis obligatoires de connectivité domestique (minimum 10 Mbps ADSL/Fibre). Il limite le télétravail à un maximum de 2 jours par semaine et définit les protocoles stricts de sécurisation via VPN pour l'accès aux documents internes confidentiels.",
    bulletPoints: [
      "Nombre de jours: Limité à deux (2) jours maximum par semaine de télétravail.",
      "Obligation de connectivité interne: Exigence absolue d'une connexion internet stable d'un débit minimal de 10 Mbps.",
      "Backups d'urgence: Prise en charge des forfaits 4G de secours par l'entreprise en cas de coupure de l'internet fixe résidentiel.",
      "Protocoles de sécurité: Impératif d'utiliser le VPN d'entreprise pour toutes les opérations de consultation de documents d'importance 'Urgent' ou 'Normal'.",
      "Équipements : Fourniture d'un ordinateur portable équipé par la sécurité informatique, interdiction formelle d'insérer des clés USB non validées."
    ],
    content: `RÈGLEMENT DE CONFORMITÉ INTERNE : CHARTE DE TÉLÉTRAVAIL

PREAMBULE :
Face à l'évolution des outils numériques et désireuse d'offrir une flexibilité moderne à ses collaborateurs tout en garantissant une haute sécurité de ses données documentaires, la société JoeLink AI instaure la présente charte de télétravail à destination de l'ensemble de ses collaborateurs.

ARTICLE 1 : COLLABORATEURS ÉLIGIBLES
Le télétravail est ouvert à tous les cadres et ingénieurs ayant validé leur période d'essai et dont l'activité ne requiert pas une présence physique permanente au siège social d'Alger. Il requiert la validation formelle de la direction des Ressources Humaines.

ARTICLE 2 : ALIGNEMENT JALONS ET CONNECTIVITÉ
Considérant les disparités de couverture réseau en Algérie, le travailleur s'engage à réunir les conditions matérielles impératives :
- Disposer d'une connexion internet fixe (ADSL, VDSL ou Fibre Optique) offrant un débit mesuré descendant d'au moins 10 Megabits par seconde (Mbps).
- Être équipé d'un modem configuré avec des règles de sécurité basiques (pare-feu activé, mot de passe wifi fort).
- L'entreprise fournira une clé 4G opérationnelle avec un forfait de secours de 50 Go par mois en cas de perturbation avérée du fournisseur d'accès internet résidentiel de l'employé.

ARTICLE 3 : ACCÈS AUX BASES DE DONNÉES DOCUMENTAIRES
Tous les accès aux serveurs JoeLink AI s'effectuent obligatoirement par le biais du service VPN sécurisé de l'entreprise.
Il est strictement interdit de copier des documents répertoriés à importance 'Urgent' ou contenant des clauses de confidentialité financières/juridiques sur des disques durs externes personnels ou des clés USB non chiffrées.

ARTICLE 4 : HORAIRES ET DISPONIBILITÉ
Pendant les journées de télétravail, les employés sont tenus de respecter les horaires officiels d'ouverture des bureaux de la société, soit de 08:30 à 16:30. Ils doivent être joignables en permanence par e-mail, messagerie professionnelle et outils de visioconférence d'entreprise. Tout manquement répété à cette disponibilité fera l'objet d'un rappel à l'ordre administratif et de la suspension immédiate du droit au télétravail.`
  }
  ,
  {
    id: "doc-4",
    title: "Facture Fournisseur - Achat Matériel Serveurs",
    createdAt: "2025-02-02T11:20:00Z",
    language: "fr",
    category: "Finances & Comptabilité",
    importance: "Normal",
    size: "6.3 KB",
    tags: ["Facture", "Serveurs", "Finance"],
    summary: "Facture relative à l'achat de 4 serveurs rack et licences de virtualisation. Montant total TTC 3 450 000 DA, paiement sous 30 jours.",
    bulletPoints: [
      "Fournisseur: TekData Algérie",
      "Quantité: 4 x Serveurs Rack (Modèle R-2025)",
      "Montant HT: 2 900 000 DA, TVA 20%",
      "Échéance de paiement: 30 jours",
      "Référence commande: PO-2025-011"
    ],
    content: `FACTURE N° 2025/FT/011

Fournisseur: TekData Algérie
Adresse: Zone Industrielle, Béjaia

Description: Fourniture et livraison de 4 serveurs rack, installation et licences de virtualisation.
Montant HT: 2 900 000 DA
TVA (20%): 580 000 DA
Total TTC: 3 480 000 DA

Conditions: Paiement à 30 jours fin de mois. Retenue de garantie 5% sur réception.`
  },
  {
    id: "doc-5",
    title: "Spécification Technique - Module d'Indexation OCR et NER",
    createdAt: "2025-03-18T09:00:00Z",
    language: "bilingual",
    category: "Technique & IT",
    importance: "Urgent",
    size: "22.0 KB",
    tags: ["OCR", "NER", "IA", "Indexation"],
    summary: "Spécifications techniques pour le module d'indexation: capture OCR, extraction NER bilingue (ar/fr), pipeline de pré-traitement et SLA de latence.",
    bulletPoints: [
      "Support PDF scanné et images (JPG, PNG)",
      "Extraction entités nommées en arabe et français", 
      "Pipeline asynchrone avec backpressure et retries", 
      "SLA: 95% des documents traités en <2s pour tailles <500KB"
    ],
    content: `SPECIFICATION TECHNIQUE - MODULE OCR/NER

Objectif: Concevoir un module capable d'extraire le texte de documents scannés, d'identifier entités nommées (personnes, sociétés, montants, dates) en arabe et en français, et de produire un JSON d'indexation.

Requirements:
- Pré-traitement: normalisation des caractères, suppression du bruit, correction d'orientation.
- OCR: Tesseract optimisé + fine-tuning pour police arabe Naskh.
- NER: modèle bilingue léger, fallback rule-based.
- Monitoring: métriques d'erreur et latence exposées via Prometheus.`
  },
  {
    id: "doc-6",
    title: "PV Réunion Comité Direction - 2025-04-01",
    createdAt: "2025-04-01T14:00:00Z",
    language: "fr",
    category: "Notes de Service",
    importance: "Normal",
    size: "3.2 KB",
    tags: ["Réunion", "Direction", "Roadmap"],
    summary: "Procès-verbal de la réunion du comité de direction évoquant la feuille de route produit, le budget Q3 et étapes de recrutement.",
    bulletPoints: [
      "Validation feuille de route produit 2025: priorités OCR et classification automatique.",
      "Validation budget Q3: renforcement infra et 2 recrutements backend.",
      "Action: finaliser la version bêta publique avant fin Q3."
    ],
    content: `PV COMITÉ DIRECTION - 01/04/2025

Participants: DG, CTO, CFO, Head of Product

Décisions:
- Allouer budget additionnel pour le cluster de traitements.
- Lancer recrutement de 2 ingénieurs backend.
- Prioriser déploiement pilote OCR/NER.`
  },
  {
    id: "doc-7",
    title: "Bon de Commande - Achat Logiciels de Sécurité (AR/FR)",
    createdAt: "2025-05-05T10:30:00Z",
    language: "bilingual",
    category: "Finances & Comptabilité",
    importance: "Normal",
    size: "4.1 KB",
    tags: ["Commande", "Sécurité", "Licence"],
    summary: "Bon de commande pour l'acquisition de licences de sécurité et d'un audit externe prévu en juillet 2025.",
    bulletPoints: [
      "Produit: Suite SecureCorp - 50 licences",
      "Audit externe: mission de sécurité prévue juillet 2025",
      "Montant estimé: 1 200 000 DA"
    ],
    content: `BON DE COMMANDE / أمر شراء

Produit: SecureCorp Suite - 50 licences
Montant: 1 200 000 DA
Livraison: 15 jours ouvrés
Remarque: nécessite installation par fournisseur agréé.`
  },
  {
    id: "doc-8",
    title: "Note Interne - Plan de Continuité d'Activité",
    createdAt: "2025-06-12T08:00:00Z",
    language: "fr",
    category: "Technique & IT",
    importance: "Urgent",
    size: "5.6 KB",
    tags: ["PCA", "Disaster Recovery", "Infra"],
    summary: "Directives pour la mise en place du plan de continuité d'activité et procédures de basculement en cas d'incident majeur.",
    bulletPoints: [
      "RTO cible: 2 heures pour services critiques.",
      "Procédure de basculement manuel et automatique documentée.",
      "Test de basculement semi-annuel requis."
    ],
    content: `NOTE INTERNE: PLAN DE CONTINUITÉ D'ACTIVITÉ

Objectif: Assurer la résilience des services critiques JoeLink AI en cas d'incident majeur.

Mesures: Redondance multi-région, sauvegardes quotidiennes, procédure d'escalade.`
  }
];
