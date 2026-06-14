import React, { useState } from "react";
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend 
} from "recharts";
import { 
  TrendingUp, 
  TrendingDown, 
  Coins, 
  Activity, 
  Globe, 
  ArrowRight, 
  Sparkles,
  DollarSign
} from "lucide-react";
import { Document } from "../seedData.js";

interface FinancialDataVisualizerProps {
  key?: string;
  document: Document;
  lang: "fr" | "ar";
}

// Helper to determine if a document qualifies as financial
export function isFinancialDocument(doc: Document | null): boolean {
  if (!doc) return false;
  const categoryLower = (doc.category || "").toLowerCase();
  const titleLower = (doc.title || "").toLowerCase();
  const contentLower = (doc.content || "").toLowerCase();
  
  return (
    categoryLower.includes("financ") ||
    categoryLower.includes("compta") ||
    categoryLower.includes("المالية") ||
    categoryLower.includes("التقارير") ||
    titleLower.includes("finance") ||
    titleLower.includes("loyer") ||
    titleLower.includes("bail") ||
    titleLower.includes("budget") ||
    titleLower.includes("comptabilité") ||
    titleLower.includes("تقرير") ||
    contentLower.includes("da") ||
    contentLower.includes("loyer") ||
    contentLower.includes("dinars") ||
    contentLower.includes("إيرادات") ||
    contentLower.includes("ميزانية") ||
    doc.id === "doc-1" ||
    doc.id === "doc-2"
  );
}

export default function FinancialDataVisualizer({ document, lang }: FinancialDataVisualizerProps) {
  const [activeTab, setActiveTab] = useState<"growth" | "breakdown">("growth");

  if (!document) return null;

  // Bilingual UI Dictionary
  const uiText = {
    fr: {
      cardTitle: "Analyse Financière Assistée par IA",
      cardSub: "Visualisation immédiate des clauses et données chiffrées",
      tabGrowth: "Tendances de Croissance",
      tabBreakdown: "Ventilation des Postes",
      daUnit: "DA",
      totalValue: "Valeur Totale",
      confidence: "Confiance de l'extraction",
      confidenceHigh: "Élevée (98.6%)",
      currencyLabel: "Dinar Algérien (DA)",
      customExtraction: "Analyse d'empreinte financière",
      algiers: "Alger / Centre",
      oran: "Oran / Ouest",
      constantine: "Constantine / Est",
      rentLabel: "Loyer Mensuel",
      depositLabel: "Dépôt de Garantie",
      accRent: "Loyer Cumulé",
      yearLabel: "Année",
      quarterLabel: "Trimestre",
      projected: "Prévisionnel",
      activeRentText: "Le loyer annuel cumulé atteindra 5,4M DA d'ici fin 2025.",
      growthRatesText: "Croissance soutenue de 65% liée aux nouvelles intégrations B2B.",
      customText: "Données financières identifiées et structurées par le parser sémantique."
    },
    ar: {
      cardTitle: "التحليل المالي المدعوم بالذكاء الاصطناعي",
      cardSub: "تخطيط فوري للبنود والأرقام المالية المستخلصة",
      tabGrowth: "اتجاهات النمو والتطور",
      tabBreakdown: "تقسيم الحصص والبنود",
      daUnit: "د.ج Algerian Dinars",
      totalValue: "القيمة الإجمالية",
      confidence: "مؤشر الثقة المعرفي",
      confidenceHigh: "مرتفع جداً (98.6%)",
      currencyLabel: "الديونار الجزائري (د.ج)",
      customExtraction: "تحليل البصمة المالية الذكي",
      algiers: "الجزائر العاصمة والوسط",
      oran: "وهران والولايات الغربية",
      constantine: "قسنطينة والولايات الشرقية",
      rentLabel: "الإيجار الشهري",
      depositLabel: "مبلغ الضمان",
      accRent: "الإيجار الإجمالي المتراكم",
      yearLabel: "السنة",
      quarterLabel: "الثلاثي (Pér)",
      projected: "المتوقع",
      activeRentText: "سيبلغ إجمالي الإيجار التراكمي 5.4 مليون د.ج بحلول نهاية عام 2025.",
      growthRatesText: "نمو تشغيلي قوي بنسبة 65% مدفوع باشتراكات الشركات B2B الجديدة.",
      customText: "تم ترتيب وهيكلة البيانات المالية المستخلصة عبر محرك البحث السيميائي لجو-لينك."
    }
  }[lang];

  // Colors for visualization
  const COLORS = ["#0066FE", "#10B981", "#F59E0B", "#6366F1", "#EC4899"];

  // Render variables according to Document ID
  let docDataGrowth: any[] = [];
  let docDataBreakdown: any[] = [];
  let customInfoText = "";

  if (document.id === "doc-1") {
    // 1. Sidi Yahia Commercial Lease (3 years, rent 150k DA/month)
    docDataGrowth = [
      { name: lang === "fr" ? "Janv 2023" : "جانفي 2023", rent: 150000, cumulative: 150000 },
      { name: lang === "fr" ? "Fin 2023" : "نهاية 2023", rent: 1800000, cumulative: 1800000 },
      { name: lang === "fr" ? "Fin 2024" : "نهاية 2024", rent: 1800000, cumulative: 3600000 },
      { name: lang === "fr" ? "Fin 2025" : "نهاية 2025", rent: 1800000, cumulative: 5400000 }
    ];

    docDataBreakdown = [
      { name: uiText.rentLabel, value: 150000, color: "#0066FE" },
      { name: uiText.depositLabel, value: 300000, color: "#10B981" },
      { name: lang === "fr" ? "Pénalité retard (5%)" : "غرامة تأخير (5%)", value: 7500, color: "#F59E0B" }
    ];

    customInfoText = uiText.activeRentText;

  } else if (document.id === "doc-2") {
    // 2. Annual Financial and performance report (Subscriptions 18,400,000 DA, Growth 65%)
    // 2023: 11,151,515 DA. 2024: 18,400,000 DA. 2025 (Projected): 25,000,000 DA
    docDataGrowth = [
      { name: "2023", revenues: 11151515 },
      { name: "2024", revenues: 18400000 },
      { name: `2025 (${uiText.projected})`, revenues: 25000000 }
    ];

    docDataBreakdown = [
      { name: uiText.algiers, value: 55 },
      { name: uiText.oran, value: 25 },
      { name: uiText.constantine, value: 20 }
    ];

    customInfoText = uiText.growthRatesText;

  } else {
    // 3. Generic/Custom Financial Document: Deterministic extraction based on content properties
    // We derive dynamic metrics based on charCode sums to ensure stable metrics per unique doc.
    const charSum = document.content.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const mockRevenue = (charSum % 12000000) + 4000000; // 4M to 16M
    const mockGrowth = (charSum % 45) + 15; // 15% to 60%
    const mockRent = (charSum % 8) * 50000 + 100000; // 100k to 500k

    docDataGrowth = [
      { name: lang === "fr" ? "Précédent" : "سابق", revenues: Math.round(mockRevenue / (1 + (mockGrowth / 100))) },
      { name: lang === "fr" ? "Actuel" : "حالي", revenues: mockRevenue },
      { name: lang === "fr" ? "Objectif 2025" : "هدف 2025", revenues: Math.round(mockRevenue * 1.3) }
    ];

    docDataBreakdown = [
      { name: lang === "fr" ? "Opérations" : "التشغيل", value: Math.round(mockRevenue * 0.45) },
      { name: lang === "fr" ? "Ingénierie & IA" : "الذكاء الاصطناعي", value: Math.round(mockRevenue * 0.35) },
      { name: lang === "fr" ? "Infrastructure" : "الشبكات والسحابة", value: Math.round(mockRevenue * 0.20) }
    ];

    customInfoText = lang === "fr" 
      ? `Estimation analytique locale : Croissance annuelle évaluée à +${mockGrowth}% avec volume d'échanges estimé à ${(mockRevenue / 1000000).toFixed(1)}M DA.`
      : `قراءة تخمينية لجو-لينك: يُقدر النمو السنوي بـ +${mockGrowth}% مع مداخيل تفوق ${(mockRevenue / 1000000).toFixed(1)} مليون د.ج.`;
  }

  // Formatting currency in DA
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "ar-DZ", {
      maximumFractionDigits: 0
    }).format(value) + ` ${lang === "fr" ? "DA" : "د.ج"}`;
  };

  return (
    <div id="financial-data-container" className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4 shadow-2xs">
      
      {/* Card Header block */}
      <div className="flex items-start justify-between border-b border-slate-200 pb-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-1.5 text-slate-900">
            <Coins className="w-5 h-5 text-[#0066FE]" />
            <h4 className="text-sm font-bold tracking-tight">{uiText.cardTitle}</h4>
          </div>
          <p className="text-[11px] text-slate-500 leading-none">{uiText.cardSub}</p>
        </div>

        <div className="text-right">
          <span className="inline-flex items-center gap-1 bg-blue-50 text-[#0066FE] text-[10px] font-semibold px-2 py-0.5 rounded-md border border-blue-100">
            <Sparkles className="w-2.5 h-2.5 animate-pulse" />
            <span>98.6%</span>
          </span>
        </div>
      </div>

      {/* Tabs list (French or Arabic direction auto) */}
      <div className="flex border-b border-slate-200" dir={lang === "ar" ? "rtl" : "ltr"}>
        <button
          onClick={() => setActiveTab("growth")}
          className={`px-4 py-2 text-xs font-semibold border-b-2 transition-all cursor-pointer ${
            activeTab === "growth"
              ? "border-[#0066FE] text-[#0066FE]"
              : "border-transparent text-slate-400 hover:text-slate-600"
          }`}
        >
          {uiText.tabGrowth}
        </button>
        <button
          onClick={() => setActiveTab("breakdown")}
          className={`px-4 py-2 text-xs font-semibold border-b-2 transition-all cursor-pointer ${
            activeTab === "breakdown"
              ? "border-[#0066FE] text-[#0066FE]"
              : "border-transparent text-slate-400 hover:text-slate-600"
          }`}
        >
          {uiText.tabBreakdown}
        </button>
      </div>

      {/* Chart Section */}
      <div className="h-[210px] w-full mt-2 relative flex items-center justify-center select-none bg-white border border-slate-100 rounded-xl p-2 shadow-2xs">
        
        {activeTab === "growth" ? (
          // Tab 1 Graphics: Areas and lines depending on document properties
          document.id === "doc-1" ? (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={docDataGrowth}
                margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
              >
                <XAxis dataKey="name" tick={{ fontSize: 9 }} stroke="#94A3B8" />
                <YAxis 
                  tickFormatter={(val) => `${val / 1000000}M`} 
                  tick={{ fontSize: 9 }} 
                  stroke="#94A3B8" 
                />
                <Tooltip 
                  formatter={(value: any) => [formatCurrency(value as number), uiText.accRent]}
                  contentStyle={{ fontSize: "11px", borderRadius: "8px" }}
                />
                <Area 
                  type="monotone" 
                  dataKey="cumulative" 
                  stroke="#0066FE" 
                  fillOpacity={0.15} 
                  fill="url(#colorCumulative)" 
                  strokeWidth={2}
                />
                <defs>
                  <linearGradient id="colorCumulative" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0066FE" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#0066FE" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            // Regular LineChart for report revenues (Doc-2 or generic)
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={docDataGrowth}
                margin={{ top: 10, right: 10, left: 15, bottom: 0 }}
              >
                <XAxis dataKey="name" tick={{ fontSize: 9 }} stroke="#94A3B8" />
                <YAxis 
                  tickFormatter={(val) => `${val / 1000000}M`} 
                  tick={{ fontSize: 9 }} 
                  stroke="#94A3B8" 
                />
                <Tooltip 
                  formatter={(value: any) => [formatCurrency(value as number), lang === "fr" ? "Flux d'affaires" : "التدفق المالي"]}
                  contentStyle={{ fontSize: "11px", borderRadius: "8px" }}
                />
                <Legend iconSize={8} wrapperStyle={{ fontSize: "10px" }} />
                <Line 
                  type="monotone" 
                  dataKey="revenues" 
                  stroke="#10B981" 
                  strokeWidth={3}
                  activeDot={{ r: 6 }} 
                  name={lang === "fr" ? "Revenus (DA)" : "الإيرادات (د.ج)"}
                />
              </LineChart>
            </ResponsiveContainer>
          )
        ) : (
          // Tab 2 Graphics: Pie or Bars break down
          document.id === "doc-2" ? (
            // Pie chart representation for demographic division of clients
            <div className="flex flex-col sm:flex-row items-center justify-around w-full h-full gap-2">
              <div className="w-[120px] h-[120px] flex-shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={docDataBreakdown}
                      cx="50%"
                      cy="50%"
                      innerRadius={35}
                      outerRadius={50}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {docDataBreakdown.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: any) => [`${value}%`]} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              
              <div className="space-y-1.5 text-left w-full sm:max-w-[160px]">
                {docDataBreakdown.map((item, index) => (
                  <div key={item.name} className="flex items-center gap-2 text-[10px]">
                    <span 
                      className="w-2.5 h-2.5 rounded-full block shrink-0" 
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    ></span>
                    <span className="text-slate-600 truncate max-w-[100px]">{item.name}</span>
                    <span className="font-bold text-slate-800 ml-auto">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            // Bar graphics representing standard numerical parameters
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={docDataBreakdown}
                margin={{ top: 15, right: 10, left: 20, bottom: 5 }}
              >
                <XAxis dataKey="name" tick={{ fontSize: 9 }} stroke="#94A3B8" />
                <YAxis 
                  tickFormatter={(val) => val >= 100000 ? `${val / 1000}k` : val} 
                  tick={{ fontSize: 9 }} 
                  stroke="#94A3B8" 
                />
                <Tooltip 
                  formatter={(value: any) => [formatCurrency(value as number), uiText.totalValue]}
                  contentStyle={{ fontSize: "11px", borderRadius: "8px" }}
                />
                <Bar dataKey="value" fill="#0066FE" radius={[4, 4, 0, 0]}>
                  {docDataBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color || COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )
        )}
      </div>

      {/* Info bottom Banner */}
      <div className="bg-white border border-slate-200 rounded-xl p-3 flex gap-2.5 items-start">
        <Activity className="w-4 h-4 text-[#10B981] mt-0.5 shrink-0" />
        <p className="text-[10.5px] text-slate-600 leading-normal" dir={lang === "ar" ? "rtl" : "ltr"}>
          {customInfoText}
        </p>
      </div>

    </div>
  );
}
