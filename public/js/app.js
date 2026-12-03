/**
 * Poshan Tracker Minimal Dashboard — Frontend Application Controller
 * Preserves all existing state management, WHO standards, Web Speech API, Chart.js, and REST APIs.
 * Styled exclusively with Tailwind CSS utility classes matching Poshan Tracker minimal layout.
 */

// =========================================================================
// 1. TRANSLATION DICTIONARY (EN / HI) — Text-only, no emojis
// =========================================================================
const I18N = {
  en: {
    gov_banner: "Ministry of Women & Child Development • POSHAN Abhiyaan",
    center_label: "Center #104 • Nagpur Rural",
    worker_label: "Worker: Sunita Devi",
    app_title: "Anganwadi Poshan Portal",
    app_subtitle: "WHO Weight-for-Age Monitoring & Nutrition Statistics",
    btn_reset: "Reset Data",
    btn_add_child: "Add Child",
    nav_staff: "Staff Dashboard",
    nav_kitchen: "Smart Meal Planner",
    nav_parent: "Parent Guidance Hub",
    nav_supervisor: "District Report",
    kpi_registered: "REGISTERED",
    kpi_age_range: "Ages 12–60 months",
    kpi_normal: "NORMAL",
    kpi_normal_sub: "Optimal growth",
    kpi_mam: "MAM (MODERATE)",
    kpi_mam_sub: "Extra energy snack",
    kpi_sam: "SAM (SEVERE)",
    kpi_sam_sub: "PHC referral required",
    filter_all_status: "All Growth Categories",
    filter_green: "Normal",
    filter_yellow: "Moderate (MAM)",
    filter_red: "Severe (SAM)",
    filter_all_gender: "All Genders",
    filter_boy: "Boys",
    filter_girl: "Girls",
    btn_refresh: "Refresh Data",
    table_title: "CHILD ANTHROPOMETRIC REGISTRY & WHO GROWTH ASSESSMENT",
    col_child: "CHILD / GUARDIAN",
    col_age: "AGE / GENDER",
    col_metrics: "WEIGHT / HEIGHT / BMI",
    col_who: "WHO CUTOFFS (-3SD / -2SD / MED)",
    col_zscore: "Z-SCORE",
    col_status: "STATUS",
    col_action: "PRESCRIPTION",
    col_manage: "ACTIONS",
    kitchen_n: "TOTAL HEADCOUNT (N)",
    kitchen_y: "MAM CHILDREN (Y)",
    kitchen_r: "SAM CHILDREN (R)",
    kitchen_extra: "EXTRA ELIGIBLE (Y+R)",
    kitchen_sticky_title: "TOTAL KITCHEN QUANTITY",
    btn_print_kitchen: "Print Kitchen Sheet",
    recipe_book_title: "DAILY POSHAN MENU SCHEDULE",
    ingredient_cards_title: "DAILY KITCHEN RATION INDENT TABLE",
    live_calc_badge: "LIVE CALCULATION",
    mother_alert_title: "MOTHER NUTRITION ALERT",
    parent_hub_title: "HOME CARE AUDIO GUIDANCE",
    btn_voice_first: "Play Voice Guidance (Full Script)",
    audio_play: "Play",
    audio_pause: "Pause",
    audio_stop: "Stop",
    script_label: "AUDIO TRANSCRIPT",
    sup_badge: "CDPO SUPERVISORY REPORT",
    sup_title: "Subhash Nagar Center #104 — Monthly Nutrition Review",
    btn_export_csv: "Export CSV",
    sup_kpi_total: "TOTAL ASSESSED",
    sup_kpi_green: "NORMAL",
    sup_kpi_yellow: "MAM (MODERATE)",
    sup_kpi_red: "SAM (SEVERE)",
    sam_alert_title: "SEVERE ACUTE MALNUTRITION (SAM) — IMMEDIATE FOLLOW-UP",
    mam_roster_title: "MODERATE ACUTE MALNUTRITION (MAM) — SURVEILLANCE ROSTER"
  },
  hi: {
    gov_banner: "महिला एवं बाल विकास मंत्रालय • पोषण अभियान",
    center_label: "केंद्र #104 • नागपुर ग्रामीण",
    worker_label: "कार्यकर्ता: सुनीता देवी",
    app_title: "आंगनवाड़ी पोषण पोर्टल",
    app_subtitle: "WHO बाल विकास निगरानी एवं पोषण सांख्यिकी",
    btn_reset: "डेटा रीसेट",
    btn_add_child: "बच्चा जोड़ें",
    nav_staff: "स्टाफ डैशबोर्ड",
    nav_kitchen: "स्मार्ट भोजन योजना",
    nav_parent: "माता मार्गदर्शन",
    nav_supervisor: "जिला रिपोर्ट",
    kpi_registered: "पंजीकृत",
    kpi_age_range: "आयु 12–60 माह",
    kpi_normal: "सामान्य",
    kpi_normal_sub: "संतुलित विकास",
    kpi_mam: "MAM (मध्यम)",
    kpi_mam_sub: "अतिरिक्त ऊर्जा नाश्ता",
    kpi_sam: "SAM (गंभीर)",
    kpi_sam_sub: "PHC रेफरल अनिवार्य",
    filter_all_status: "सभी श्रेणियां",
    filter_green: "सामान्य",
    filter_yellow: "मध्यम (MAM)",
    filter_red: "गंभीर (SAM)",
    filter_all_gender: "सभी",
    filter_boy: "लड़के",
    filter_girl: "लड़कियां",
    btn_refresh: "डेटा ताज़ा करें",
    table_title: "बाल विकास एवं WHO पोषण मूल्यांकन तालिका",
    col_child: "बच्चा / अभिभावक",
    col_age: "आयु / लिंग",
    col_metrics: "वजन / ऊंचाई / BMI",
    col_who: "WHO मानक (-3SD / -2SD / MED)",
    col_zscore: "Z-स्कोर",
    col_status: "स्थिति",
    col_action: "पोषण निर्देश",
    col_manage: "कार्रवाई",
    kitchen_n: "कुल बच्चे (N)",
    kitchen_y: "MAM बच्चे (Y)",
    kitchen_r: "SAM बच्चे (R)",
    kitchen_extra: "अतिरिक्त लाभार्थी (Y+R)",
    kitchen_sticky_title: "कुल रसोई राशन मात्रा",
    btn_print_kitchen: "रसोई शीट प्रिंट",
    recipe_book_title: "दैनिक पोषण मेनू अनुसूची",
    ingredient_cards_title: "दैनिक रसोई राशन तालिका",
    live_calc_badge: "लाइव गणना",
    mother_alert_title: "माता पोषण चेतावनी",
    parent_hub_title: "घरेलू देखभाल ऑडियो मार्गदर्शन",
    btn_voice_first: "वॉइस गाइड सुनें (पूर्ण विधि)",
    audio_play: "सुनें",
    audio_pause: "रोकें",
    audio_stop: "बंद करें",
    script_label: "ऑडियो प्रतिलेख",
    sup_badge: "CDPO पर्यवेक्षी रिपोर्ट",
    sup_title: "सुभाष नगर केंद्र #104 — मासिक पोषण समीक्षा",
    btn_export_csv: "CSV निर्यात करें",
    sup_kpi_total: "कुल जांचे गए",
    sup_kpi_green: "सामान्य",
    sup_kpi_yellow: "MAM (मध्यम)",
    sup_kpi_red: "SAM (गंभीर)",
    sam_alert_title: "गंभीर तीव्र कुपोषण (SAM) — तत्काल कार्रवाई",
    mam_roster_title: "मध्यम तीव्र कुपोषण (MAM) — निगरानी सूची"
  }
};

// =========================================================================
// 2. PARENT RECIPES DATA (Text-only, minimal structured steps)
// =========================================================================
const PARENT_RECIPES = {
  laddu: {
    id: 'laddu',
    tagEn: 'RECOMMENDED',
    tagHi: 'अनुशंसित',
    costEn: '~Rs. 4 / laddu',
    costHi: '~Rs. 4 / लड्डू',
    titleEn: 'Ragi & Groundnut Laddu',
    titleHi: 'रागी और मूंगफली लड्डू',
    descEn: 'Rich in iron, calcium, and healthy fats for child weight gain.',
    descHi: 'स्वस्थ वजन बढ़ाने के लिए आयरन, कैल्शियम और ऊर्जा से भरपूर।',
    ingredientsEn: ['2 tbsp Ragi flour', '1 tbsp crushed peanuts', '1 tbsp jaggery', '1 tsp ghee/oil'],
    ingredientsHi: ['2 चम्मच रागी आटा', '1 चम्मच भुनी मूंगफली', '1 चम्मच गुड़', '1 छोटा चम्मच घी'],
    scriptEn: "Namaste! To help your child gain healthy weight, roast two spoons of Ragi flour on low heat until aromatic. Mix in one spoon of crushed peanuts and melted jaggery. Roll into small balls while warm. Give one laddu every evening after play.",
    scriptHi: "नमस्ते! अपने बच्चे का स्वस्थ वजन बढ़ाने के लिए दो चम्मच रागी के आटे को धीमी आंच पर खुशबू आने तक भूनें। इसमें एक चम्मच पिसी भुनी मूंगफली और पिघला हुआ गुड़ मिलाएं। हल्का गर्म रहते हुए छोटे लड्डू बनाएं। रोज शाम खेलने के बाद एक लड्डू खिलाएं।",
    steps: [
      { titleEn: 'Roast Ragi Flour', titleHi: 'रागी आटा भूनें', textEn: 'Dry roast 2 tbsp Ragi flour on low flame for 3 minutes until warm and aromatic.', textHi: '2 बड़े चम्मच रागी के आटे को धीमी आंच पर 3 मिनट तक भूनें।' },
      { titleEn: 'Prepare Peanut-Jaggery Base', titleHi: 'मूंगफली-गुड़ मिलाएं', textEn: 'Mix 1 tbsp coarsely crushed roasted groundnuts and 1 tbsp grated jaggery with 1 tsp ghee.', textHi: '1 चम्मच भुनी कुटी मूंगफली, 1 चम्मच गुड़ और 1 छोटा चम्मच घी मिलाएं।' },
      { titleEn: 'Combine While Warm', titleHi: 'गर्म मिश्रण मिलाएं', textEn: 'Blend roasted Ragi into the warm jaggery-peanut mix until smooth.', textHi: 'भुना रागी आटा गर्म गुड़-मूंगफली के मिश्रण में मिलाकर एकसार करें।' },
      { titleEn: 'Roll and Serve Daily', titleHi: 'लड्डू बनाएं और खिलाएं', textEn: 'Roll into soft bite-sized laddus. Serve 1 laddu every afternoon.', textHi: 'छोटे और नरम लड्डू बनाएं। बच्चे को रोज दोपहर एक लड्डू दें।' }
    ]
  },
  jowar: {
    id: 'jowar',
    tagEn: 'DIGESTIBLE',
    tagHi: 'सुपाच्य',
    costEn: '~Rs. 5 / serving',
    costHi: '~Rs. 5 / कटोरी',
    titleEn: 'Jowar Vegetable Porridge',
    titleHi: 'ज्वार सब्जी दलिया',
    descEn: 'Light on tiny stomachs, rich in dietary fiber and B-vitamins.',
    descHi: 'पाचन के लिए उत्तम, फाइबर और विटामिन से भरपूर दलिया।',
    ingredientsEn: ['3 tbsp crushed Jowar', 'Chopped carrots & gourd', 'Pinch turmeric & cumin', '1 tsp ghee'],
    ingredientsHi: ['3 चम्मच कुटा ज्वार', 'कटी गाजर व लौकी', 'चुटकी हल्दी व जीरा', '1 छोटा चम्मच घी'],
    scriptEn: "Namaste! For nutritious Jowar Vegetable Porridge, heat one small spoon of ghee and add a pinch of cumin. Add chopped carrots and crushed jowar. Add water and boil gently until soft and creamy. Serve warm.",
    scriptHi: "नमस्ते! ज्वार सब्जी दलिया बनाने के लिए एक छोटे चम्मच घी में जीरा डालें। बारीक कटी गाजर, लौकी और कुटा ज्वार डालें। पानी डालकर नरम होने तक पकाएं और गुनगुना खिलाएं।",
    steps: [
      { titleEn: 'Warm Ghee and Cumin', titleHi: 'घी और जीरा गर्म करें', textEn: 'Heat 1 tsp ghee in a pan and add a pinch of cumin seeds and turmeric.', textHi: '1 छोटा चम्मच घी गर्म करके जीरा और हल्दी डालें।' },
      { titleEn: 'Saute Soft Vegetables', titleHi: 'सब्जियां भूनें', textEn: 'Add finely chopped carrots and bottle gourd; stir for 2 minutes.', textHi: 'बारीक कटी गाजर और लौकी डालकर 2 मिनट भूनें।' },
      { titleEn: 'Simmer Crushed Jowar', titleHi: 'ज्वार पकाएं', textEn: 'Add 3 tbsp washed crushed Jowar and 1 cup water. Simmer until soft.', textHi: '3 चम्मच कुटा ज्वार और 1 कप पानी डालकर नरम होने तक पकाएं।' },
      { titleEn: 'Mash and Serve Warm', titleHi: 'मसलकर परोसें', textEn: 'Mash gently with a spoon for toddlers and feed warm.', textHi: 'चम्मच से हल्का मसलकर बच्चे को गुनगुना खिलाएं।' }
    ]
  },
  cheela: {
    id: 'cheela',
    tagEn: 'HIGH IRON',
    tagHi: 'आयरन युक्त',
    costEn: '~Rs. 6 / cheela',
    costHi: '~Rs. 6 / चीला',
    titleEn: 'Moong-Palak Cheela',
    titleHi: 'मूंग-पालक चीला',
    descEn: 'Soft protein pancake rich in plant protein, iron, and folic acid.',
    descHi: 'प्रोटीन, आयरन और फोलिक एसिड से भरपूर नरम चीला।',
    ingredientsEn: ['3 tbsp soaked Moong dal', 'Finely chopped Palak', 'Pinch of salt', '1 tsp cooking oil'],
    ingredientsHi: ['3 चम्मच भीगी मूंग दाल', 'बारीक कटा पालक', 'चुटकी भर नमक', '1 छोटा चम्मच तेल'],
    scriptEn: "Namaste! To prepare Moong Palak Cheela, mix soaked moong dal paste with finely chopped fresh spinach leaves. Pour onto a warm tawa with very little oil and cook both sides until golden.",
    scriptHi: "नमस्ते! मूंग पालक चीला बनाने के लिए भीगी मूंग दाल के पेस्ट में बारीक कटा पालक मिलाएं। गर्म तवे पर हल्का तेल लगाकर दोनों तरफ सुनहरा सेकें।",
    steps: [
      { titleEn: 'Grind Moong Dal', titleHi: 'मूंग दाल पीसें', textEn: 'Grind 3 tbsp soaked yellow Moong dal with little water into a smooth batter.', textHi: '3 चम्मच भीगी मूंग दाल को थोड़े पानी के साथ पीस लें।' },
      { titleEn: 'Mix Fresh Spinach', titleHi: 'पालक मिलाएं', textEn: 'Fold finely chopped washed Palak leaves and salt into the batter.', textHi: 'बारीक कटा पालक व नमक घोल में मिलाएं।' },
      { titleEn: 'Cook on Warm Tawa', titleHi: 'तवे पर सेकें', textEn: 'Spread small pancakes on a warm tawa with drops of oil until golden.', textHi: 'हल्का तेल लगाकर तवे पर छोटे चीले दोनों ओर से सेकें।' },
      { titleEn: 'Cut Into Soft Strips', titleHi: 'छोटे टुकड़ों में खिलाएं', textEn: 'Cut into soft strips for easy toddler feeding.', textHi: 'छोटे-छोटे नरम टुकड़े करके बच्चे को खिलाएं।' }
    ]
  }
};

// =========================================================================
// 3. APPLICATION STATE (All existing keys preserved)
// =========================================================================
const state = {
  children: [],
  filteredChildren: [],
  mealPlan: null,
  supervisorData: null,
  activeTab: 'staff-view',
  searchQuery: '',
  statusFilter: 'all',
  genderFilter: 'all',
  editingChildId: null,
  speechSynth: window.speechSynthesis || null,
  currentUtterance: null,
  isSpeaking: false,
  isPaused: false,
  lang: localStorage.getItem('poshan_lang') === 'hi' ? 'hi' : 'en',
  menuMode: 'millet',
  kitchenAdjustments: {},
  activeRecipeKey: 'laddu',
  activeRecipeStep: 0
};

const WHO_CLIENT_STANDARDS = {
  Boy: {
    12: { sdMinus3: 7.7, sdMinus2: 8.6, median: 9.6 },
    24: { sdMinus3: 9.7, sdMinus2: 10.8, median: 12.2 },
    36: { sdMinus3: 11.3, sdMinus2: 12.7, median: 14.3 },
    48: { sdMinus3: 12.7, sdMinus2: 14.3, median: 16.3 },
    60: { sdMinus3: 14.1, sdMinus2: 16.0, median: 18.3 }
  },
  Girl: {
    12: { sdMinus3: 7.0, sdMinus2: 7.9, median: 8.9 },
    24: { sdMinus3: 9.0, sdMinus2: 10.2, median: 11.5 },
    36: { sdMinus3: 10.8, sdMinus2: 12.3, median: 13.9 },
    48: { sdMinus3: 12.3, sdMinus2: 14.0, median: 16.1 },
    60: { sdMinus3: 13.7, sdMinus2: 15.8, median: 18.2 }
  }
};

let doughnutChartInstance = null;
let riskPieChartInstance = null;

// =========================================================================
// 4. INITIALIZATION & NAVIGATION
// =========================================================================
document.addEventListener('DOMContentLoaded', () => {
  initDateBanner();
  applyLanguageUI();
  setupNavigationTabs();
  setupEventListeners();
  renderParentStepCard();
  fetchAllData(true);
});

function initDateBanner() {
  const dateEl = document.getElementById('print-date');
  if (dateEl) {
    dateEl.textContent = new Date().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }
}

function setupNavigationTabs() {
  document.querySelectorAll('.nav-tab-btn').forEach(tab => {
    tab.addEventListener('click', () => {
      switchTab(tab.getAttribute('data-tab'));
    });
  });
}

function switchTab(tabId) {
  state.activeTab = tabId;

  document.querySelectorAll('.nav-tab-btn').forEach(btn => {
    const isActive = btn.getAttribute('data-tab') === tabId;
    btn.setAttribute('aria-selected', isActive ? 'true' : 'false');

    if (isActive) {
      btn.classList.add('border-[#1D4ED8]', 'text-[#111827]', 'font-semibold');
      btn.classList.remove('border-transparent', 'text-[#6B7280]', 'font-medium');
    } else {
      btn.classList.remove('border-[#1D4ED8]', 'text-[#111827]', 'font-semibold');
      btn.classList.add('border-transparent', 'text-[#6B7280]', 'font-medium');
    }
  });

  document.querySelectorAll('.tab-view').forEach(view => {
    const isCurrent = view.id === tabId;
    view.classList.toggle('hidden', !isCurrent);
    view.classList.toggle('block', isCurrent);
  });

  if (tabId === 'supervisor-view') {
    setTimeout(renderSupervisorCharts, 60);
  }
}

function setupEventListeners() {
  switchTab(state.activeTab);

  document.getElementById('registry-search')?.addEventListener('input', (e) => {
    state.searchQuery = e.target.value.toLowerCase().trim();
    filterAndRenderChildren();
  });

  document.getElementById('registry-filter-status')?.addEventListener('change', (e) => {
    state.statusFilter = e.target.value;
    filterAndRenderChildren();
  });

  document.getElementById('registry-filter-gender')?.addEventListener('change', (e) => {
    state.genderFilter = e.target.value;
    filterAndRenderChildren();
  });

  document.getElementById('btn-refresh-data')?.addEventListener('click', () => fetchAllData(true));
  document.getElementById('btn-reset-demo')?.addEventListener('click', resetDemoData);

  document.getElementById('btn-open-add-modal')?.addEventListener('click', openAddModal);
  document.getElementById('modal-close-btn')?.addEventListener('click', closeModal);
  document.getElementById('modal-cancel-btn')?.addEventListener('click', closeModal);
  document.getElementById('child-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'child-modal') closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  document.getElementById('child-form')?.addEventListener('submit', handleFormSubmit);
  ['form-age', 'form-gender', 'form-weight', 'form-height'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', updateLivePrediction);
  });

  document.getElementById('btn-print-kitchen')?.addEventListener('click', () => window.print());
  document.getElementById('btn-menu-mode-toggle')?.addEventListener('click', toggleMenuMode);
  document.getElementById('btn-reset-kitchen-adj')?.addEventListener('click', resetKitchenAdjustments);
  document.getElementById('btn-export-csv')?.addEventListener('click', exportReportCSV);

  document.getElementById('btn-voice-first-nav')?.addEventListener('click', triggerVoiceFirstGuide);
  document.getElementById('btn-audio-play')?.addEventListener('click', playPrimaryRecipeAudio);
  document.getElementById('btn-audio-pause')?.addEventListener('click', pausePrimaryRecipeAudio);
  document.getElementById('btn-audio-stop')?.addEventListener('click', stopAllAudio);
}

// =========================================================================
// 5. PERSISTENT LANGUAGE TOGGLE (EN / HI)
// =========================================================================
window.setLanguage = function(lang) {
  state.lang = lang === 'hi' ? 'hi' : 'en';
  localStorage.setItem('poshan_lang', state.lang);
  stopAllAudio();
  applyLanguageUI();
  filterAndRenderChildren();
  renderKitchenSheet();
  renderParentStepCard();
  renderSupervisorReport();
};

function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
}

function applyLanguageUI() {
  document.documentElement.lang = state.lang;

  const btnEn = document.getElementById('btn-lang-en');
  const btnHi = document.getElementById('btn-lang-hi');
  if (btnEn && btnHi) {
    const isHi = state.lang === 'hi';
    btnEn.setAttribute('aria-pressed', (!isHi).toString());
    btnHi.setAttribute('aria-pressed', isHi.toString());

    btnEn.className = `min-h-[36px] px-3 rounded text-xs font-semibold border-0 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] ${
      !isHi ? 'bg-[#1D4ED8] text-white' : 'bg-transparent text-[#6B7280] hover:text-[#111827]'
    }`;
    btnHi.className = `min-h-[36px] px-3 rounded text-xs font-semibold border-0 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] ${
      isHi ? 'bg-[#1D4ED8] text-white' : 'bg-transparent text-[#6B7280] hover:text-[#111827]'
    }`;
  }

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (I18N[state.lang] && I18N[state.lang][key]) {
      el.textContent = I18N[state.lang][key];
    }
  });

  const searchInput = document.getElementById('registry-search');
  if (searchInput) {
    searchInput.placeholder = state.lang === 'hi'
      ? 'नाम, आईडी या माता का नाम खोजें...'
      : 'Search name, ID, or mother...';
  }
}

// =========================================================================
// 6. LOADING SKELETONS & DATA FETCHING
// =========================================================================
function toggleLoadingSkeletons(isLoading) {
  const kpiSkel = document.getElementById('staff-kpi-skeleton');
  const kpiGrid = document.getElementById('staff-kpi-grid');
  const tblSkel = document.getElementById('staff-table-skeleton');
  const tblWrap = document.getElementById('staff-table-wrapper');

  if (kpiSkel && kpiGrid) {
    kpiSkel.classList.toggle('hidden', !isLoading);
    kpiGrid.classList.toggle('hidden', isLoading);
  }
  if (tblSkel && tblWrap) {
    tblSkel.classList.toggle('hidden', !isLoading);
    tblWrap.classList.toggle('hidden', isLoading);
  }
}

async function fetchAllData(showLoading = false) {
  if (showLoading) toggleLoadingSkeletons(true);

  try {
    await Promise.all([
      fetchChildren(),
      fetchMealPlan(),
      fetchSupervisorReport()
    ]);
  } catch (error) {
    console.error('Error fetching data:', error);
    showToast('Failed to connect to Poshan server.', 'error');
  } finally {
    toggleLoadingSkeletons(false);
  }
}

async function fetchChildren() {
  const res = await fetch('/api/children');
  const data = await res.json();
  if (data.success) {
    state.children = data.children;
    filterAndRenderChildren();
    updateDashboardKPIs();
  }
}

async function fetchMealPlan() {
  const res = await fetch('/api/meal-plan');
  const data = await res.json();
  if (data.success) {
    state.mealPlan = data.mealPlan;
    renderKitchenSheet();
  }
}

async function fetchSupervisorReport() {
  const res = await fetch('/api/supervisor-report');
  const data = await res.json();
  if (data.success) {
    state.supervisorData = data;
    renderSupervisorReport();
  }
}

async function resetDemoData() {
  const msg = state.lang === 'hi'
    ? 'क्या आप केंद्र #104 के मूल 4 डेमो बच्चों का डेटा पुनर्स्थापित करना चाहते हैं?'
    : 'Reset data back to Center #104 original 4 demo children?';
  if (!confirm(msg)) return;

  try {
    const res = await fetch('/api/reset-demo', { method: 'POST' });
    const data = await res.json();
    if (data.success) {
      state.kitchenAdjustments = {};
      showToast(state.lang === 'hi' ? 'डेमो डेटा बहाल हो गया' : 'Demo data restored', 'success');
      await fetchAllData(true);
    }
  } catch (err) {
    showToast('Failed to reset demo data.', 'error');
  }
}

// =========================================================================
// 7. MODULE A: BORDERLESS STRIPED TABLE & METRIC CARDS
// =========================================================================
function filterAndRenderChildren() {
  let list = [...state.children];

  if (state.searchQuery) {
    list = list.filter(c =>
      c.name.toLowerCase().includes(state.searchQuery) ||
      c.id.toLowerCase().includes(state.searchQuery) ||
      (c.motherName && c.motherName.toLowerCase().includes(state.searchQuery))
    );
  }

  if (state.statusFilter !== 'all') {
    list = list.filter(c => c.whoAssessment.statusClass === state.statusFilter);
  }

  if (state.genderFilter !== 'all') {
    list = list.filter(c => c.gender === state.genderFilter);
  }

  state.filteredChildren = list;

  const countLabel = document.getElementById('cards-showing-count');
  if (countLabel) {
    countLabel.textContent = state.lang === 'hi'
      ? `${list.length} रिकॉर्ड`
      : `${list.length} record${list.length === 1 ? '' : 's'}`;
  }

  renderRegistryTable();
}

function updateDashboardKPIs() {
  const total = state.children.length;
  const green = state.children.filter(c => c.whoAssessment.statusClass === 'green').length;
  const yellow = state.children.filter(c => c.whoAssessment.statusClass === 'yellow').length;
  const red = state.children.filter(c => c.whoAssessment.statusClass === 'red').length;

  const greenPct = total > 0 ? Math.round((green / total) * 100) : 0;
  const yellowPct = total > 0 ? Math.round((yellow / total) * 100) : 0;
  const redPct = total > 0 ? Math.round((red / total) * 100) : 0;

  document.getElementById('tab-count-children').textContent = total;
  document.getElementById('dash-total-count').textContent = total;
  document.getElementById('dash-green-count').textContent = green;
  document.getElementById('dash-green-pct').textContent = `${greenPct}%`;
  document.getElementById('dash-yellow-count').textContent = yellow;
  document.getElementById('dash-yellow-pct').textContent = `${yellowPct}%`;
  document.getElementById('dash-red-count').textContent = red;
  document.getElementById('dash-red-pct').textContent = `${redPct}%`;

  const redTabBadge = document.getElementById('tab-badge-red');
  if (redTabBadge) {
    redTabBadge.textContent = state.lang === 'hi'
      ? `${red} SAM`
      : `${red} SAM`;
    redTabBadge.className = red > 0
      ? 'px-2 py-0.5 rounded bg-[#FEE2E2] text-[#991B1B] text-[11px] font-semibold uppercase tracking-[0.5px] tabular-nums'
      : 'px-2 py-0.5 rounded bg-[#DCFCE7] text-[#166534] text-[11px] font-semibold uppercase tracking-[0.5px] tabular-nums';
  }
}

function getStatusPillHtml(statusClass) {
  if (statusClass === 'red') {
    return `<span class="inline-block px-2.5 py-1 rounded text-[11px] font-semibold uppercase tracking-[0.5px] bg-[#FEE2E2] text-[#991B1B]">SAM (SEVERE)</span>`;
  }
  if (statusClass === 'yellow') {
    return `<span class="inline-block px-2.5 py-1 rounded text-[11px] font-semibold uppercase tracking-[0.5px] bg-[#FEF9C3] text-[#854D0E]">MAM (MODERATE)</span>`;
  }
  return `<span class="inline-block px-2.5 py-1 rounded text-[11px] font-semibold uppercase tracking-[0.5px] bg-[#DCFCE7] text-[#166534]">NORMAL</span>`;
}

function renderRegistryTable() {
  const tbody = document.getElementById('registry-table-body');
  if (!tbody) return;

  if (state.filteredChildren.length === 0) {
    tbody.innerHTML = `
      <tr class="bg-white">
        <td colspan="9" class="py-10 px-4 text-center text-sm text-[#6B7280] border-0">
          ${state.lang === 'hi' ? 'कोई रिकॉर्ड नहीं मिला।' : 'No matching child records found.'}
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = state.filteredChildren.map(child => {
    const a = child.whoAssessment;
    const th = a.thresholds || { sdMinus3: '—', sdMinus2: '—', median: '—' };
    const bmiVal = a.bmi ? a.bmi : '—';
    const genderLabel = state.lang === 'hi' ? (child.gender === 'Girl' ? 'लड़की' : 'लड़का') : child.gender;

    return `
      <tr class="odd:bg-[#FAFAFA] even:bg-white border-0">
        <td class="py-3.5 px-4 font-semibold text-[#111827] whitespace-nowrap border-0">${escapeHtml(child.id)}</td>
        <td class="py-3.5 px-4 border-0">
          <div class="font-semibold text-[#111827]">${escapeHtml(child.name)}</div>
          <div class="text-xs text-[#6B7280]">${escapeHtml(child.motherName || 'Parent')} &bull; ${escapeHtml(child.contact || '—')}</div>
        </td>
        <td class="py-3.5 px-4 whitespace-nowrap border-0">
          <span class="font-semibold text-[#111827]">${child.age}m</span>
          <span class="text-xs text-[#6B7280]"> / ${genderLabel}</span>
        </td>
        <td class="py-3.5 px-4 whitespace-nowrap border-0">
          <span class="font-bold text-[#111827]">${child.weight.toFixed(1)} kg</span>
          <span class="text-xs text-[#6B7280] block">${child.height.toFixed(1)} cm &bull; BMI ${bmiVal}</span>
        </td>
        <td class="py-3.5 px-4 whitespace-nowrap text-xs text-[#6B7280] border-0">
          ${th.sdMinus3} / ${th.sdMinus2} / ${th.median} kg
        </td>
        <td class="py-3.5 px-4 whitespace-nowrap font-bold text-[#111827] border-0">${a.zScore} SD</td>
        <td class="py-3.5 px-4 whitespace-nowrap border-0">${getStatusPillHtml(a.statusClass)}</td>
        <td class="py-3.5 px-4 text-xs text-[#374151] max-w-[220px] border-0">${escapeHtml(a.action)}</td>
        <td class="py-3.5 px-4 text-right whitespace-nowrap border-0">
          <div class="inline-flex items-center gap-2">
            <button type="button" onclick="openEditModal('${child.id}')"
              class="min-h-[44px] px-3 rounded bg-[#F3F4F6] hover:bg-[#E5E7EB] text-[#111827] text-xs font-semibold border-0">
              ${state.lang === 'hi' ? 'संपादित' : 'Edit'}
            </button>
            <button type="button" onclick="deleteChild('${child.id}')"
              class="min-h-[44px] px-3 rounded bg-[#FEE2E2] hover:bg-[#FECACA] text-[#991B1B] text-xs font-semibold border-0">
              ${state.lang === 'hi' ? 'हटाएं' : 'Delete'}
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

// =========================================================================
// 8. MODULE B: SMART MEAL PLANNER (MINIMAL RATION TABLE)
// =========================================================================
function toggleMenuMode() {
  state.menuMode = state.menuMode === 'millet' ? 'standard' : 'millet';
  const toggleBtn = document.getElementById('btn-menu-mode-toggle');
  if (toggleBtn) {
    toggleBtn.setAttribute('aria-checked', state.menuMode === 'millet' ? 'true' : 'false');
  }
  renderKitchenSheet();
}

window.adjustIngredient = function(id, delta) {
  const current = state.kitchenAdjustments[id] || 0;
  const item = state.mealPlan?.ingredients.find(i => i.id === id);
  const base = item ? item.totalQuantity : 0;
  state.kitchenAdjustments[id] = Math.max(-base, current + delta);
  renderKitchenSheet();
};

function resetKitchenAdjustments() {
  state.kitchenAdjustments = {};
  renderKitchenSheet();
  showToast('Kitchen quantities synced to live registry.', 'success');
}

function renderKitchenSheet() {
  if (!state.mealPlan) return;
  const plan = state.mealPlan;
  const isMillet = state.menuMode === 'millet';
  const isHi = state.lang === 'hi';

  const modeLabel = document.getElementById('kitchen-mode-label');
  if (modeLabel) {
    modeLabel.textContent = isMillet
      ? (isHi ? 'मोड: श्री अन्न (मिलेट)' : 'Mode: Millet Focus (Shree Anna)')
      : (isHi ? 'मोड: सामान्य ICDS मेनू' : 'Mode: Standard ICDS Menu');
  }

  document.getElementById('kitchen-count-n').textContent = plan.totalChildren;
  document.getElementById('kitchen-count-y').textContent = plan.yellowCount;
  document.getElementById('kitchen-count-r').textContent = plan.redCount;
  document.getElementById('kitchen-count-extra').textContent = plan.extraEligibleCount;

  // Flat 3-Column Daily Menu Cards
  const recipeGrid = document.getElementById('digital-recipe-book-grid');
  if (recipeGrid) {
    const recipes = isMillet ? [
      { slot: 'MORNING (8:30 AM)', title: isHi ? 'रागी माल्ट' : 'Ragi Malt', desc: 'Sprouted Finger Millet beverage with sesame, milk, and jaggery.' },
      { slot: 'LUNCH (12:30 PM)', title: isHi ? 'ज्वार-मूंग दाल खिचड़ी' : 'Jowar-Moong Dal Khichdi', desc: 'Crushed Sorghum & Yellow Lentils with Palak & Drumstick leaves.' },
      { slot: 'EXTRA (3:30 PM)', title: isHi ? 'मूंगफली-गुड़ चिक्की' : 'Groundnut-Jaggery Chikki', desc: 'Targeted energy supplement for Yellow (MAM) & Red (SAM) children.' }
    ] : [
      { slot: 'MORNING (8:30 AM)', title: isHi ? 'फोर्टिफाइड गेहूं दलिया' : 'Fortified Wheat Daliya', desc: 'Standard ICDS fortified wheat porridge served warm.' },
      { slot: 'LUNCH (12:30 PM)', title: isHi ? 'चावल-दाल खिचड़ी' : 'Fortified Rice-Dal Khichdi', desc: 'Fortified Rice & Yellow Moong Dal cooked with local leafy greens.' },
      { slot: 'EXTRA (3:30 PM)', title: isHi ? 'पूरक THR पोषण' : 'Supplementary THR Mix', desc: 'Targeted Groundnut-Jaggery allocation for MAM & SAM recovery.' }
    ];

    recipeGrid.innerHTML = recipes.map(r => `
      <div class="bg-[#FAFAFA] border border-[#E5E7EB] rounded p-4 space-y-1.5">
        <span class="text-[11px] font-semibold uppercase tracking-[0.5px] text-[#6B7280]">${r.slot}</span>
        <div class="text-sm font-bold text-[#111827]">${r.title}</div>
        <p class="text-xs text-[#6B7280] leading-relaxed">${r.desc}</p>
      </div>
    `).join('');
  }

  let dryTotalGrams = 0;
  let oilTotalMl = 0;
  let hasCustomAdjustments = false;

  const tbody = document.getElementById('kitchen-table-body');
  if (tbody) {
    tbody.innerHTML = plan.ingredients.map(item => {
      const delta = state.kitchenAdjustments[item.id] || 0;
      if (delta !== 0) hasCustomAdjustments = true;

      const effectiveTotal = Math.max(0, item.totalQuantity + delta);
      const stepSize = item.unit === 'ml' ? 5 : 10;

      if (item.unit === 'ml') oilTotalMl += effectiveTotal;
      else dryTotalGrams += effectiveTotal;

      let displayName = item.name;
      if (!isMillet) {
        if (item.id === 'ragi') displayName = 'Fortified Wheat / Daliya Flour';
        if (item.id === 'jowar') displayName = 'Fortified Rice (Standard ICDS)';
      }

      return `
        <tr class="odd:bg-[#FAFAFA] even:bg-white border-0">
          <td class="py-3.5 px-4 border-0">
            <div class="font-semibold text-[#111827]">${escapeHtml(displayName)}</div>
            <div class="text-xs text-[#6B7280]">${escapeHtml(item.mealContext)}</div>
          </td>
          <td class="py-3.5 px-4 text-xs text-[#6B7280] border-0">${escapeHtml(item.standardFormula)}</td>
          <td class="py-3.5 px-4 text-xs text-[#6B7280] border-0">${escapeHtml(item.extraFormula)}</td>
          <td class="py-3.5 px-4 font-semibold text-[#111827] border-0">${escapeHtml(item.displayStandard)}</td>
          <td class="py-3.5 px-4 font-semibold text-[#111827] border-0">${escapeHtml(item.displayExtra)}</td>
          <td class="py-3.5 px-4 font-bold text-[#111827] border-0">
            ${effectiveTotal}${item.unit}
            ${delta !== 0 ? `<span class="text-xs font-medium text-[#6B7280] ml-1">(${delta > 0 ? '+' : ''}${delta}${item.unit})</span>` : ''}
          </td>
          <td class="py-3.5 px-4 border-0 print:hidden">
            <div class="inline-flex items-center gap-1.5">
              <button type="button" onclick="adjustIngredient('${item.id}', -${stepSize})"
                class="min-h-[44px] min-w-[44px] rounded bg-[#E5E7EB] hover:bg-[#D1D5DB] text-[#111827] font-bold border-0">−</button>
              <button type="button" onclick="adjustIngredient('${item.id}', ${stepSize})"
                class="min-h-[44px] min-w-[44px] rounded bg-[#E5E7EB] hover:bg-[#D1D5DB] text-[#111827] font-bold border-0">+</button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  const dryEl = document.getElementById('kitchen-total-dry');
  const oilEl = document.getElementById('kitchen-total-oil');
  const resetAdjBtn = document.getElementById('btn-reset-kitchen-adj');

  if (dryEl) {
    dryEl.textContent = dryTotalGrams >= 1000
      ? `${(dryTotalGrams / 1000).toFixed(2)} kg (${dryTotalGrams}g)`
      : `${dryTotalGrams}g`;
  }
  if (oilEl) oilEl.textContent = `+ ${oilTotalMl}ml Oil/Ghee`;
  if (resetAdjBtn) resetAdjBtn.classList.toggle('hidden', !hasCustomAdjustments);
}

// =========================================================================
// 9. MODULE C: PARENT GUIDANCE HUB (MINIMAL MOBILE & VOICE)
// =========================================================================
window.selectParentRecipe = function(recipeKey) {
  if (!PARENT_RECIPES[recipeKey]) return;
  state.activeRecipeKey = recipeKey;
  state.activeRecipeStep = 0;

  document.querySelectorAll('.parent-recipe-tab').forEach(btn => {
    const active = btn.getAttribute('data-recipe') === recipeKey;
    if (active) {
      btn.classList.add('border-[#1D4ED8]', 'text-[#111827]', 'font-semibold');
      btn.classList.remove('border-transparent', 'text-[#6B7280]', 'font-medium');
    } else {
      btn.classList.remove('border-[#1D4ED8]', 'text-[#111827]', 'font-semibold');
      btn.classList.add('border-transparent', 'text-[#6B7280]', 'font-medium');
    }
  });

  renderParentStepCard();
};

window.changeParentStep = function(delta) {
  const recipe = PARENT_RECIPES[state.activeRecipeKey];
  state.activeRecipeStep = Math.min(Math.max(0, state.activeRecipeStep + delta), recipe.steps.length - 1);
  renderParentStepCard();
};

window.goToParentStep = function(index) {
  state.activeRecipeStep = index;
  renderParentStepCard();
};

window.speakCurrentStep = function() {
  const recipe = PARENT_RECIPES[state.activeRecipeKey];
  const step = recipe.steps[state.activeRecipeStep];
  const isHi = state.lang === 'hi';
  const text = isHi
    ? `कदम ${state.activeRecipeStep + 1}: ${step.titleHi}. ${step.textHi}`
    : `Step ${state.activeRecipeStep + 1}: ${step.titleEn}. ${step.textEn}`;
  speakText(text);
};

function renderParentStepCard() {
  const container = document.getElementById('parent-step-card');
  const scriptEl = document.getElementById('audio-script-text');
  if (!container) return;

  const recipe = PARENT_RECIPES[state.activeRecipeKey];
  const isHi = state.lang === 'hi';
  const stepIdx = state.activeRecipeStep;
  const totalSteps = recipe.steps.length;
  const currentStep = recipe.steps[stepIdx];
  const progressPct = Math.round(((stepIdx + 1) / totalSteps) * 100);

  if (scriptEl) scriptEl.textContent = isHi ? recipe.scriptHi : recipe.scriptEn;
  const ingredients = isHi ? recipe.ingredientsHi : recipe.ingredientsEn;

  container.innerHTML = `
    <div class="flex items-center justify-between gap-2">
      <span class="px-2.5 py-1 rounded text-[11px] font-semibold uppercase tracking-[0.5px] bg-[#DCFCE7] text-[#166534]">
        ${isHi ? recipe.tagHi : recipe.tagEn}
      </span>
      <span class="text-xs font-semibold text-[#6B7280] tabular-nums">${isHi ? recipe.costHi : recipe.costEn}</span>
    </div>

    <div>
      <h3 class="text-lg font-bold text-[#111827]">${isHi ? recipe.titleHi : recipe.titleEn}</h3>
      <p class="text-sm text-[#6B7280] mt-1">${isHi ? recipe.descHi : recipe.descEn}</p>
    </div>

    <div class="grid grid-cols-2 gap-2">
      ${ingredients.map(ing => `
        <div class="bg-[#FAFAFA] px-3 py-2 rounded text-xs font-medium text-[#111827]">${escapeHtml(ing)}</div>
      `).join('')}
    </div>

    <div class="pt-3 border-t border-[#E5E7EB] space-y-2">
      <div class="flex items-center justify-between text-[12px] font-semibold uppercase tracking-[0.5px] text-[#6B7280] tabular-nums">
        <span>${isHi ? `चरण ${stepIdx + 1} / ${totalSteps}` : `STEP ${stepIdx + 1} OF ${totalSteps}`}</span>
        <span>${progressPct}%</span>
      </div>
      <div class="w-full h-2 rounded bg-[#E5E7EB] overflow-hidden">
        <div class="h-full bg-[#1D4ED8]" style="width: ${progressPct}%"></div>
      </div>
    </div>

    <div class="bg-[#FAFAFA] border border-[#E5E7EB] rounded p-4 space-y-3">
      <h4 class="text-base font-bold text-[#111827]">${isHi ? currentStep.titleHi : currentStep.titleEn}</h4>
      <p class="text-sm text-[#374151] leading-relaxed">${isHi ? currentStep.textHi : currentStep.textEn}</p>
      <button type="button" onclick="speakCurrentStep()"
        class="w-full min-h-[44px] rounded bg-[#E5E7EB] hover:bg-[#D1D5DB] text-[#111827] text-sm font-semibold border-0">
        ${isHi ? 'यह चरण सुनें' : 'Listen to This Step'}
      </button>
    </div>

    <div class="grid grid-cols-2 gap-3">
      <button type="button" onclick="changeParentStep(-1)" ${stepIdx === 0 ? 'disabled' : ''}
        class="min-h-[44px] rounded bg-[#E5E7EB] hover:bg-[#D1D5DB] disabled:opacity-40 text-[#111827] text-sm font-semibold border-0">
        ${isHi ? 'पिछला' : 'Previous'}
      </button>
      <button type="button" onclick="changeParentStep(1)" ${stepIdx === totalSteps - 1 ? 'disabled' : ''}
        class="min-h-[44px] rounded bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-40 text-white text-sm font-semibold border-0">
        ${isHi ? 'अगला' : 'Next Step'}
      </button>
    </div>
  `;
}

function triggerVoiceFirstGuide() {
  const alertText = document.getElementById('mother-guidance-text')?.textContent.trim() || '';
  const recipe = PARENT_RECIPES[state.activeRecipeKey];
  const recipeText = state.lang === 'hi' ? recipe.scriptHi : recipe.scriptEn;
  const combined = state.lang === 'hi'
    ? `आंगनवाड़ी पोषण केंद्र में आपका स्वागत है। ${alertText} ${recipeText}`
    : `Welcome to Anganwadi Poshan Guidance. ${alertText} ${recipeText}`;
  speakText(combined);
}

function playPrimaryRecipeAudio() {
  if (state.isPaused && state.speechSynth) {
    state.speechSynth.resume();
    setAudioStatus(true, state.lang === 'hi' ? 'SPEAKING' : 'SPEAKING');
    return;
  }
  const scriptText = document.getElementById('audio-script-text')?.textContent.trim();
  if (scriptText) speakText(scriptText);
}

function speakText(text) {
  stopAllAudio();
  if (!state.speechSynth) {
    showToast('Browser does not support Web Speech API.', 'error');
    return;
  }

  const utterance = new SpeechSynthesisUtterance(text);
  state.currentUtterance = utterance;
  utterance.lang = state.lang === 'hi' ? 'hi-IN' : 'en-IN';
  utterance.rate = 0.92;
  utterance.pitch = 1.05;

  const voices = state.speechSynth.getVoices();
  const preferred = voices.find(v =>
    state.lang === 'hi'
      ? v.lang.includes('hi')
      : (v.lang.includes('en-IN') || v.lang.includes('hi') || v.name.includes('India'))
  );
  if (preferred) utterance.voice = preferred;

  utterance.onstart = () => {
    state.isSpeaking = true;
    state.isPaused = false;
    setAudioStatus(true, 'SPEAKING');
  };
  utterance.onend = () => {
    state.isSpeaking = false;
    state.isPaused = false;
    setAudioStatus(false, 'READY');
  };
  utterance.onerror = () => {
    state.isSpeaking = false;
    state.isPaused = false;
    setAudioStatus(false, 'READY');
  };

  state.speechSynth.speak(utterance);
}

function pausePrimaryRecipeAudio() {
  if (state.speechSynth && state.isSpeaking && !state.isPaused) {
    state.speechSynth.pause();
    state.isPaused = true;
    setAudioStatus(false, 'PAUSED');
  }
}

function stopAllAudio() {
  if (state.speechSynth) state.speechSynth.cancel();
  state.isSpeaking = false;
  state.isPaused = false;
  setAudioStatus(false, 'READY');
}

function setAudioStatus(isPlaying, text) {
  const pill = document.getElementById('audio-status-pill');
  const textEl = document.getElementById('audio-status-text');
  if (pill && textEl) {
    textEl.textContent = text;
    pill.className = isPlaying
      ? 'px-2.5 py-1 rounded bg-[#DCFCE7] text-[#166534] text-[11px] font-semibold uppercase tracking-[0.5px]'
      : 'px-2.5 py-1 rounded bg-[#F3F4F6] text-[#111827] text-[11px] font-semibold uppercase tracking-[0.5px]';
  }
}

// =========================================================================
// 10. MODULE D: SUPERVISOR REPORT (FLAT DONUT & PIE CHARTS + TABLES)
// =========================================================================
function renderSupervisorReport() {
  if (!state.supervisorData) return;
  const data = state.supervisorData;
  const isHi = state.lang === 'hi';

  document.getElementById('sup-kpi-total').textContent = data.kpis.totalChildren;
  document.getElementById('sup-kpi-green-count').textContent = data.kpis.greenCount;
  document.getElementById('sup-kpi-green-pct').textContent = `${data.kpis.greenPercentage}%`;
  document.getElementById('sup-kpi-yellow-count').textContent = data.kpis.yellowCount;
  document.getElementById('sup-kpi-yellow-pct').textContent = `${data.kpis.yellowPercentage}%`;
  document.getElementById('sup-kpi-red-count').textContent = data.kpis.redCount;
  document.getElementById('sup-kpi-red-pct').textContent = `${data.kpis.redPercentage}%`;

  // SAM Borderless Striped Table
  const redTbody = document.getElementById('red-children-table-body');
  if (redTbody) {
    if (data.immediateFollowUps.length === 0) {
      redTbody.innerHTML = `
        <tr class="bg-white">
          <td colspan="7" class="py-8 px-4 text-center text-sm text-[#166534] border-0">
            ${isHi ? 'कोई गंभीर कुपोषित (SAM) बच्चा नहीं है।' : 'No children currently classified under Severe Acute Malnutrition (SAM).'}
          </td>
        </tr>
      `;
    } else {
      redTbody.innerHTML = data.immediateFollowUps.map(child => `
        <tr class="odd:bg-[#FAFAFA] even:bg-white border-0">
          <td class="py-3.5 px-4 font-semibold text-[#111827] whitespace-nowrap border-0">${escapeHtml(child.childId)}</td>
          <td class="py-3.5 px-4 font-bold text-[#111827] whitespace-nowrap border-0">${escapeHtml(child.name)}</td>
          <td class="py-3.5 px-4 whitespace-nowrap border-0">${child.age}m / ${child.weight.toFixed(1)} kg</td>
          <td class="py-3.5 px-4 font-bold text-[#DC2626] whitespace-nowrap border-0">${child.deficiencySd} SD</td>
          <td class="py-3.5 px-4 text-xs text-[#374151] border-0">${escapeHtml(child.motherName)} (${escapeHtml(child.contact)})</td>
          <td class="py-3.5 px-4 text-xs text-[#374151] border-0">${escapeHtml(child.mandatedActions[0])}</td>
          <td class="py-3.5 px-4 text-right whitespace-nowrap border-0">
            <div class="inline-flex items-center gap-2">
              <button type="button" onclick="showToast('PHC Referral dispatched for ${escapeHtml(child.name)}', 'success')"
                class="min-h-[44px] px-3 rounded bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold border-0">
                PHC Referral
              </button>
              <button type="button" onclick="showToast('Double THR dispatched for ${escapeHtml(child.name)}', 'success')"
                class="min-h-[44px] px-3 rounded bg-[#E5E7EB] hover:bg-[#D1D5DB] text-[#111827] text-xs font-semibold border-0">
                Double THR
              </button>
            </div>
          </td>
        </tr>
      `).join('');
    }
  }

  // MAM Borderless Striped Table
  const yellowTbody = document.getElementById('yellow-children-table-body');
  if (yellowTbody) {
    if (data.moderateFollowUps.length === 0) {
      yellowTbody.innerHTML = `
        <tr class="bg-white">
          <td colspan="6" class="py-8 px-4 text-center text-sm text-[#6B7280] border-0">
            ${isHi ? 'कोई मध्यम जोखिम (MAM) बच्चा नहीं है।' : 'No children under Moderate Acute Malnutrition.'}
          </td>
        </tr>
      `;
    } else {
      yellowTbody.innerHTML = data.moderateFollowUps.map(child => `
        <tr class="odd:bg-[#FAFAFA] even:bg-white border-0">
          <td class="py-3.5 px-4 font-semibold text-[#111827] whitespace-nowrap border-0">${escapeHtml(child.childId)}</td>
          <td class="py-3.5 px-4 font-bold text-[#111827] whitespace-nowrap border-0">${escapeHtml(child.name)}</td>
          <td class="py-3.5 px-4 whitespace-nowrap border-0">${child.age}m / ${child.gender}</td>
          <td class="py-3.5 px-4 font-bold text-[#111827] whitespace-nowrap border-0">${child.weight.toFixed(1)} kg</td>
          <td class="py-3.5 px-4 text-xs text-[#374151] border-0">${escapeHtml(child.motherName)} (${escapeHtml(child.contact)})</td>
          <td class="py-3.5 px-4 text-xs text-[#374151] border-0">${escapeHtml(child.action)}</td>
        </tr>
      `).join('');
    }
  }

  // Update dynamic Mother Alert in Parent Guidance Hub
  const motherBannerText = document.getElementById('mother-guidance-text');
  if (motherBannerText) {
    const vulnerable = [...data.immediateFollowUps, ...data.moderateFollowUps];
    if (vulnerable.length > 0) {
      const namesList = vulnerable.map(c => `${c.motherName} (${c.name} - ${c.childId})`).join(', ');
      motherBannerText.textContent = isHi
        ? `${namesList} के लिए विशेष पूरक पोषण सक्रिय है।`
        : `Supplementary nutrition protocol active for ${namesList}.`;
    } else {
      motherBannerText.textContent = isHi
        ? 'केंद्र के सभी बच्चे सामान्य श्रेणी में हैं।'
        : 'All enrolled children are currently within healthy growth standards.';
    }
  }

  renderSupervisorCharts();
}

function renderSupervisorCharts() {
  if (!state.supervisorData || typeof Chart === 'undefined') return;
  const kpis = state.supervisorData.kpis;

  const sharedOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'bottom',
        align: 'center',
        labels: {
          usePointStyle: true,
          boxWidth: 10,
          padding: 16,
          color: '#374151',
          font: { family: 'Inter, system-ui, sans-serif', size: 12, weight: '500' }
        }
      }
    }
  };

  // Chart 1: Simple Flat-Color Donut Chart
  const doughnutCtx = document.getElementById('distributionDoughnutChart');
  if (doughnutCtx) {
    if (doughnutChartInstance) doughnutChartInstance.destroy();
    doughnutChartInstance = new Chart(doughnutCtx, {
      type: 'doughnut',
      data: {
        labels: [
          `Normal (${kpis.greenCount})`,
          `MAM (${kpis.yellowCount})`,
          `SAM (${kpis.redCount})`
        ],
        datasets: [{
          data: [kpis.greenCount, kpis.yellowCount, kpis.redCount],
          backgroundColor: ['#16A34A', '#EAB308', '#DC2626'],
          borderWidth: 2,
          borderColor: '#FFFFFF'
        }]
      },
      options: {
        ...sharedOptions,
        cutout: '62%'
      }
    });
  }

  // Chart 2: Simple Flat-Color Pie Chart (Intervention Tier Breakdown)
  const pieCtx = document.getElementById('riskPieChart');
  if (pieCtx) {
    if (riskPieChartInstance) riskPieChartInstance.destroy();
    const boysCount = state.children.filter(c => c.gender === 'Boy').length;
    const girlsCount = state.children.filter(c => c.gender === 'Girl').length;

    riskPieChartInstance = new Chart(pieCtx, {
      type: 'pie',
      data: {
        labels: [
          `Standard Meal Only (${kpis.greenCount})`,
          `+1 Energy Snack (${kpis.yellowCount})`,
          `Double THR + PHC (${kpis.redCount})`
        ],
        datasets: [{
          data: [kpis.greenCount, kpis.yellowCount, kpis.redCount],
          backgroundColor: ['#2563EB', '#EAB308', '#DC2626'],
          borderWidth: 2,
          borderColor: '#FFFFFF'
        }]
      },
      options: sharedOptions
    });
  }
}

function exportReportCSV() {
  if (state.children.length === 0) {
    showToast('No children records to export.', 'error');
    return;
  }

  const headers = [
    "Child ID", "Child Name", "Age (Months)", "Gender", "Weight (kg)",
    "Height (cm)", "BMI", "WHO Growth Category", "WHO Z-Score",
    "Action Prescription", "Mother Name", "Contact", "Assessment Date", "Center Code"
  ];

  const rows = state.children.map(c => [
    `"${c.id}"`, `"${c.name}"`, c.age, `"${c.gender}"`, c.weight, c.height,
    c.whoAssessment.bmi || "—", `"${c.whoAssessment.category}"`, c.whoAssessment.zScore,
    `"${c.whoAssessment.action.replace(/"/g, '""')}"`,
    `"${(c.motherName || '').replace(/"/g, '""')}"`, `"${c.contact || ''}"`,
    `"${c.assessmentDate || ''}"`, `"AW-104"`
  ]);

  const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
  const link = document.createElement("a");
  link.setAttribute("href", encodeURI(csvContent));
  link.setAttribute("download", `Anganwadi_Center_104_Poshan_Report_${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  showToast('Center #104 report exported as CSV.', 'success');
}

// =========================================================================
// 11. MODAL & CRUD OPERATIONS
// =========================================================================
function openAddModal() {
  state.editingChildId = null;
  document.getElementById('modal-title').textContent = state.lang === 'hi' ? 'नया बाल मूल्यांकन' : 'Record Child Growth Assessment';
  document.getElementById('form-edit-id').value = '';
  document.getElementById('child-form').reset();

  const nextNum = state.children.length + 1;
  document.getElementById('form-child-id').value = `AW-${String(nextNum).padStart(2, '0')}`;
  document.getElementById('form-child-id').disabled = false;
  document.getElementById('form-age').value = 36;
  document.getElementById('form-gender').value = 'Boy';
  document.getElementById('form-weight').value = 13.5;
  document.getElementById('form-height').value = 93.0;

  updateLivePrediction();
  const modal = document.getElementById('child-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.getElementById('form-name')?.focus();
}

window.openEditModal = function(childId) {
  const child = state.children.find(c => c.id === childId);
  if (!child) return;

  state.editingChildId = childId;
  document.getElementById('modal-title').textContent = `Edit: ${child.name} (${child.id})`;
  document.getElementById('form-edit-id').value = child.id;
  document.getElementById('form-child-id').value = child.id;
  document.getElementById('form-child-id').disabled = true;

  document.getElementById('form-name').value = child.name;
  document.getElementById('form-age').value = child.age;
  document.getElementById('form-gender').value = child.gender;
  document.getElementById('form-weight').value = child.weight;
  document.getElementById('form-height').value = child.height;
  document.getElementById('form-mother').value = child.motherName || '';
  document.getElementById('form-contact').value = child.contact || '';
  document.getElementById('form-notes').value = child.notes || '';

  updateLivePrediction();
  const modal = document.getElementById('child-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
};

function closeModal() {
  const modal = document.getElementById('child-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
}

function updateLivePrediction() {
  const age = Math.round(Number(document.getElementById('form-age')?.value) || 36);
  const gender = document.getElementById('form-gender')?.value || 'Boy';
  const weight = Number(document.getElementById('form-weight')?.value) || 0;

  const table = WHO_CLIENT_STANDARDS[gender] || WHO_CLIENT_STANDARDS.Boy;
  let nearestAge = 36;
  if (age <= 18) nearestAge = 12;
  else if (age <= 30) nearestAge = 24;
  else if (age <= 42) nearestAge = 36;
  else if (age <= 54) nearestAge = 48;
  else nearestAge = 60;

  const thresholds = table[nearestAge];
  const badgeEl = document.getElementById('preview-badge');
  const actionEl = document.getElementById('preview-action');
  const threshEl = document.getElementById('preview-thresholds');
  if (!badgeEl || !actionEl || !thresholds) return;

  threshEl.textContent = `Ref (~${nearestAge}m ${gender}): -3SD: ${thresholds.sdMinus3}kg | -2SD: ${thresholds.sdMinus2}kg`;

  if (weight <= 0) {
    badgeEl.className = 'inline-block px-2.5 py-1 rounded text-[11px] font-semibold uppercase tracking-[0.5px] bg-[#F3F4F6] text-[#6B7280]';
    badgeEl.textContent = 'PENDING';
    actionEl.textContent = 'Enter weight to calculate';
    return;
  }

  if (weight < thresholds.sdMinus3) {
    badgeEl.className = 'inline-block px-2.5 py-1 rounded text-[11px] font-semibold uppercase tracking-[0.5px] bg-[#FEE2E2] text-[#991B1B]';
    badgeEl.textContent = 'SAM (SEVERE)';
    actionEl.textContent = 'Standard meal + double protein/calorie supplement + medical referral alert';
  } else if (weight < thresholds.sdMinus2) {
    badgeEl.className = 'inline-block px-2.5 py-1 rounded text-[11px] font-semibold uppercase tracking-[0.5px] bg-[#FEF9C3] text-[#854D0E]';
    badgeEl.textContent = 'MAM (MODERATE)';
    actionEl.textContent = 'Standard meal + 1 extra energy-dense snack';
  } else {
    badgeEl.className = 'inline-block px-2.5 py-1 rounded text-[11px] font-semibold uppercase tracking-[0.5px] bg-[#DCFCE7] text-[#166534]';
    badgeEl.textContent = 'NORMAL';
    actionEl.textContent = 'Standard daily Anganwadi meal';
  }
}

async function handleFormSubmit(e) {
  e.preventDefault();

  const id = document.getElementById('form-child-id').value.trim();
  const name = document.getElementById('form-name').value.trim();
  const age = Number(document.getElementById('form-age').value);
  const gender = document.getElementById('form-gender').value;
  const weight = Number(document.getElementById('form-weight').value);
  const height = Number(document.getElementById('form-height').value);
  const motherName = document.getElementById('form-mother').value.trim();
  const contact = document.getElementById('form-contact').value.trim();
  const notes = document.getElementById('form-notes').value.trim();

  if (!id || !name || isNaN(age) || isNaN(weight) || isNaN(height)) {
    showToast('Please fill all required fields.', 'error');
    return;
  }

  const payload = { id, name, age, gender, weight, height, motherName, contact, notes };

  try {
    const url = state.editingChildId ? `/api/children/${state.editingChildId}` : '/api/children';
    const method = state.editingChildId ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();

    if (data.success) {
      showToast(data.message || 'Child record saved.', 'success');
      closeModal();
      await fetchAllData();
    } else {
      showToast(data.message || 'Failed to save child record.', 'error');
    }
  } catch (err) {
    console.error('Error saving child:', err);
    showToast('Network error while saving child assessment.', 'error');
  }
}

window.deleteChild = async function(childId) {
  const child = state.children.find(c => c.id === childId);
  const name = child ? child.name : childId;
  if (!confirm(`Remove ${name} (${childId}) from Center #104 registry?`)) return;

  try {
    const res = await fetch(`/api/children/${childId}`, { method: 'DELETE' });
    const data = await res.json();
    if (data.success) {
      showToast(`Record ${childId} removed.`, 'success');
      await fetchAllData();
    } else {
      showToast(data.message || 'Failed to delete record.', 'error');
    }
  } catch (err) {
    showToast('Network error while deleting record.', 'error');
  }
};

// =========================================================================
// 12. TOAST & UTILITIES
// =========================================================================
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const styleMap = {
    success: 'bg-[#111827] text-white',
    error: 'bg-[#DC2626] text-white',
    info: 'bg-[#374151] text-white'
  };

  const toast = document.createElement('div');
  toast.className = `pointer-events-auto px-4 py-3 rounded text-sm font-medium ${styleMap[type] || styleMap.info}`;
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3200);
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
