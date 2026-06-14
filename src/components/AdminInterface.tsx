import React, { useState, useEffect } from "react";
import { 
  ArrowLeft, 
  Trash2, 
  Edit, 
  Plus, 
  Database, 
  Sparkles, 
  Cpu, 
  Layers, 
  Languages, 
  Activity, 
  FileText, 
  Check, 
  RotateCcw, 
  SlidersHorizontal, 
  Key, 
  RefreshCw, 
  AlertTriangle,
  Flame,
  Logs,
  Wrench,
  Layers3,
  Globe,
  Trash
} from "lucide-react";
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Cell, 
  AreaChart, 
  Area,
  PieChart, 
  Pie 
} from "recharts";
import { Document } from "../seedData.js";

interface AdminInterfaceProps {
  documents: Document[];
  onDeleteDoc: (id: string, e: React.MouseEvent) => Promise<void>;
  onUpdateDocuments: (updatedDocs: Document[]) => void;
  lang: "fr" | "ar";
  onClose: () => void;
}

export default function AdminInterface({ 
  documents, 
  onDeleteDoc, 
  onUpdateDocuments, 
  lang, 
  onClose 
}: AdminInterfaceProps) {
  // Navigation internal tab
  const [adminTab, setAdminTab] = useState<"dashboard" | "documents" | "tuning">("dashboard");

  // Document Editing state
  const [editingDocId, setEditingDocId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editCategory, setEditCategory] = useState("");
  const [editImportance, setEditImportance] = useState<"Urgent" | "Normal" | "Basse">("Normal");
  const [editLanguage, setEditLanguage] = useState<"ar" | "fr" | "bilingual">("fr");
  const [editSummary, setEditSummary] = useState("");
  const [editTags, setEditTags] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  // Search and filters for Admin table
  const [adminSearch, setAdminSearch] = useState("");
  const [adminCatFilter, setAdminCatFilter] = useState("");
  const [adminLangFilter, setAdminLangFilter] = useState("");

  // AI Temperature and Prompt Tuning Custom state (Simulated)
  const [aiTemperature, setAiTemperature] = useState(0.3);
  const [systemPrompt, setSystemPrompt] = useState(
    "Vous êtes un expert en gestion de documents d'entreprise algériens (JoeLink AI). Analysez le texte d'un document pour en extraire des métadonnées, un résumé exécutif..."
  );
  const [modelType, setModelType] = useState("gemini-3.5-flash");
  const [useFallbackMode, setUseFallbackMode] = useState(false);

  // Administrative telemetry logs
  const [telemetryLogs, setTelemetryLogs] = useState<string[]>([
    "[SYSTEM] Console d'administration JoeLink AI initialisée.",
    `[INFO] ${documents.length} documents chargés en mémoire vive sur le serveur Cloud Run.`,
    "[API] GET /api/documents - Response code 200 - latency 42ms",
  ]);

  // Seeding simulated Algerian logs
  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setTelemetryLogs(prev => [`[${timestamp}] ${message}`, ...prev.slice(0, 24)]);
  };

  // Compute stats
  const totalDocs = documents.length;
  
  const parseSize = (sizeStr: string): number => {
    const matched = sizeStr.match(/(\d+\.?\d*)/);
    return matched ? parseFloat(matched[1]) : 0;
  };

  const totalSizeKb = documents.reduce((acc, doc) => acc + parseSize(doc.size), 0).toFixed(1);
  const urgentDocsCount = documents.filter(doc => doc.importance === "Urgent").length;

  const languagesBreakdown = {
    fr: documents.filter(doc => doc.language === "fr").length,
    ar: documents.filter(doc => doc.language === "ar").length,
    bilingual: documents.filter(doc => doc.language === "bilingual").length,
  };

  const categoryDistribution = documents.reduce((acc, doc) => {
    acc[doc.category] = (acc[doc.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const categoryChartData = Object.keys(categoryDistribution).map(cat => ({
    name: cat,
    count: categoryDistribution[cat],
  }));

  // Setup sample Algerian corp documents templates for instant insertion/seeding
  const sampleTemplates = [
    {
      title: "Contrat de Sponsoring Commercial - Béjaia Boissons Sp.",
      category: "Contrats & Juridique",
      content: `CONTRAT DE SPONSORING EXCLUSIF
PRÉAMBULE :
La SARL Béjaia Boissons, sise Zone Industrielle de Béjaia, leader régional, s'associe à JoeLink AI pour l'intégration de technologies avancées de traitement d'images et d'indexation locale.
ARTICLE 1 : DURÉE ET ENGAGEMENT
Le présent contrat est conclu pour une durée de un (1) an, renouvelable par tacite reconduction. Valeur de la dotation annuelle estimée à 2 400 000 DA net de redevances.
ARTICLE 2 : LOGISTIQUE & PRESTATIONS
Les clauses obligent le Preneur à déployer des serveurs locaux à Béjaia d'ici septembre 2026. Tout manquement entraînera une déchéance de plein droit avec des pénalités conventionnelles de 18%.`,
      language: "fr" as const,
      importance: "Normal" as const,
      tags: ["Béjaia", "Sponsoring", "Boissons", "B2B"]
    },
    {
      title: "Règlement d'Urgence Technique - Service Fibre Algérie Télécom",
      category: "Technique & IT",
      content: `PROTOCOLE TECHNIQUE INTERNE - ATTESTATION DE FLUX DE SECOURS
Afin de faire face aux micro-coupures de fibre optique de la liaison Est-Ouest reliant nos serveurs d'Alger à Constantine, est mis en place un plan de redondance satellitaire de secours.
CONDITIONS OPÉRATIONNELLES :
- Bande passante minimale requise en transit : 45 Mbps constant.
- Latence acceptable sous 38ms maximum vers le central d'Hydra.
En cas de rupture physique des câbles sous-marins, l'accès bas-débit JoeLink local avec moteur de compression sémantique 70% s'activera pour l'ensemble des Wilayas de l'Est algérien.`,
      language: "fr" as const,
      importance: "Urgent" as const,
      tags: ["Télécom", "Fibre", "Secours", "Réseau"]
    },
    {
      title: "قرار إداري لتحديث منحة النقل والإطعام لمهندسي البرمجيات",
      category: "Ressources Humaines",
      content: `قرار إداري رقم 2026/14 - المؤسسة العامة للذكاء الاصطناعي جو-لينك
بناءً على قانون العمل الجزائري المعدل، واستجابة للظروف الاقتصادية والاجتماعية في باحة العاصمة الجزائر ووهران، تقرر ما يلي:
المادة 1:
رفع منحة النقل اليومية إلى 500 دينار جزائري (DA) لجميع المشغلين والمهندسين النشطين بمقر الشركة ببلدية هيدرا.
المادة 2:
يُسري هذا القرار ابتداء من أول جويلية 2026، وتُصرف مبالغ الفوارق المالية بأثر رجعي مع كشف الراتب القادم.`,
      language: "ar" as const,
      importance: "Basse" as const,
      tags: ["منحة", "قرار إداري", "أجور", "الجزائر"]
    }
  ];

  // Bulk seeding handler
  const handleSeedDocument = async (template: typeof sampleTemplates[0]) => {
    addLog(`[ACTION] Seeding document: "${template.title}"...`);
    try {
      const res = await fetch("/api/documents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: template.title,
          content: template.content,
          language: template.language
        })
      });

      if (!res.ok) throw new Error("Erreur de requête");
      
      const newDoc = await res.json();
      
      // Override status values with specific template properties if needed
      const updateRes = await fetch(`/api/documents/${newDoc.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          importance: template.importance,
          category: template.category,
          tags: template.tags
        })
      });
      const updatedDocData = await updateRes.json();
      
      // Promptly refresh documents array
      const refreshRes = await fetch("/api/documents");
      const freshDocs = await refreshRes.json();
      onUpdateDocuments(freshDocs);

      addLog(`[SUCCESS] Document "${newDoc.title}" indexé avec succès.`);
    } catch (e: any) {
      addLog(`[ERROR] Échec lors du seeding : ${e.message}`);
    }
  };

  // Bulk reset database to initial seed values
  const handleResetDatabase = async () => {
    if (!confirm(lang === "fr" ? "Voulez-vous réinitialiser complètement la base de données de démonstration ?" : "هل تريد إعادة ضبط قاعدة البيانات التجريبية بالكامل؟")) return;
    addLog("[ACTION] Réinitialisation de la base de données demandée...");
    
    // Deleting every document that is not in the initial seeds
    const defaultIds = ["doc-1", "doc-2", "doc-3"];
    try {
      const docsToDelete = documents.filter(d => !defaultIds.includes(d.id));
      for (const d of docsToDelete) {
        await fetch(`/api/documents/${d.id}`, { method: "DELETE" });
      }
      
      // Refresh
      const refreshRes = await fetch("/api/documents");
      const freshDocs = await refreshRes.json();
      onUpdateDocuments(freshDocs);
      addLog("[SUCCESS] Base de données réinitialisée aux documents par défaut.");
    } catch (err: any) {
      addLog(`[ERROR] Échec de réinitialisation: ${err.message}`);
    }
  };

  // Open Document inline editor
  const handleStartEdit = (doc: Document) => {
    setEditingDocId(doc.id);
    setEditTitle(doc.title);
    setEditCategory(doc.category);
    setEditImportance(doc.importance);
    setEditLanguage(doc.language);
    setEditSummary(doc.summary);
    setEditTags(doc.tags.join(", "));
  };

  // Save changes via PUT API
  const handleSaveDocEdit = async () => {
    if (!editingDocId) return;
    setIsSaving(true);
    addLog(`[ACTION] Mise à jour du document ID: ${editingDocId}...`);

    try {
      const parsedTags = editTags.split(",").map(t => t.trim()).filter(t => t.length > 0);
      const res = await fetch(`/api/documents/${editingDocId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: editTitle,
          category: editCategory,
          importance: editImportance,
          language: editLanguage,
          summary: editSummary,
          tags: parsedTags
        })
      });

      if (!res.ok) throw new Error("Échec de la sauvegarde");

      const responseData = await res.json();
      addLog(`[SUCCESS] Document ${editingDocId} mis à jour dans la base.`);
      
      // Refresh documents tree
      const refreshRes = await fetch("/api/documents");
      const freshDocs = await refreshRes.json();
      onUpdateDocuments(freshDocs);

      // Reset editing state
      setEditingDocId(null);
    } catch (err: any) {
      addLog(`[ERROR] Échec de la mise à jour: ${err.message}`);
      alert("Erreur lors de la mise à jour du document.");
    } finally {
      setIsSaving(false);
    }
  };

  // Bilingual Dictionary French / Arabic UI
  const trans = {
    fr: {
      panelTitle: "Hyperion Admin Panel",
      panelSub: "Supervision en temps réel & Consoles IA de JoeLink",
      backBtn: "Retour aux Documents",
      tabDashboard: "Tableau de Bord",
      tabDocList: "Base de Documents",
      tabAITuning: "Paramètres d'IA & Prompts",
      statTotal: "Documents Directs",
      statSize: "Poids Logique",
      statUrgent: "Priorités Élevées",
      statGemini: "Pilote Gemini SDK",
      editingDoc: "Gestion de la classification du document",
      titleLabel: "Titre du document",
      catLabel: "Catégorie",
      impLabel: "Niveau de Priorité",
      langLabel: "Langue assignée",
      tagsLabel: "Mots-clés (séparés par virgule)",
      summaryLabel: "Résumé sémantique (AI Override)",
      saveBtn: "Sauvegarder les modifications",
      cancelBtn: "Abandonner",
      bulkTitle: "Générer des cas réels (Algérie B2B / Wilayas)",
      bulkSub: "Permet de simuler d'autres types de documents pour éprouver le moteur de recherche sémantique & graphique Recharts.",
      resetDb: "Réinitialiser la base",
      sysLogs: "Flux de Audit System (Télémétrie en temps réel)",
      promptGuardTitle: "Directives du Prompt d'Extraction Sémantique",
      aiTempLabel: "Température d'échantillonnage de JoeLink AI",
      aiTempDesc: "Une température faible garantit une extraction déterministe et rigoureuse des clauses financières et noms de parties.",
      modelSelector: "Profil de LLM actif",
      fallbackActive: "Fallback local (Analyse déterministe passive)"
    },
    ar: {
      panelTitle: "لوحة تحكم المشرف هايبريون",
      panelSub: "المراقبة الفورية وهندسة التلقين الذكي لمنصة جو-لينك",
      backBtn: "الرجوع للوثائق",
      tabDashboard: "مؤشرات الأداء الرئيسية",
      tabDocList: "قاعدة الوثائق وحوكمتها",
      tabAITuning: "إعدادات الذكاء الاصطناعي والتلقين",
      statTotal: "إجمالي الوثائق المكتشفة",
      statSize: "الحجم الإجمالي المستهلك",
      statUrgent: "أولوية قصوى (عاجل)",
      statGemini: "تكامل نواة Gemini SDK",
      editingDoc: "تعديل حوكمة وتصنيف المستند الإداري",
      titleLabel: "عنوان الوثيقة",
      catLabel: "الفئة والنوع",
      impLabel: "مستوى الأولوية",
      langLabel: "الغلاف اللغوي للمستند",
      tagsLabel: "الوسوم الدلالية (مفصولة بفاصلة)",
      summaryLabel: "الملخص التنفيذي للمستند (تخطي تلقائي)",
      saveBtn: "حفظ التغييرات المؤرشفة",
      cancelBtn: "إلغاء الأمر",
      bulkTitle: "محاكاة وثائق الشركات الجزائرية B2B",
      bulkSub: "بذرة وثائق ومستندات تجارية جاهزة لاختبار تماسك محرك البحث وأداء المخططات البيانية Recharts.",
      resetDb: "إعادة تعيين المصنع",
      sysLogs: "سجل العمليات والتلخيص التلقائي (القياس الفوري)",
      promptGuardTitle: "التعليمات البرمجية للتوجيه الدلالي المستخلص",
      aiTempLabel: "مؤشر حرارة الاستقراء (منحنى الإبداع)",
      aiTempDesc: "تحديد درجة حرارة منخفضة يضمن استخلاصاً دقيقاً وحتمياً للشروط المالية وعناوين الشركات دون اختلاق.",
      modelSelector: "سلالة نموذج لغة الذكاء الاصطناعي",
      fallbackActive: "تفعيل المعالج المحلي البديل عند غياب المفتاح"
    }
  }[lang];

  // Colors
  const COLORS = ["#0066FE", "#10B981", "#6366F1", "#F59E0B"];

  // Filtered docs for admin table
  const filteredDocs = documents.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(adminSearch.toLowerCase()) || 
                          doc.category.toLowerCase().includes(adminSearch.toLowerCase()) ||
                          doc.content.toLowerCase().includes(adminSearch.toLowerCase());
    const matchesCat = adminCatFilter ? doc.category === adminCatFilter : true;
    const matchesLang = adminLangFilter ? doc.language === adminLangFilter : true;
    return matchesSearch && matchesCat && matchesLang;
  });

  const categories = Array.from(new Set(documents.map(d => d.category)));

  return (
    <div id="admin-workspace-view" className="bg-slate-50 min-h-screen p-6 rounded-3xl border border-slate-200 shadow-md space-y-8 animate-fadeIn">
      
      {/* Title block with back action */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-600 rounded-2xl text-white shadow-sm">
            <SlidersHorizontal className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-black text-slate-800 tracking-tight">{trans.panelTitle}</h2>
              <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                Admin
              </span>
            </div>
            <p className="text-xs text-slate-500 leading-none mt-1">{trans.panelSub}</p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="inline-flex items-center gap-2 bg-white text-slate-700 hover:text-slate-900 font-medium text-xs px-4 py-2 rounded-xl border border-slate-200 shadow-2xs hover:bg-slate-50 transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{trans.backBtn}</span>
        </button>
      </div>

      {/* Admin Panel Quick Tabs */}
      <div className="flex border-b border-slate-200 bg-slate-100/80 p-1 rounded-xl max-w-sm sm:max-w-md">
        <button
          onClick={() => setAdminTab("dashboard")}
          className={`flex-1 py-2 text-center text-xs font-semibold rounded-lg transition-all cursor-pointer ${
            adminTab === "dashboard"
              ? "bg-white text-blue-600 shadow-2xs"
              : "text-slate-500 hover:text-slate-700"
          }`}
        >
          {trans.tabDashboard}
        </button>
        <button
          onClick={() => setAdminTab("documents")}
          className={`flex-1 py-2 text-center text-xs font-semibold rounded-lg transition-all cursor-pointer ${
            adminTab === "documents"
              ? "bg-white text-blue-600 shadow-2xs"
              : "text-slate-500 hover:text-slate-700"
          }`}
        >
          {trans.tabDocList} ({documents.length})
        </button>
        <button
          onClick={() => setAdminTab("tuning")}
          className={`flex-1 py-2 text-center text-xs font-semibold rounded-lg transition-all cursor-pointer ${
            adminTab === "tuning"
              ? "bg-white text-blue-600 shadow-2xs"
              : "text-slate-500 hover:text-slate-700"
          }`}
        >
          AI Tuning Console
        </button>
      </div>

      {/* VIEW PANEL TAB : DASHBOARD */}
      {adminTab === "dashboard" && (
        <div className="space-y-6">
          
          {/* Quick Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* KPI 1 : Documents totals */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 block leading-none">
                  {trans.statTotal}
                </span>
                <span className="text-3xl font-extrabold text-[#0F172A]">{totalDocs}</span>
                <span className="text-[10px] text-green-500 font-medium block">
                  +1 actif cette heure
                </span>
              </div>
              <div className="p-3 bg-blue-50 text-[#0066FE] rounded-2xl">
                <FileText className="w-5 h-5" />
              </div>
            </div>

            {/* KPI 2 : Storage Footprint */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 block leading-none">
                  {trans.statSize}
                </span>
                <span className="text-3xl font-extrabold text-[#0F172A]">{totalSizeKb} <span className="text-sm font-semibold text-slate-400">KB</span></span>
                <span className="text-[10px] text-slate-500 block">
                  Nappe d'indexation locale
                </span>
              </div>
              <div className="p-3 bg-emerald-50 text-[#10B981] rounded-2xl">
                <Database className="w-5 h-5" />
              </div>
            </div>

            {/* KPI 3 : Urgent priority */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 block leading-none">
                  {trans.statUrgent}
                </span>
                <span className="text-3xl font-extrabold text-red-600">{urgentDocsCount}</span>
                <span className="text-[10px] text-red-400 block">
                  Nécessitent une attention IA
                </span>
              </div>
              <div className="p-3 bg-red-50 text-red-600 rounded-2xl">
                <AlertTriangle className="w-5 h-5" />
              </div>
            </div>

            {/* KPI 4 : Active Model Status */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 block leading-none">
                  {trans.statGemini}
                </span>
                <span className="text-xs font-bold text-amber-700 bg-amber-50 rounded-md py-1 px-1.5 border border-amber-200 inline-block mt-1">
                  {modelType}
                </span>
                <span className="text-[9px] text-slate-500 block mt-1.5">
                  Temp: {aiTemperature} • Hybrid fallback active
                </span>
              </div>
              <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl">
                <Cpu className="w-5 h-5" />
              </div>
            </div>

          </div>

          {/* Graphical Analytics Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Chart A: Distribution by category (BarChart recharts) */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs space-y-4">
              <div>
                <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Classification Thématique</h4>
                <p className="text-[11px] text-slate-500">Répartition des documents indexés par dossier fonctionnel</p>
              </div>

              <div className="h-[210px] w-full bg-slate-50/50 rounded-xl p-2 border border-slate-100 flex items-center justify-center">
                {categoryChartData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={categoryChartData}
                      margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
                    >
                      <XAxis dataKey="name" tick={{ fontSize: 9 }} stroke="#94A3B8" />
                      <YAxis allowDecimals={false} tick={{ fontSize: 9 }} stroke="#94A3B8" />
                      <Tooltip contentStyle={{ fontSize: "11px", borderRadius: "8px" }} />
                      <Bar dataKey="count" fill="#0066FE" radius={[4, 4, 0, 0]}>
                        {categoryChartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <span className="text-xs text-slate-400">Aucune donnée disponible</span>
                )}
              </div>
            </div>

            {/* Chart B: Language allocation (PieChart / list) */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs space-y-4 flex flex-col justify-between">
              <div>
                <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Répartition Linguistique</h4>
                <p className="text-[11px] text-slate-500">Volume de documents d'affaires par langue de rédaction</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                
                {/* Visual Circle Representation */}
                <div className="h-[120px] w-full flex items-center justify-center relative">
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-xl font-bold text-slate-800">{documents.length}</span>
                    <span className="text-[9px] text-slate-400 uppercase">Docs actifs</span>
                  </div>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[
                          { name: "Français", value: languagesBreakdown.fr },
                          { name: "Arabe", value: languagesBreakdown.ar },
                          { name: "Bilingue", value: languagesBreakdown.bilingual }
                        ]}
                        cx="50%"
                        cy="50%"
                        innerRadius={35}
                        outerRadius={50}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        <Cell fill="#0066FE" />
                        <Cell fill="#10B981" />
                        <Cell fill="#EC4899" />
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                {/* Legend list with numeric count & percentages */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs border-b border-slate-100 pb-1.5">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#0066FE] block"></span>
                      <span className="text-slate-600 font-medium">Français (FR)</span>
                    </div>
                    <span className="font-bold text-slate-800">{languagesBreakdown.fr} docs</span>
                  </div>
                  <div className="flex items-center justify-between text-xs border-b border-slate-100 pb-1.5">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] block"></span>
                      <span className="text-slate-600 font-medium">Arabe (AR)</span>
                    </div>
                    <span className="font-bold text-slate-800">{languagesBreakdown.ar} docs</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#EC4899] block"></span>
                      <span className="text-slate-600 font-medium">Bilingues</span>
                    </div>
                    <span className="font-bold text-slate-800">{languagesBreakdown.bilingual} docs</span>
                  </div>
                </div>

              </div>
              
              <div className="bg-blue-50/50 border border-blue-100 p-2.5 rounded-xl text-[10.5px] text-blue-800">
                La détection automatique s'accomplit par calcul des jeux de caractères arabes Unicode.
              </div>
            </div>

          </div>

          {/* Quick-Seed Templates Section */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-2xs space-y-4">
            <div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-600" />
                <h3 className="text-sm font-bold text-slate-800">{trans.bulkTitle}</h3>
              </div>
              <p className="text-xs text-slate-500">{trans.bulkSub}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {sampleTemplates.map((template, index) => (
                <div 
                  key={index} 
                  className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col justify-between hover:border-blue-300 transition-all cursor-pointer group"
                  onClick={() => handleSeedDocument(template)}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-md ${
                        template.importance === "Urgent" 
                          ? "bg-red-50 text-red-700 border border-red-100" 
                          : "bg-slate-100 text-slate-700"
                      }`}>
                        {template.importance}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">{template.language.toUpperCase()}</span>
                    </div>
                    <h5 className="text-xs font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                      {template.title}
                    </h5>
                    <p className="text-[10px] text-slate-500 line-clamp-2 leading-normal">
                      {template.content}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 text-blue-600 text-[10px] font-bold mt-4 pt-2 border-t border-slate-200/60 ml-auto">
                    <Plus className="w-3 h-3" />
                    <span>Seeder ce document</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Danger Zone Controls */}
            <div className="pt-4 border-t border-slate-100 flex flex-wrap justify-between items-center gap-4">
              <p className="text-[11px] text-slate-400">
                L'action de seeding intègre directement un processus d'évaluation sémantique local ou cloud.
              </p>
              
              <button
                onClick={handleResetDatabase}
                className="bg-red-50 hover:bg-red-100 text-red-700 font-bold text-xs px-4 py-2 rounded-xl border border-red-200 flex items-center gap-1.5 transition-all cursor-pointer shadow-3xs"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{trans.resetDb}</span>
              </button>
            </div>

          </div>

          {/* Audit Logs terminal */}
          <div className="bg-slate-900 rounded-2xl p-4 text-slate-200 font-mono text-[10.5px] leading-relaxed space-y-2 border border-slate-800 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500 shrink-0"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-400 shrink-0"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-green-500 shrink-0"></div>
                <span className="text_slate-400 text-[10px] ml-2">syslog@joelink-run-container:~</span>
              </div>
              <button 
                onClick={() => setTelemetryLogs(["[SYSTEM] Logs effacés.", `[STATUS] DB OK - Coeur : ${modelType}`])} 
                className="text-[9px] text-slate-500 hover:text-slate-300 underline font-semibold cursor-pointer"
              >
                Clear logs
              </button>
            </div>
            
            <div className="max-h-[160px] overflow-y-auto space-y-1 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
              {telemetryLogs.map((log, idx) => {
                let colorClass = "text-slate-300";
                if (log.includes("[ERROR]")) colorClass = "text-red-400 font-bold";
                if (log.includes("[SUCCESS]")) colorClass = "text-green-400";
                if (log.includes("[ACTION]")) colorClass = "text-blue-400";
                if (log.includes("[SYSTEM]")) colorClass = "text-amber-300 font-semibold";
                return (
                  <div key={idx} className={colorClass}>
                    {log}
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      )}

      {/* VIEW PANEL TAB : DOCUMENT DIRECTORY & OVERRIDE */}
      {adminTab === "documents" && (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-2xs space-y-6">
          
          {/* Internal filters for the active table */}
          <div className="flex flex-col sm:flex-row flex-wrap gap-3 items-center justify-between">
            <div className="relative w-full sm:max-w-xs">
              <input
                type="text"
                placeholder="Filtrez titre, texte..."
                value={adminSearch}
                onChange={(e) => setAdminSearch(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 text-xs px-3 py-2 pl-8 rounded-lg outline-none focus:border-blue-400"
              />
              <span className="absolute left-2.5 top-2.5 text-slate-400 pointer-events-none">🔍</span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
              {/* Category filter dropdown */}
              <select
                value={adminCatFilter}
                onChange={(e) => setAdminCatFilter(e.target.value)}
                className="bg-slate-50 border border-slate-200 text-xs px-2.5 py-1.5 rounded-md text-slate-700 outline-none"
              >
                <option value="">Tous les dossiers</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>

              {/* Language filter dropdown */}
              <select
                value={adminLangFilter}
                onChange={(e) => setAdminLangFilter(e.target.value)}
                className="bg-slate-50 border border-slate-200 text-xs px-2.5 py-1.5 rounded-md text-slate-700 outline-none"
              >
                <option value="">Toutes les langues</option>
                <option value="fr">Français</option>
                <option value="ar">العربية</option>
                <option value="bilingual">Bilingues</option>
              </select>
            </div>
          </div>

          {/* Core Table Grid layout */}
          <div className="overflow-x-auto rounded-xl border border-slate-200 select-text">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 border-b border-slate-200 uppercase font-black tracking-wider">
                  <th className="px-4 py-3">ID / Titre</th>
                  <th className="px-4 py-3">Catégorie</th>
                  <th className="px-4 py-3">Priorité</th>
                  <th className="px-4 py-3">Langue</th>
                  <th className="px-4 py-3 text-right">Taille</th>
                  <th className="px-4 py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredDocs.map((doc) => (
                  <tr key={doc.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="px-4 py-3">
                      <div className="font-bold text-slate-800">{doc.title}</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">ID: <code className="bg-slate-100 px-1 py-0.2 rounded font-mono">{doc.id}</code> • Date : {new Date(doc.createdAt).toLocaleDateString()}</div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md">
                        {doc.category}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-block font-bold px-2 py-0.5 rounded-md text-[10px] ${
                        doc.importance === "Urgent" 
                          ? "bg-red-50 text-red-700 border border-red-100" 
                          : doc.importance === "Normal"
                            ? "bg-blue-50 text-blue-700 border border-blue-100"
                            : "bg-slate-100 text-slate-600"
                      }`}>
                        {doc.importance}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-semibold uppercase text-slate-500">
                      {doc.language === "ar" ? "العربية" : doc.language === "fr" ? "Français" : "Bilingue"}
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-slate-600 font-medium">
                      {doc.size}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        
                        {/* Edit Button */}
                        <button
                          onClick={() => handleStartEdit(doc)}
                          className="p-1.5 rounded-md bg-slate-50 text-slate-500 hover:text-blue-600 hover:bg-blue-50 border border-slate-200 transition-colors cursor-pointer"
                          title="Modifier les métadonnées"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>

                        {/* Delete Button */}
                        <button
                          onClick={async (e) => {
                            addLog(`[ACTION] Demande de suppression du document ${doc.id}`);
                            await onDeleteDoc(doc.id, e);
                            addLog(`[SUCCESS] Document ${doc.id} retiré.`);
                          }}
                          className="p-1.5 rounded-md bg-slate-50 text-slate-400 hover:text-red-700 hover:bg-red-50 border border-slate-200 transition-colors cursor-pointer"
                          title="Supprimer immédiatement"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>

                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* ACTIVE INLINE EDITOR MODAL / FORM SECTION */}
          {editingDocId && (
            <div className="bg-blue-50/50 border border-blue-200 rounded-2xl p-5 mt-4 space-y-4 animate-fadeIn">
              
              <div className="flex items-center justify-between border-b border-blue-100 pb-2">
                <div className="flex items-center gap-2">
                  <Wrench className="w-4 h-4 text-blue-600" />
                  <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider">{trans.editingDoc}</h4>
                </div>
                <span className="text-[10px] font-mono font-bold bg-blue-100 px-1.5 rounded text-blue-800">ID: {editingDocId}</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Title */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">{trans.titleLabel}</label>
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs text-slate-800 outline-none focus:border-blue-400"
                  />
                </div>

                {/* Category selection */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">{trans.catLabel}</label>
                  <select
                    value={editCategory}
                    onChange={(e) => setEditCategory(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs text-slate-800 outline-none"
                  >
                    <option value="Contrats & Juridique">Contrats & Juridique</option>
                    <option value="Finances & Comptabilité">Finances & Comptabilité</option>
                    <option value="التقارير المالية والتشغيل">التقارير المالية والتشغيل</option>
                    <option value="Ressources Humaines">Ressources Humaines</option>
                    <option value="Technique & IT">Technique & IT</option>
                    <option value="Notes de Service">Notes de Service</option>
                    <option value="Général">Général</option>
                  </select>
                </div>

                {/* Importance Priority dropdown */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">{trans.impLabel}</label>
                  <div className="flex gap-2">
                    {["Basse", "Normal", "Urgent"].map((imp) => (
                      <button
                        key={imp}
                        type="button"
                        onClick={() => setEditImportance(imp as any)}
                        className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all border cursor-pointer ${
                          editImportance === imp
                            ? "bg-blue-600 text-white border-blue-600 shadow-2xs"
                            : "bg-white text-slate-500 border-slate-200 hover:bg-slate-50"
                        }`}
                      >
                        {imp}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Redaction Language selection */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">{trans.langLabel}</label>
                  <select
                    value={editLanguage}
                    onChange={(e) => setEditLanguage(e.target.value as any)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs text-slate-800 outline-none"
                  >
                    <option value="fr">Français</option>
                    <option value="ar">العربية (Arabic)</option>
                    <option value="bilingual">Bilingue (Français/Arabe)</option>
                  </select>
                </div>

                {/* Dynamic Tags list */}
                <div className="space-y-1 md:col-span-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">{trans.tagsLabel}</label>
                  <input
                    type="text"
                    value={editTags}
                    onChange={(e) => setEditTags(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs text-slate-800 outline-none focus:border-blue-400"
                    placeholder="Juridique, Sidi Yahia, Loyer"
                  />
                </div>

                {/* Large executive summary rewrite */}
                <div className="space-y-1 md:col-span-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">{trans.summaryLabel}</label>
                  <textarea
                    rows={3}
                    value={editSummary}
                    onChange={(e) => setEditSummary(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs text-slate-800 outline-none focus:border-blue-400 leading-normal"
                  />
                </div>

              </div>

              <div className="flex gap-2 pt-2 justify-end">
                <button
                  onClick={() => setEditingDocId(null)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-xs px-4 py-2 rounded-xl transition-all cursor-pointer"
                >
                  {trans.cancelBtn}
                </button>
                <button
                  onClick={handleSaveDocEdit}
                  disabled={isSaving}
                  className="bg-[#0066FE] hover:bg-blue-600 text-white font-bold text-xs px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-55 shadow-2xs"
                >
                  {isSaving ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Synchronisation...</span>
                    </>
                  ) : (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>{trans.saveBtn}</span>
                    </>
                  )}
                </button>
              </div>

            </div>
          )}

        </div>
      )}

      {/* VIEW PANEL TAB : AI CONFIG TUNING */}
      {adminTab === "tuning" && (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-2xs space-y-6">
          
          <div>
            <h3 className="font-extrabold text-[#0F172A] tracking-tight text-sm">JoeLink AI Core Orchestrateur</h3>
            <p className="text-xs text-slate-500">Ajustez finement les variables d'échantillonnage sémantique de l'infrastructure Cloud Run.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            
            <div className="space-y-6">
              
              {/* Temperature slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-slate-700 uppercase flex items-center gap-1.5">
                    <Flame className="w-4 h-4 text-orange-500" />
                    <span>{trans.aiTempLabel}</span>
                  </label>
                  <span className="bg-orange-50 text-orange-700 text-xs font-mono font-bold px-2 py-0.5 rounded border border-orange-200">
                    {aiTemperature}
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={aiTemperature}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value);
                    setAiTemperature(val);
                    addLog(`[AI STATUS] Température ajustée à ${val}`);
                  }}
                  className="w-full accent-blue-600 cursor-pointer h-1.5 bg-slate-200 rounded-lg appearance-none"
                />
                <p className="text-[10.5px] text-slate-500 leading-normal">
                  {trans.aiTempDesc}
                </p>
              </div>

              {/* Model selection */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase block">
                  {trans.modelSelector}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    { id: "gemini-3.5-flash", name: "Gemini 3.5 Flash", speed: "Rapide (~150ms)", type: "Conseillé" },
                    { id: "gemini-3.5-pro", name: "Gemini 3.5 Pro", speed: "Complexe (~650ms)", type: "Raisonnement" }
                  ].map((m) => (
                    <button
                      key={m.id}
                      onClick={() => {
                        setModelType(m.id);
                        addLog(`[SYSTEM] Modèle LLM réorienté vers : ${m.id}`);
                      }}
                      className={`p-3 rounded-2xl border text-left cursor-pointer transition-all ${
                        modelType === m.id
                          ? "bg-blue-50 border-blue-500 text-[#0066FE]"
                          : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      <div className="font-bold text-xs">{m.name}</div>
                      <div className="text-[9.5px] text-slate-400 mt-1">{m.speed} • {m.type}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Fallback override rule toggle */}
              <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-2xl">
                <div>
                  <div className="text-xs font-semibold text-slate-750">{trans.fallbackActive}</div>
                  <div className="text-[10px] text-slate-400">Force l'outil d'évaluation à utiliser le parser déterministe autonome algérien.</div>
                </div>
                <input
                  type="checkbox"
                  checked={useFallbackMode}
                  onChange={(e) => {
                    const ch = e.target.checked;
                    setUseFallbackMode(ch);
                    addLog(`[SYSTEM] Mode de secours forcé : ${ch ? "ACTIF" : "INACTIF"}`);
                  }}
                  className="w-4 h-4 rounded text-blue-600 outline-none accent-blue-600 cursor-pointer"
                />
              </div>

            </div>

            {/* Prompt Guard instructions */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 uppercase block">
                {trans.promptGuardTitle}
              </label>
              <textarea
                rows={10}
                value={systemPrompt}
                onChange={(e) => {
                  setSystemPrompt(e.target.value);
                  addLog("[SYSTEM] Directives de Prompt personnalisées par l'administrateur.");
                }}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-[11px] font-mono text-slate-700 leading-normal focus:border-blue-450 outline-none"
              />
              <p className="text-[10px] text-slate-400">
                Ces métadonnées instruisent la couche de complétion afin d'indexer proprement le PDF ou texte brut soumis par les clients algériens.
              </p>
            </div>

          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end gap-2">
            <button
              onClick={() => {
                setAiTemperature(0.3);
                setSystemPrompt("Vous êtes un expert en gestion de documents d'entreprise algériens (JoeLink AI). Analysez le texte d'un document pour en extraire des métadonnées, un résumé exécutif...");
                setModelType("gemini-3.5-flash");
                setUseFallbackMode(false);
                addLog("[SYSTEM] Paramètres d'IA réinitialisés d'usine.");
              }}
              className="bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-xs px-4 py-2 rounded-xl transition-all cursor-pointer"
            >
              Restaurer défauts d'usine
            </button>
          </div>

        </div>
      )}

    </div>
  );
}
