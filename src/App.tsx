import React, { useState, useEffect, useRef } from "react";
import { 
  Search, 
  FileText, 
  Plus, 
  Trash2, 
  Send, 
  ArrowLeft, 
  Clock, 
  AlertCircle, 
  Sparkles, 
  Check, 
  Layers, 
  Wifi, 
  CheckCircle2, 
  Folder,
  Tag,
  MessageSquare,
  HelpCircle,
  TrendingUp,
  FileDigit,
  Download,
  Info
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Document } from "./seedData.js";
import FinancialDataVisualizer, { isFinancialDocument } from "./components/FinancialDataVisualizer.js";
import AdminInterface from "./components/AdminInterface.js";
import { Settings } from "lucide-react";

export default function App() {
  // Localization state
  const [lang, setLang] = useState<"fr" | "ar">("fr");

  // App core states
  const [documents, setDocuments] = useState<Document[]>([]);
  const [isAppLoading, setIsAppLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Document[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  // Connection profile (Simulation for Algeria Telecom / 4G low bandwidth context)
  const [lowBandwidthMode, setLowBandwidthMode] = useState(false);

  // Workspace Split-Screen active document states
  const [activeDocument, setActiveDocument] = useState<Document | null>(null);
  const [isLoadingDoc, setIsLoadingDoc] = useState(false);
  const [loadingDocProgress, setLoadingDocProgress] = useState(0);

  // Q&A states for selected document
  const [qaQuery, setQaQuery] = useState("");
  const [qaChat, setQaChat] = useState<{ query: string; answer: string }[]>([]);
  const [isAnswering, setIsAnswering] = useState(false);

  // Add Document form states
  const [showAddModal, setShowAddModal] = useState(false);
  const [showAdminWorkspace, setShowAdminWorkspace] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [newLanguage, setNewLanguage] = useState<"fr" | "ar">("fr");
  const [isUploading, setIsUploading] = useState(false);

  // Sidebar / Category filter states
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // AI interactive suggestion prompts for the Q&A box
  const getSuggestionsForDoc = (docId: string) => {
    if (docId === "doc-1") {
      return lang === "fr" 
        ? ["Quel est le montant du loyer ?", "Quelle est la durée de ce bail ?", "Quelles clauses de résiliation ?"]
        : ["ما هي قيمة الإيجار الشهري؟", "ما هي مدة عقد الإيجار؟", "ما هي شروط الفسخ المسبق؟"];
    } else if (docId === "doc-2") {
      return lang === "fr"
        ? ["Quel est le taux de croissance ?", "Quels sont les défis en Algérie ?", "Quel budget en dinars (DA) ?"]
        : ["ما هي نسبة نمو مبيعات الاشتراكات؟", "ما هي التحديات المطروحة في الجزائر؟", "ما هي خطة عام 2025؟"];
    } else if (docId === "doc-3") {
      return lang === "fr"
        ? ["Quels prérequis pour internet ?", "Combien de jours autorisés ?", "Quelle sécurité pour les clés USB ?"]
        : ["ما هي متطلبات سرعة الإنترنت للعمل؟", "كم عدد الأيام المسموح بها عن بعد؟", "كيف يتم حفظ أمن البيانات؟"];
    }
    return lang === "fr"
      ? ["Fais-moi une synthèse concise.", "Qui est le principal décisionnaire ?", "Quelles dates importantes ?"]
      : ["لخص لي هذا المستند بإيجاز.", "ما هي الأطراف المعنية الواردة؟", "ما هي التواريخ الهامة؟"];
  };

  // Translations
  const t = {
    fr: {
      appName: "JoeLink AI",
      appSub: "Plateforme B2B d'intelligence documentaire moderne",
      homeTitle: "Recherche Sémantique Moderne",
      homeSub: "Comprenez instantanément le sens profond de vos contrats, rapports et notes de service en s'affranchissant des mots clés.",
      searchPlaceholder: "Que cherchez-vous ? (Ex: loyer à Sidi Yahia, clauses de résiliation, budget 2024...)",
      searchBtn: "Recherche IA",
      searching: "Analyse sémantique en cours...",
      recommendation: "Recommandations :",
      recentDocs: "Vos Documents Récents",
      autoCategories: "Catégories Automatiques",
      addBtn: "Nouveau Document",
      noResults: "Aucun document ne correspond sémantiquement à cette requête.",
      relevance: "Forte pertinence sémantique",
      relevanceScore: "Indice de confiance :",
      whyMatch: "Pourquoi ce document correspond :",
      originalDoc: "Document Original",
      tagTitle: "Tags Automatiques",
      summaryTitle: "Résumé Exécutif",
      qaTitle: "Interroger ce document",
      qaPlaceholder: "Posez n'importe quelle question sur le contrat...",
      qaBtn: "Poser",
      qaAnswering: "Réflexion de JoeLink AI...",
      allCategories: "Toutes les catégories",
      backToSearch: "Retour à l'accueil",
      size: "Taille du flux :",
      importance: "Priorité :",
      date: "Indexation :",
      skeletonLoading: "Chargement à bas débit (Algérie Télécom)...",
      simTraffic: "Optimisation de Bande Passante (Vitesse Max)",
      simTrafficDesc: "Activez pour compresser substantiellement le flux d'échange lors des connexions 4G / ADSL instables.",
      addDocTitle: "Indexer un nouveau document d'entreprise",
      docTitleInput: "Titre du document",
      docContentInput: "Contenu texte ou clauses juridiques du document...",
      docLangInput: "Langue dominante",
      cancel: "Annuler",
      uploading: "Génération de l'empreinte IA...",
      uploadSuccess: "Document analysé et indexé avec succès !",
      deleteSuccess: "Document retiré du système.",
      deleteConfirm: "Voulez-vous supprimer ce document de JoeLink AI ?",
      suggestLabel: "Suggestions d'analyse :",
      arabicDoc: "وثيقة باللغة العربية",
      frenchDoc: "Document en Français",
      noDocsYet: "Aucun document indexé pour le moment. Utilisez le bouton ci-dessus pour ajouter votre premier document d'affaires.",
      networkActive: "Noyau autonome actif",
      networkLow: "Mode compression 4G activé",
      adminBtn: "Console Admin"
    },
    ar: {
      appName: "جو-لينك ذ.م.م",
      appSub: "المنصة الذكية لإدارة وتلخيص الوثائق التجارية والمؤسساتية",
      homeTitle: "محرك البحث الدلالي الذكي",
      homeSub: "افهم المعنى العميق لعقودك، تقاريرك، ومذكراتك الإدارية فوراً دون الارتباط بالكلمات المفتاحية التقليدية.",
      searchPlaceholder: "ما الذي تبحث عنه؟ (مثال: عقد إيجار سيدي يحيى، بنود الفسخ، ميزانية 2024...)",
      searchBtn: "بحث الذكاء الاصطناعي",
      searching: "جاري تحليل المعنى الدلالي...",
      recommendation: "عمليات بحث مقترحة:",
      recentDocs: "الوثائق الأخيرة المكتشفة",
      autoCategories: "التصنيفات التلقائية للوثائق",
      addBtn: "إضافة مستند جديد",
      noResults: "لم يتم العثور على أي مستند يطابق هذا الاستفسار دلالياً.",
      relevance: "مطابقة دلالية قوية",
      relevanceScore: "مؤشر الثقة المعرفي:",
      whyMatch: "تفسير المطابقة الذكية للذكاء الاصطناعي:",
      originalDoc: "الوثيقة الأصلية المصدقة",
      tagTitle: "الوسوم والتصنيفات الذكية",
      summaryTitle: "الملخص التنفيذي المركز",
      qaTitle: "استجواب المستند بالذكاء الاصطناعي",
      qaPlaceholder: "اطرح أي سؤال حول بنود الاتفاق أو تفاصيل الأرقام...",
      qaBtn: "استفسر",
      qaAnswering: "جاري استقراء النص من جو-لينك...",
      allCategories: "جميع التصنيفات",
      backToSearch: "الرجوع للرئيسية",
      size: "حجم المستند:",
      importance: "درجة الأهمية:",
      date: "تاريخ الأرشفة:",
      skeletonLoading: "جاري تحميل الوثيقة بوضع التدفق المحدود...",
      simTraffic: "تحسين استهلاك البيانات (سرعة قصوى)",
      simTrafficDesc: "تفعيل ميزة ضغط البيانات لتسريع التصفح في ظروف اتصالات 4G أو ADSL المحدودة.",
      addDocTitle: "أرشفة وتحليل وثيقة جديدة بالنظام",
      docTitleInput: "عنوان الوثيقة أو العقد",
      docContentInput: "نص المستند أو الشروط القانونية والبنود الفنية بالتفصيل...",
      docLangInput: "اللغة الرئيسية",
      cancel: "إلغاء",
      uploading: "جاري توليد الملخص والتصنيف الآلي...",
      uploadSuccess: "تم تحليل وأرشفة المستند بنجاح واقتلاع تفاصيله التنفيذية!",
      deleteSuccess: "تم حذف المستند من قاعدة البيانات بنجاح.",
      deleteConfirm: "هل أنت متأكد من رغبتك في حذف هذا المستند نهائياً؟",
      suggestLabel: "أسئلة مقترحة للتحليل:",
      arabicDoc: "وثيقة باللغة العربية",
      frenchDoc: "Document en Français",
      noDocsYet: "لا توجد وثائق مؤرشفة حالياً. استخدم الزر لإضافة أول وثيقة لك.",
      networkActive: "النواة الذكية مستقرة",
      networkLow: "نمط الاتصال المحدود نشط",
      adminBtn: "لوحة المشرف"
    }
  }[lang];

  // Load all documents from the Express server
  const fetchDocuments = async () => {
    try {
      const res = await fetch("/api/documents");
      const data = await res.json();
      setDocuments(data);
    } catch (err) {
      console.error("Error fetching docs", err);
    } finally {
      setIsAppLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  // Handle semantic search via backend
  const handleSearch = async (e?: React.FormEvent, customQuery?: string) => {
    if (e) e.preventDefault();
    const queryToUse = customQuery !== undefined ? customQuery : searchQuery;
    if (!queryToUse.trim()) {
      setSearchResults([]);
      setHasSearched(false);
      return;
    }

    setIsSearching(true);
    setHasSearched(true);
    setActiveDocument(null); // return to search panel

    // Simulating low-bandwidth slow network transition in Algeria context
    const initialDelay = lowBandwidthMode ? 1800 : 300;
    setTimeout(async () => {
      try {
        const res = await fetch("/api/search", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: queryToUse })
        });
        const data = await res.json();
        setSearchResults(data);
      } catch (err) {
        console.error("Error during search", err);
      } finally {
        setIsSearching(false);
      }
    }, initialDelay);
  };

  // Clear search results to go back home
  const clearSearch = () => {
    setSearchQuery("");
    setSearchResults([]);
    setHasSearched(false);
    setSelectedCategory(null);
  };

  // Select a document to read in the workspace (split layout)
  const selectDocument = (doc: Document) => {
    setIsLoadingDoc(true);
    setLoadingDocProgress(0);
    setQaChat([]);
    setActiveDocument(doc);
    
    // Smooth loader simulation to mimic Algerian network environment perfectly
    const duration = lowBandwidthMode ? 2000 : 550;
    const intervalTime = duration / 10;
    
    const interval = setInterval(() => {
      setLoadingDocProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsLoadingDoc(false);
          return 100;
        }
        return prev + 10;
      });
    }, intervalTime);
  };

  // Delete a document
  const handleDeleteDoc = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm(t.deleteConfirm)) return;

    try {
      await fetch(`/api/documents/${id}`, { method: "DELETE" });
      setDocuments((prev) => prev.filter(d => d.id !== id));
      if (activeDocument?.id === id) {
        setActiveDocument(null);
      }
      if (searchResults.length > 0) {
        setSearchResults((prev) => prev.filter(d => d.id !== id));
      }
      alert(t.deleteSuccess);
    } catch (err) {
      console.error(err);
    }
  };

  // Ask AI about active document context
  const handleAskAI = async (e?: React.FormEvent, presetQuery?: string) => {
    if (e) e.preventDefault();
    const queryText = presetQuery || qaQuery;
    if (!queryText.trim() || !activeDocument) return;

    const currentQuery = queryText;
    setQaQuery("");
    setIsAnswering(true);

    // optimistically add query to chat history
    setQaChat((prev) => [...prev, { query: currentQuery, answer: "" }]);

    // simulate connection delay for Algerian Telecom
    const queryDelay = lowBandwidthMode ? 1500 : 400;
    setTimeout(async () => {
      try {
        const res = await fetch(`/api/documents/${activeDocument.id}/query`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: currentQuery, history: qaChat })
        });
        const data = await res.json();
        
        setQaChat((prev) => {
          const updated = [...prev];
          if (updated.length > 0) {
            updated[updated.length - 1].answer = data.answer;
          }
          return updated;
        });
      } catch (err) {
        console.error(err);
        setQaChat((prev) => {
          const updated = [...prev];
          if (updated.length > 0) {
            updated[updated.length - 1].answer = "Erreur de connexion. Veuillez réessayer.";
          }
          return updated;
        });
      } finally {
        setIsAnswering(false);
      }
    }, queryDelay);
  };

  // Submit / Index new document on the server
  const handleAddDocument = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    setIsUploading(true);
    const uploadDelay = lowBandwidthMode ? 2500 : 800;

    setTimeout(async () => {
      try {
        const res = await fetch("/api/documents", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: newTitle,
            content: newContent,
            language: newLanguage
          })
        });
        const addedDoc = await res.json();
        
        // update client lists
        setDocuments((prev) => [addedDoc, ...prev]);
        setShowAddModal(false);
        setNewTitle("");
        setNewContent("");
        
        // select newly added document immediately
        selectDocument(addedDoc);
        alert(t.uploadSuccess);
      } catch (err) {
        console.error(err);
        alert("Erreur lors de l'indexation.");
      } finally {
        setIsUploading(false);
      }
    }, uploadDelay);
  };

  // Auto categories compiled dynamically from indexed documents
  const allAvailableCategories = Array.from(new Set(documents.map(d => d.category)));

  // Display docs matching category or default search
  const displayedDocuments = selectedCategory 
    ? documents.filter(d => d.category === selectedCategory)
    : documents;

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-[#0F172A] font-sans transition-colors duration-150 relative">
      
      {/* Upper Status strip & Title Bar */}
      <header className="border-b border-slate-200 bg-white sticky top-0 z-40 px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Logo Brand with custom JoeLinkAI vector logo */}
          <div className="flex items-center gap-3 cursor-pointer select-none group" onClick={clearSearch}>
            <div className="flex items-center justify-center transition-transform duration-350 group-hover:scale-105">
              <svg 
                className="w-10 h-10 shrink-0" 
                viewBox="0 0 480 480" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Interlocking Link 1 */}
                <path 
                  d="M154.5 241.5L241.5 154.5C266.9 129.1 308.1 129.1 333.5 154.5C358.9 179.9 358.9 221.1 333.5 246.5L246.5 333.5C221.1 358.9 179.9 358.9 154.5 333.5" 
                  stroke="#0066FE" 
                  strokeWidth="44" 
                  strokeLinecap="round" 
                />
                {/* Interlocking Link 2 */}
                <path 
                  d="M325.5 238.5L238.5 325.5C213.1 350.9 171.9 350.9 146.5 325.5C121.1 300.1 121.1 258.9 146.5 233.5L233.5 146.5C258.9 121.1 300.1 121.1 325.5 146.5" 
                  stroke="#0066FE" 
                  strokeWidth="44" 
                  strokeLinecap="round" 
                />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-extrabold tracking-tight text-[#0066FE] font-sans flex items-center">
                  JoeLink<span className="font-bold">AI</span>
                </span>
                <span className="bg-emerald-50 text-emerald-700 text-[11px] font-medium px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1 shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  v2.0 Algerian-Core
                </span>
              </div>
              <p className="text-xs text-slate-500 hidden sm:block">{t.appSub}</p>
            </div>
          </div>

          {/* Quick Stats Network Bar & Config */}
          <div className="flex flex-wrap items-center gap-3">
            
            {/* Algerian Connection Profiler */}
            <div className={`flex items-center gap-2 border px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
              lowBandwidthMode 
                ? "bg-amber-50 text-amber-800 border-amber-200" 
                : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
            }`}
              onClick={() => setLowBandwidthMode(!lowBandwidthMode)}
              title="Cliquez pour simuler ou optimiser en cas de mauvaise connectivité"
            >
              <Wifi className={`w-3.5 h-3.5 ${lowBandwidthMode ? "text-amber-600" : "text-green-600"}`} />
              <span>{lowBandwidthMode ? t.networkLow : t.networkActive}</span>
              <span className={`w-2 h-2 rounded-full ${lowBandwidthMode ? "bg-amber-500" : "bg-emerald-500"}`}></span>
            </div>

            {/* Language Switch */}
            <div className="flex items-center border border-slate-200 rounded-lg p-0.5 bg-slate-100 text-xs font-semibold">
              <button 
                onClick={() => setLang("fr")}
                className={`px-3 py-1 rounded-md transition-all ${
                  lang === "fr" 
                    ? "bg-white text-[#0F172A] shadow-xs" 
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Français
              </button>
              <button 
                onClick={() => setLang("ar")}
                className={`px-3 py-1 rounded-md tracking-wide font-medium transition-all ${
                  lang === "ar" 
                    ? "bg-white text-[#0F172A] shadow-xs" 
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                العربية
              </button>
            </div>

            {/* Admin Console Trigger */}
            <button
              onClick={() => {
                setShowAdminWorkspace(!showAdminWorkspace);
                setActiveDocument(null); // Return to home grid to show admin if active
              }}
              className={`font-medium text-xs px-4 py-2 rounded-lg flex items-center gap-1.5 transition-all shadow-xs cursor-pointer border ${
                showAdminWorkspace 
                  ? "bg-amber-500 hover:bg-amber-600 border-amber-600 text-white" 
                  : "bg-slate-800 hover:bg-slate-900 border-slate-950 text-white"
              }`}
            >
              <Settings className="w-4 h-4" />
              <span>{t.adminBtn}</span>
            </button>

            {/* Index Doc Trigger */}
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-[#3B82F6] hover:bg-blue-600 text-white font-medium text-xs px-4 py-2 rounded-lg flex items-center gap-1.5 transition-all shadow-xs cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{t.addBtn}</span>
            </button>
          </div>
          
        </div>
      </header>

      {/* Main app canvas */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        
        {/* Toggleable warning on top to explain the adaptive low bandwidth mode */}
        {lowBandwidthMode && (
          <div className="bg-amber-50 border border-amber-200 text-amber-900 rounded-xl p-4 mb-6 text-sm flex gap-3 items-start animate-fadeIn">
            <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">{lang === 'fr' ? "Optimisation réseau actif" : "تحسين الشبكة نشط حالياً"}</p>
              <p className="opacity-90">
                {lang === 'fr' 
                  ? "Nous simulons et optimisons l'accès pour les débits ruraux algériens (ADSL 10MB, Connexions Mobiles 3G/4G). Les temps de calcul intègrent un sablier de compression locale automatique." 
                  : "يتم ضغط مستندات العملاء محلياً لتقليل حجم النقل الشبكي وتوفير سعة البيانات المناسبة للتغطيات الضعيفة في ربوع الوطن."}
              </p>
            </div>
          </div>
        )}

        <AnimatePresence mode="wait">
          
          {/* VIEW 0: ADMINISTRATION INTERFACE */}
          {showAdminWorkspace ? (
            <motion.div
              key="admin-workspace"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              <AdminInterface
                documents={documents}
                onDeleteDoc={handleDeleteDoc}
                onUpdateDocuments={(updatedDocs) => setDocuments(updatedDocs)}
                lang={lang}
                onClose={() => setShowAdminWorkspace(false)}
              />
            </motion.div>
          ) : !activeDocument && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-12"
            >
              
              {/* Master Split-Grid Hero Section with High-Resolution Illustration */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white border border-slate-200 p-8 md:p-12 rounded-3xl relative overflow-hidden shadow-xs">
                {/* Decorative background gradients */}
                <div className="absolute right-0 top-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>
                <div className="absolute left-1/4 bottom-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>

                {/* Left Side: Rich text presentation */}
                <div className="lg:col-span-7 space-y-5 text-left">
                  <div className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-750 font-semibold text-xs px-3 py-1.5 rounded-full border border-blue-100">
                    <Sparkles className="w-3.5 h-3.5 text-[#0066FE] animate-pulse" />
                    <span>JoeLink Enterprise Engine v2.0</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
                    {t.homeTitle}
                  </h2>
                  <p className="text-slate-600 text-sm md:text-base leading-relaxed max-w-xl">
                    {t.homeSub}
                  </p>
                </div>

                {/* Right Side: High Resolution Technology Hero Illustration */}
                <div className="lg:col-span-5 relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-2xl blur-md opacity-25 group-hover:opacity-35 transition-all duration-300"></div>
                  <div className="relative bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden aspect-[16/10] lg:aspect-[4/3] shadow-md">
                    {/* Gorgeous high-res tech backdrop representing neural indices with 16:9 ratio and referrer policy safety */}
                    <img 
                      src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=1200&q=80" 
                      alt="JoeLink AI Neural Connections" 
                      className="w-full h-full object-cover opacity-85 mix-blend-luminosity hover:mix-blend-normal transition-all duration-500 scale-102 group-hover:scale-100"
                      referrerPolicy="no-referrer"
                    />
                    
                    <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-md border border-slate-700/80 px-3 py-1.5 rounded-xl flex items-center gap-1.5 text-[10px] text-white">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                      <span className="font-medium tracking-wide">Semantic indexing active</span>
                    </div>

                    <div className="absolute bottom-4 right-4 left-4 bg-slate-900/90 backdrop-blur-md border border-slate-700/85 p-3 rounded-xl space-y-1">
                      <div className="flex justify-between items-center text-[10px]">
                        <span className="text-slate-400 font-bold tracking-wider uppercase">JoeLink Enterprise Core</span>
                        <span className="text-[#3B82F6] font-semibold">99.4% precision</span>
                      </div>
                      <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                        <div className="bg-gradient-to-r from-blue-500 via-blue-400 to-emerald-500 h-1 rounded-full w-[94%]"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Big Semantic Search Bar & Controls */}
              <div className="max-w-2xl mx-auto bg-white p-1 rounded-2xl border border-slate-200 focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-[#3B82F6] transition-all">
                <form onSubmit={handleSearch} className="flex items-center gap-2">
                  <div className="relative flex-grow flex items-center pl-4">
                    <Search className="w-5 h-5 text-slate-400 absolute left-4" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={t.searchPlaceholder}
                      className="w-full bg-transparent border-none py-3.5 pl-10 pr-4 text-sm focus:outline-none placeholder-slate-400 text-[#0f172a]"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSearching}
                    className="bg-[#3B82F6] hover:bg-blue-600 text-white font-semibold text-sm px-6 py-3 rounded-xl flex items-center gap-2 transition-all cursor-pointer disabled:opacity-75 focus:outline-none"
                  >
                    <Sparkles className="w-4 h-4 text-blue-200" />
                    <span>{isSearching ? t.searching : t.searchBtn}</span>
                  </button>
                </form>
              </div>

              {/* Recommended searches */}
              <div className="max-w-xl mx-auto flex items-center justify-center gap-2 flex-wrap text-xs text-slate-500">
                <span>{t.recommendation}</span>
                <button 
                  onClick={() => { setSearchQuery("Loyer commercial Sidi Yahia ou bureaux d'Alger"); handleSearch(undefined, "Loyer commercial Sidi Yahia ou bureaux d'Alger"); }}
                  className="bg-slate-100 hover:bg-slate-200 text-xs px-2.5 py-1 rounded-full border border-slate-200 transition-all text-slate-700 cursor-pointer"
                >
                  {lang === "fr" ? "Loyer Sidi Yahia" : "إيجار سيدي يحيى"}
                </button>
                <button 
                  onClick={() => { setSearchQuery("Taux de croissance des abonnements B2E et défis d'internet"); handleSearch(undefined, "Taux de croissance des abonnements B2E et défis d'internet"); }}
                  className="bg-slate-100 hover:bg-slate-200 text-xs px-2.5 py-1 rounded-full border border-slate-200 transition-all text-slate-700 cursor-pointer"
                >
                  {lang === "fr" ? "Problèmes internet et croissance" : "مشاكل الإنترنت والنمو"}
                </button>
                <button 
                  onClick={() => { setSearchQuery("Règles d'utilisation des disques durs ou clés USB à Hydra"); handleSearch(undefined, "Règles d'utilisation des disques durs ou clés USB à Hydra"); }}
                  className="bg-slate-100 hover:bg-slate-200 text-xs px-2.5 py-1 rounded-full border border-slate-200 transition-all text-slate-700 cursor-pointer"
                >
                  {lang === "fr" ? "Sécurité clés USB" : "أمان فلاشات USB"}
                </button>
              </div>

              {/* SECTION: SEARCH RESULTS GRID OR CATEGORY NAV */}
              {hasSearched ? (
                
                <div className="space-y-6 pt-4 animate-fadeIn">
                  
                  {/* Results Title with clearing trigger */}
                  <div className="flex justify-between items-center border-b border-slate-200 pb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-slate-500">{searchResults.length} {lang === "fr" ? "résultats trouvés" : "وثائق حليفة مطابقة"}</span>
                    </div>
                    <button 
                      onClick={clearSearch} 
                      className="text-xs font-semibold text-[#3B82F6] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>{t.backToSearch}</span>
                    </button>
                  </div>

                  {/* Results cards */}
                  {isSearching ? (
                    
                    /* Loading Skeleton for search */
                    <div className="space-y-4">
                      {[1, 2].map((i) => (
                        <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3 animate-pulse">
                          <div className="h-5 bg-slate-200 rounded-md w-1/3"></div>
                          <div className="h-4 bg-slate-100 rounded-md w-2/3"></div>
                          <div className="h-12 bg-slate-50 rounded-lg w-full"></div>
                        </div>
                      ))}
                    </div>
                  ) : searchResults.length === 0 ? (
                    
                    <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center max-w-lg mx-auto space-y-4">
                      <AlertCircle className="w-12 h-12 text-slate-400 mx-auto" />
                      <p className="text-slate-600 font-medium text-sm">{t.noResults}</p>
                      <button 
                        onClick={clearSearch}
                        className="bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 font-semibold px-4 py-2 rounded-lg text-xs cursor-pointer"
                      >
                        {t.backToSearch}
                      </button>
                    </div>
                  ) : (
                    
                    /* Active search result matches */
                    <div className="space-y-4">
                      {searchResults.map((doc) => {
                        const score = (doc as any).searchScore || 90;
                        const explanation = (doc as any).searchExplanation || "Matching";

                        return (
                          <div 
                            key={doc.id}
                            onClick={() => selectDocument(doc)}
                            className="bg-white border border-slate-200 rounded-2xl p-6 hover:border-[#3B82F6] hover:shadow-xs transition-all cursor-pointer relative overflow-hidden group"
                          >
                            
                            {/* Score stripe indicator */}
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#3B82F6] opacity-75"></div>

                            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                              <div className="space-y-2">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 roundedbg-slate-100 text-slate-600">
                                    {doc.category}
                                  </span>
                                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                                    doc.importance === "Urgent" 
                                      ? "bg-red-50 text-red-700 border border-red-150" 
                                      : "bg-slate-100 text-slate-600"
                                  }`}>
                                    {doc.importance}
                                  </span>
                                  <span className="text-xs text-slate-400 flex items-center gap-1">
                                    <Clock className="w-3 h-3" />
                                    {new Date(doc.createdAt).toLocaleDateString()}
                                  </span>
                                </div>

                                <h3 className="text-lg font-bold text-[#0F172A] group-hover:text-[#3B82F6] transition-colors flex items-center gap-1.5">
                                  <FileText className="w-4.5 h-4.5 text-slate-400" />
                                  <span>{doc.title}</span>
                                </h3>

                                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                                  {doc.summary}
                                </p>
                              </div>

                              {/* Relevance Score Badge */}
                              <div className="sm:text-right shrink-0">
                                <div className="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-xl">
                                  <Sparkles className="w-3.5 h-3.5 text-[#3B82F6]" />
                                  <span className="text-xs font-bold text-[#3B82F6]">{score}%</span>
                                  <span className="text-[10px] text-slate-400 font-medium hidden md:inline">match</span>
                                </div>
                                <p className="text-[10px] text-slate-400 mt-1">{doc.size}</p>
                              </div>
                            </div>

                            {/* Intelligent Semantic Explanation box */}
                            <div className="mt-4 bg-slate-50 border border-slate-150 rounded-xl p-3.5 text-xs text-slate-700 space-y-1">
                              <div className="font-semibold text-[#0F172A] flex items-center gap-1.5">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                                <span>{t.whyMatch}</span>
                              </div>
                              <p className="italic leading-relaxed">{explanation}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                </div>
              ) : (
                /* Default View: Categories & Latests Documents */
                <div className="space-y-10 pt-4">
                  
                  {/* Category grids */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-bold tracking-wider text-slate-400 uppercase flex items-center gap-1.5">
                      <Layers className="w-4 h-4" />
                      <span>{t.autoCategories}</span>
                    </h3>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      
                      {/* All Categories reset button */}
                      <div 
                        onClick={() => setSelectedCategory(null)}
                        className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between h-24 ${
                          selectedCategory === null 
                            ? "bg-[#0F172A] text-white border-transparent" 
                            : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
                        }`}
                      >
                        <Folder className={`w-5 h-5 ${selectedCategory === null ? "text-blue-400" : "text-slate-400"}`} />
                        <div>
                          <p className="text-xs font-bold truncate leading-tight">{t.allCategories}</p>
                          <p className="text-[10px] opacity-75 mt-0.5">{documents.length} docs</p>
                        </div>
                      </div>

                      {/* Calculated categories list */}
                      {allAvailableCategories.map((cat) => {
                        const count = documents.filter(d => d.category === cat).length;
                        const isSelected = selectedCategory === cat;

                        return (
                          <div 
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between h-24 ${
                              isSelected 
                                ? "bg-[#0F172A] text-white border-transparent" 
                                : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
                            }`}
                          >
                            <Layers className={`w-5 h-5 ${isSelected ? "text-blue-400" : "text-slate-400"}`} />
                            <div>
                              <p className="text-xs font-bold truncate leading-tight">{cat}</p>
                              <p className="text-[10px] opacity-75 mt-0.5">{count} docs</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Documents List */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-bold tracking-wider text-slate-400 uppercase flex items-center justify-between gap-1.5">
                      <div className="flex items-center gap-1.5">
                        <FileText className="w-4 h-4" />
                        <span>{selectedCategory ? `${selectedCategory}` : t.recentDocs}</span>
                      </div>
                      {selectedCategory && (
                        <button 
                          onClick={() => setSelectedCategory(null)}
                          className="text-xs text-[#3B82F6] font-semibold hover:underline cursor-pointer"
                        >
                          {lang === "fr" ? "Afficher Tout" : "عرض الكل"}
                        </button>
                      )}
                    </h3>

                    {isAppLoading ? (
                      /* Spinner */
                      <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#3B82F6] mx-auto"></div>
                      </div>
                    ) : displayedDocuments.length === 0 ? (
                      <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center text-slate-500 text-sm">
                        {t.noDocsYet}
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {displayedDocuments.map((doc) => (
                          <div
                            key={doc.id}
                            onClick={() => selectDocument(doc)}
                            className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-slate-350 hover:shadow-2xs transition-all cursor-pointer flex justify-between items-start gap-4 relative group"
                          >
                            <div className="space-y-1.5 max-w-[80%]">
                              <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-slate-400">
                                <span className="bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-medium truncate">
                                  {doc.category}
                                </span>
                                <span>•</span>
                                <span>{doc.size}</span>
                              </div>
                              <h4 className="text-sm font-bold text-[#0F172A] group-hover:text-[#3B82F6] transition-colors line-clamp-1">
                                {doc.title}
                              </h4>
                              <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                                {doc.summary}
                              </p>
                            </div>

                            {/* Badge priority & Delete action */}
                            <div className="flex flex-col items-end justify-between h-full min-h-[75px] shrink-0">
                              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                                doc.importance === "Urgent" 
                                  ? "bg-red-50 text-red-700 border border-red-100" 
                                  : doc.importance === "Basse"
                                  ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                                  : "bg-slate-100 text-slate-600"
                              }`}>
                                {doc.importance === "Urgent" && lang === "ar" ? "عاجل" : doc.importance === "Basse" && lang === "ar" ? "منخفضة" : doc.importance === "Normal" && lang === "ar" ? "عادي" : doc.importance}
                              </span>

                              <button 
                                onClick={(e) => handleDeleteDoc(doc.id, e)}
                                className="text-slate-300 hover:text-red-500 p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
                                title="Supprimer ce document"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                </div>
              )}

            </motion.div>
          )}

          {/* VIEW 2: SPLIT-SCREEN WORKSPACE (Selected Document Detail) */}
          {activeDocument && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              
              {/* Back strip & Doc Meta header */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white border border-slate-200 p-4 rounded-xl">
                
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => setActiveDocument(null)}
                    className="p-2 border border-slate-200 hover:bg-slate-50 rounded-lg text-slate-600 transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-semibold text-slate-500">{activeDocument.category}</span>
                      <span>•</span>
                      <span className="text-slate-400">{activeDocument.size}</span>
                      <span>•</span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        activeDocument.importance === "Urgent" 
                          ? "bg-red-50 text-red-700 border border-red-150" 
                          : "bg-slate-100 text-slate-600"
                      }`}>
                        {activeDocument.importance}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#0F172A] mt-0.5">{activeDocument.title}</h3>
                  </div>
                </div>

                <div className="text-xs text-slate-400 sm:text-right">
                  <p>{t.date} {new Date(activeDocument.createdAt).toLocaleDateString()}</p>
                  <p className="mt-0.5">{lang === "fr" ? "ID de la chaîne :" : "سلسلة الفرز :"} <code className="bg-slate-100 px-1 rounded text-[10px] text-slate-600">{activeDocument.id}</code></p>
                </div>
              </div>

              {/* SPLIT READING WORKSPACE */}
              <div className="grid grid-cols-1 lg:grid-cols-10 gap-6 items-start">
                
                {/* LEFT 60% : ORIGINAL DOCUMENT WRAPPER */}
                <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl flex flex-col min-h-[500px]">
                  
                  {/* Header tab indicator */}
                  <div className="border-b border-slate-200 px-6 py-4 flex justify-between items-center bg-slate-50 rounded-t-2xl">
                    <span className="text-xs font-bold tracking-wide text-slate-500 uppercase flex items-center gap-2">
                      <FileText className="w-4 h-4 text-slate-400" />
                      <span>{t.originalDoc}</span>
                    </span>
                    <span className="text-[10px] bg-slate-200 px-2 py-0.5 rounded-md font-medium text-slate-600">
                      {activeDocument.language === "ar" ? "اللغة العربية" : activeDocument.language === "fr" ? "Français" : "Bilingue"}
                    </span>
                  </div>

                  {/* Context Text Box */}
                  <div className="p-6 md:p-8 flex-grow overflow-y-auto max-h-[600px] leading-relaxed">
                    {isLoadingDoc ? (
                      
                      /* Loading high efficiency network skeleton */
                      <div className="space-y-6 py-6 text-center">
                        <div className="max-w-xs mx-auto space-y-2">
                          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#3B82F6] mx-auto"></div>
                          <p className="text-xs font-semibold text-slate-500">{t.skeletonLoading}</p>
                          <div className="w-full bg-slate-100 rounded-full h-1.5 mt-2">
                            <div className="bg-[#3B82F6] h-1.5 rounded-full transition-all duration-150" style={{ width: `${loadingDocProgress}%` }}></div>
                          </div>
                          <span className="text-[9px] text-slate-400 tracking-wider">Mode adaptatif {lowBandwidthMode ? "4G" : "ADSL"}</span>
                        </div>

                        <div className="space-y-3 pt-6">
                          <div className="h-4 bg-slate-100 rounded w-3/4 mx-auto animate-pulse"></div>
                          <div className="h-4 bg-slate-100 rounded w-1/2 mx-auto animate-pulse"></div>
                          <div className="h-4 bg-slate-100 rounded w-5/6 mx-auto animate-pulse"></div>
                          <div className="h-4 bg-slate-100 rounded w-2/3 mx-auto animate-pulse"></div>
                        </div>
                      </div>
                    ) : (
                      
                      /* Render file text styled elegantly like a document paper */
                      <div 
                        className={`whitespace-pre-line text-sm text-slate-800 tracking-wide font-normal max-w-none ${
                          activeDocument.language === "ar" ? "text-right font-sans leading-loose text-base" : "text-left"
                        }`}
                        dir={activeDocument.language === "ar" ? "rtl" : "ltr"}
                      >
                        {activeDocument.content}
                      </div>
                    )}
                  </div>
                </div>

                {/* RIGHT 40% : JOELINK AI COMPREHENSION PANEL */}
                <div className="lg:col-span-4 space-y-6">
                  
                  {/* Outer Frame styled in Deep Night Blue or Slate */}
                  <div className="bg-[#0F172A] text-white rounded-2xl border border-transparent p-6 space-y-6 shadow-sm relative overflow-hidden">
                    
                    {/* Subtle aesthetic backdrop blur/glow indicator */}
                    <div className="absolute right-0 top-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

                    {/* JoeLink Title block */}
                    <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4.5 h-4.5 text-[#3B82F6] animate-pulse" />
                        <h4 className="text-sm font-bold tracking-wider uppercase text-blue-400">JoeLink AI Copilot</h4>
                      </div>
                      <span className="text-[10px] bg-slate-800 text-blue-200 border border-slate-700 px-2 py-0.5 rounded-full font-medium">
                        Real-time AI
                      </span>
                    </div>

                    {/* Automatic Tags Category */}
                    <div className="space-y-2">
                      <p className="text-xs font-bold tracking-wide uppercase text-slate-400 flex items-center gap-1.5">
                        <Tag className="w-3.5 h-3.5 text-[#3B82F6]" />
                        <span>{t.tagTitle}</span>
                      </p>
                      
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {activeDocument.tags.map((tag) => (
                          <span 
                            key={tag}
                            className="bg-slate-800/80 hover:bg-slate-800 text-slate-200 text-xs px-2.5 py-1 rounded-lg border border-slate-700/50 transition-colors"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Executive Summary paragraph */}
                    <div className="space-y-2">
                      <p className="text-xs font-bold tracking-wide uppercase text-slate-400 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#3B82F6]" />
                        <span>{t.summaryTitle}</span>
                      </p>
                      <p className="text-xs leading-relaxed text-slate-300">
                        {activeDocument.summary}
                      </p>
                    </div>

                    {/* Key takeaways bullet points */}
                    <div className="space-y-2 border-t border-slate-800 pt-4">
                      <p className="text-xs font-bold tracking-wide uppercase text-slate-400">
                        {lang === "fr" ? "Clauses et Directives Majeures" : "أبرز بنود وتوجيهات الاتفاقية"}
                      </p>
                      
                      <ul className="space-y-2">
                        {activeDocument.bulletPoints.map((bullet, idx) => (
                          <li key={idx} className="text-xs text-slate-300 flex items-start gap-2 leading-relaxed">
                            <span className="text-[#10B981] font-bold shrink-0 mt-0.5">•</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>

                  {/* Financial Data Visualizer (Conditional on document content matching financial criteria) */}
                  {isFinancialDocument(activeDocument) && (
                    <FinancialDataVisualizer key={activeDocument.id} document={activeDocument} lang={lang} />
                  )}

                  {/* ACTIVE QUESTION BOX (Interactive chat for the specific document) */}
                  <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
                    
                    <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                      <MessageSquare className="w-4.5 h-4.5 text-[#3B82F6]" />
                      <h4 className="text-sm font-bold text-[#0F172A]">{t.qaTitle}</h4>
                    </div>

                    {/* Chat log */}
                    <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1 text-xs leading-relaxed">
                      {qaChat.length === 0 ? (
                        <p className="text-slate-500 italic text-center py-2">
                          {lang === "fr" 
                            ? "Posez une question ci-dessous ou cliquez sur une suggestion pour inspecter ce document." 
                            : "اطرح سؤالاً في الأسفل أو انقر على أحد الخيارات لبدء استشراف المستند."}
                        </p>
                      ) : (
                        <div className="space-y-3">
                          {qaChat.map((chat, idx) => (
                            <div key={idx} className="space-y-1.5">
                              {/* Query layout */}
                              <div className="bg-slate-100 text-[#0F172A] px-3 py-2 rounded-xl rounded-tr-none text-right max-w-[90%] ml-auto">
                                <p className="font-semibold">{chat.query}</p>
                              </div>
                              {/* Answer layout */}
                              {chat.answer ? (
                                <div className="bg-blue-50 border border-blue-100 text-[#0F172A] px-3 py-2.5 rounded-xl rounded-tl-none leading-relaxed text-left max-w-[90%] mr-auto">
                                  <p>{chat.answer}</p>
                                </div>
                              ) : (
                                <div className="bg-slate-50 border border-slate-200 px-3 py-2.5 rounded-xl text-left max-w-[90%] mr-auto animate-pulse">
                                  <p className="text-slate-400 italic flex items-center gap-2">
                                    <Sparkles className="w-3 h-3 text-[#3B82F6] animate-spin" />
                                    <span>{t.qaAnswering}</span>
                                  </p>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* suggestions bullet chips */}
                    <div className="space-y-1.5">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t.suggestLabel}</p>
                      <div className="flex flex-col gap-1">
                        {getSuggestionsForDoc(activeDocument.id).map((suggest, index) => (
                          <button
                            key={index}
                            type="button"
                            onClick={() => {
                              setQaQuery(suggest);
                              handleAskAI(undefined, suggest);
                            }}
                            className="bg-slate-50 hover:bg-slate-100 text-slate-700 text-[10px] text-left px-2.5 py-1.5 rounded-lg border border-slate-200 transition-all cursor-pointer block truncate"
                            title={suggest}
                          >
                            ? {suggest}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Q&A action form */}
                    <form onSubmit={handleAskAI} className="flex gap-2">
                      <input
                        type="text"
                        value={qaQuery}
                        onChange={(e) => setQaQuery(e.target.value)}
                        placeholder={t.qaPlaceholder}
                        className="flex-grow bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 placeholder-slate-400 text-[#0f172a]"
                        disabled={isAnswering}
                      />
                      <button
                        type="submit"
                        disabled={isAnswering || !qaQuery.trim()}
                        className="bg-[#0F172A] hover:bg-slate-800 text-white font-bold p-2.5 rounded-xl transition-all cursor-pointer disabled:opacity-50"
                      >
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </form>

                  </div>

                </div>

              </div>

            </motion.div>
          )}

        </AnimatePresence>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-white mt-16 py-8 px-6 text-slate-500 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© 2026 JoeLink AI Sarl الجزائر العاصمة. Tous droits réservés.</p>
          <div className="flex gap-4 text-slate-400">
            <a href="#" className="hover:text-slate-600">Algeria Telecom Host Compliant</a>
            <span>•</span>
            <a href="#" className="hover:text-slate-600">Code de Commerce National</a>
          </div>
        </div>
      </footer>

      {/* MODAL / BOTTOM SHEET : ADD / INDEX DOCUMENT FORM */}
      {showAddModal && (
        <div className="fixed inset-0 bg-[#0F172A]/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
          
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 max-w-xl w-full space-y-6 shadow-xl text-left"
          >
            
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#3B82F6]" />
                <h4 className="text-lg font-bold text-[#0F172A]">{t.addDocTitle}</h4>
              </div>
              <button 
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-700 font-bold px-2 text-sm"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddDocument} className="space-y-4">
              
              {/* Doc Title */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600">{t.docTitleInput}</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Ex: Contrat Assurance / تقرير مبيعات ربع سنوي"
                  className="w-full bg-slate-50 border border-slate-250 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 text-[#0f172a]"
                />
              </div>

              {/* Language Selection */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600">{t.docLangInput}</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setNewLanguage("fr")}
                    className={`p-2.5 rounded-xl border text-xs font-semibold transition-all ${
                      newLanguage === "fr"
                        ? "bg-[#0F172A] text-white border-transparent"
                        : "bg-slate-50 border-slate-200 text-slate-650 hover:bg-slate-100"
                    }`}
                  >
                    {t.frenchDoc}
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewLanguage("ar")}
                    className={`p-2.5 rounded-xl border text-xs font-semibold transition-all ${
                      newLanguage === "ar"
                        ? "bg-[#0F172A] text-white border-transparent"
                        : "bg-slate-50 border-slate-200 text-slate-650 hover:bg-slate-100"
                    }`}
                  >
                    {t.arabicDoc}
                  </button>
                </div>
              </div>

              {/* Doc Content (pasted plain clauses) */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600">{t.docContentInput}</label>
                <textarea
                  required
                  rows={8}
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="Copiez-collez les clauses, textes officiels, rapports ou données financières ici..."
                  className="w-full bg-slate-50 border border-slate-250 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 text-[#0f172a] leading-relaxed"
                />
              </div>

              {/* Drag drop or mock select file notification label */}
              <div className="bg-slate-50 border border-dashed border-slate-300 rounded-xl p-3 text-center text-xs text-slate-500">
                <span>Glissez-déposez n'importe quel fichier ou saisissez manuellement ci-dessus (Auto-parse).</span>
              </div>

              {/* Actions buttons */}
              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 font-semibold text-xs rounded-xl cursor-pointer"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  disabled={isUploading}
                  className="px-5 py-2 bg-[#3B82F6] hover:bg-blue-600 text-white font-semibold text-xs rounded-xl flex items-center gap-1.5 transition-all shadow-xs cursor-pointer"
                >
                  {isUploading && <span className="animate-spin rounded-full h-3.5 w-3.5 border-b-2 border-white"></span>}
                  <span>{isUploading ? t.uploading : t.addBtn}</span>
                </button>
              </div>

            </form>

          </motion.div>

        </div>
      )}

    </div>
  );
}
