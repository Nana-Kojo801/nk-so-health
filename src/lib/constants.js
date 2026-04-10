// Blood groups
export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

// Relationships
export const RELATIONSHIPS = ['Husband', 'Partner', 'Mother', 'Father', 'Sister', 'Brother', 'Aunt', 'Uncle', 'Friend', 'Neighbour', 'Other'];

// Ghana Regions and Districts
export const GHANA_REGIONS = {
  "Greater Accra": ["Accra Metropolitan", "Tema Metropolitan", "Ga East", "Ga West", "Ga Central", "Ga South", "Ashaiman", "Ledzokuku", "Krowor", "Adentan", "Ayawaso East", "Ayawaso North", "Ayawaso West", "Okaikwei North", "La Nkwantanang-Madina", "La Dade-Kotopon", "Ablekuma Central", "Ablekuma North", "Ablekuma West"],
  "Ashanti": ["Kumasi Metropolitan", "Obuasi Municipal", "Ejisu", "Juaben", "Kwabre East", "Bosomtwe", "Asante Akim Central", "Asante Akim North", "Asante Akim South", "Amansie Central", "Amansie West", "Atwima Kwanwoma", "Atwima Mponua", "Atwima Nwabiagya", "Sekyere East", "Sekyere Central", "Sekyere South"],
  "Western": ["Sekondi-Takoradi Metropolitan", "Ahanta West", "Effia-Kwesimintsim", "Mpohor", "Wassa Amenfi Central", "Wassa Amenfi East", "Wassa Amenfi West", "Wassa East", "Tarkwa-Nsuaem", "Prestea-Huni Valley", "Jomoro", "Ellembelle", "Nzema East"],
  "Central": ["Cape Coast Metropolitan", "Komenda-Edina-Eguafo-Abirem", "Mfantsiman", "Abura-Asebu-Kwamankese", "Assin Fosu", "Assin North", "Assin South", "Ajumako-Enyan-Essiam", "Awutu Senya East", "Awutu Senya", "Effutu", "Gomoa Central", "Gomoa East", "Gomoa West", "Hemang Lower Denkyira", "Upper Denkyira East", "Upper Denkyira West", "Twifo-Ati Mokwa", "Twifo-Hemang-Lower Denkyira"],
  "Eastern": ["Koforidua (New Juaben South)", "New Juaben North", "Birim Central", "Birim North", "Birim South", "Akyemansa", "Atiwa East", "Atiwa West", "Kwahu East", "Kwahu South", "Kwahu West", "Kwahu Afram Plains North", "Kwahu Afram Plains South", "Fanteakwa North", "Fanteakwa South", "Suhum", "Ayensuano", "West Akim", "East Akim"],
  "Volta": ["Ho Municipal", "Ho West", "Hohoe", "Keta Municipal", "Ketu North", "Ketu South", "Akatsi North", "Akatsi South", "North Tongu", "South Tongu", "Central Tongu", "Afadzato South", "Biakoye", "Nkwanta North", "Nkwanta South", "Krachi East", "Krachi Nchumuru", "Krachi West"],
  "Northern": ["Tamale Metropolitan", "Sagnarigu", "Nanton", "Karaga", "Kpandai", "Saboba", "Yendi Municipal", "Mion", "Nanumba North", "Nanumba South", "Gushegu", "Zabzugu", "Tatale Sanguli", "Bole", "Central Gonja", "East Gonja", "North East Gonja", "Sawla-Tuna-Kalba", "West Gonja"],
  "Upper East": ["Bolgatanga Municipal", "Bawku Municipal", "Bawku West", "Binduri", "Builsa North", "Builsa South", "Bongo", "Kassena-Nankana East", "Kassena-Nankana West", "Nabdam", "Pusiga", "Talensi", "Tempane"],
  "Upper West": ["Wa Municipal", "Daffiama-Bussie-Issa", "Jirapa", "Lambussie-Karni", "Lawra", "Nadowli-Kaleo", "Nandom", "Sissala East", "Sissala West", "Wa East", "Wa West"],
  "Bono": ["Sunyani Municipal", "Dormaa Central", "Dormaa East", "Dormaa West", "Berekum East", "Berekum West", "Jaman North", "Jaman South", "Tain", "Wenchi Municipal"],
  "Bono East": ["Techiman Municipal", "Techiman North", "Atebubu-Amantin", "Kintampo North", "Kintampo South", "Nkoranza North", "Nkoranza South", "Pru East", "Pru West", "Sene East", "Sene West"],
  "Ahafo": ["Goaso", "Asunafo North", "Asunafo South", "Asutifi North", "Asutifi South", "Tano North", "Tano South"],
  "Oti": ["Dambai", "Biakoye", "Jasikan", "Kadjebi", "Krachi East", "Krachi Nchumuru", "Krachi West", "Nkwanta North", "Nkwanta South"],
  "Savannah": ["Damongo (West Gonja)", "Bole", "Central Gonja", "East Gonja", "North East Gonja", "Sawla-Tuna-Kalba"],
  "North East": ["Nalerigu-Gambaga", "Chereponi", "East Mamprusi", "Mamprugu Moagduri", "West Mamprusi", "Yunyoo-Nasuan"],
  "Western North": ["Sefwi Wiawso", "Bia East", "Bia West", "Bibiani-Anhwiaso-Bekwai", "Bodi", "Juaboso", "Sefwi Akontombra"]
};

// Ghana EPI (Expanded Programme on Immunisation) Schedule
export const GHS_VACCINE_SCHEDULE = [
  { age: "Birth", ageWeeks: 0, vaccines: [
    { code: "BCG", name: "BCG", description: "Bacillus Calmette–Guérin (TB protection)" },
    { code: "OPV0", name: "OPV (Birth dose)", description: "Oral Polio Vaccine" },
    { code: "HEPB_BIRTH", name: "Hepatitis B (Birth dose)", description: "Hepatitis B protection" },
  ]},
  { age: "6 weeks", ageWeeks: 6, vaccines: [
    { code: "PENTA1", name: "Penta 1", description: "Diphtheria, Pertussis, Tetanus, Hep B, Hib" },
    { code: "OPV1", name: "OPV 1", description: "Oral Polio Vaccine dose 1" },
    { code: "PCV1", name: "PCV 1", description: "Pneumococcal Conjugate Vaccine dose 1" },
    { code: "ROTA1", name: "Rotavirus 1", description: "Rotavirus diarrhoea protection" },
  ]},
  { age: "10 weeks", ageWeeks: 10, vaccines: [
    { code: "PENTA2", name: "Penta 2", description: "Diphtheria, Pertussis, Tetanus, Hep B, Hib" },
    { code: "OPV2", name: "OPV 2", description: "Oral Polio Vaccine dose 2" },
    { code: "PCV2", name: "PCV 2", description: "Pneumococcal Conjugate Vaccine dose 2" },
    { code: "ROTA2", name: "Rotavirus 2", description: "Rotavirus diarrhoea protection" },
  ]},
  { age: "14 weeks", ageWeeks: 14, vaccines: [
    { code: "PENTA3", name: "Penta 3", description: "Diphtheria, Pertussis, Tetanus, Hep B, Hib" },
    { code: "OPV3", name: "OPV 3", description: "Oral Polio Vaccine dose 3" },
    { code: "PCV3", name: "PCV 3", description: "Pneumococcal Conjugate Vaccine dose 3" },
  ]},
  { age: "6 months", ageWeeks: 26, vaccines: [
    { code: "MEASLES1", name: "Measles 1", description: "Measles protection dose 1" },
    { code: "YF", name: "Yellow Fever", description: "Yellow Fever protection" },
    { code: "VITA1", name: "Vitamin A (1st dose)", description: "Vitamin A supplementation" },
  ]},
  { age: "9 months", ageWeeks: 39, vaccines: [
    { code: "MEASLES2", name: "Measles 2", description: "Measles protection dose 2" },
    { code: "MEN", name: "Meningitis A", description: "Meningococcal A protection" },
  ]},
  { age: "18 months", ageWeeks: 78, vaccines: [
    { code: "MEASLES3", name: "Measles 3 (Booster)", description: "Measles booster dose" },
    { code: "DTP_BOOSTER", name: "DTP Booster", description: "Diphtheria, Pertussis, Tetanus booster" },
  ]},
];

// Baby size by week (fruits/vegetables)
export const BABY_SIZE_BY_WEEK = {
  4: { emoji: "🌱", name: "Poppy seed", size: "1mm" },
  5: { emoji: "🫘", name: "Apple seed", size: "2mm" },
  6: { emoji: "🫐", name: "Blueberry", size: "6mm" },
  7: { emoji: "🫑", name: "Kidney bean", size: "10mm" },
  8: { emoji: "🫐", name: "Raspberry", size: "16mm" },
  9: { emoji: "🍇", name: "Grape", size: "23mm" },
  10: { emoji: "🍓", name: "Strawberry", size: "3cm" },
  11: { emoji: "🍋", name: "Lime", size: "4cm" },
  12: { emoji: "🍋", name: "Lime", size: "5.4cm" },
  13: { emoji: "🫛", name: "Pea pod", size: "7.4cm" },
  14: { emoji: "🍋", name: "Lemon", size: "8.7cm" },
  15: { emoji: "🍎", name: "Apple", size: "10.1cm" },
  16: { emoji: "🥑", name: "Avocado", size: "11.6cm" },
  17: { emoji: "🍐", name: "Pear", size: "13cm" },
  18: { emoji: "🫑", name: "Bell pepper", size: "14.2cm" },
  19: { emoji: "🍅", name: "Tomato", size: "15.3cm" },
  20: { emoji: "🥭", name: "Mango", size: "16.4cm" },
  21: { emoji: "🍌", name: "Banana", size: "26.7cm" },
  22: { emoji: "🌽", name: "Baby corn", size: "27.8cm" },
  23: { emoji: "🍆", name: "Aubergine", size: "28.9cm" },
  24: { emoji: "🌽", name: "Corn cob", size: "30cm" },
  25: { emoji: "🥦", name: "Cauliflower", size: "34.6cm" },
  26: { emoji: "🥬", name: "Lettuce head", size: "35.6cm" },
  27: { emoji: "🥦", name: "Broccoli", size: "36.6cm" },
  28: { emoji: "🍆", name: "Eggplant", size: "37.6cm" },
  29: { emoji: "🎃", name: "Small pumpkin", size: "38.6cm" },
  30: { emoji: "🥬", name: "Cabbage", size: "39.9cm" },
  31: { emoji: "🥥", name: "Coconut", size: "41.1cm" },
  32: { emoji: "🍍", name: "Pineapple", size: "42.4cm" },
  33: { emoji: "🍍", name: "Large pineapple", size: "43.7cm" },
  34: { emoji: "🎃", name: "Butternut squash", size: "45cm" },
  35: { emoji: "🎃", name: "Honeydew melon", size: "46.2cm" },
  36: { emoji: "🍈", name: "Honeydew melon", size: "47.4cm" },
  37: { emoji: "🌿", name: "Swiss chard bunch", size: "48.6cm" },
  38: { emoji: "🎃", name: "Pumpkin", size: "49.8cm" },
  39: { emoji: "🍉", name: "Small watermelon", size: "50.7cm" },
  40: { emoji: "🍉", name: "Watermelon", size: "51.2cm" },
};

// ANC Visit schedule descriptions
export const ANC_VISITS = [
  { number: 1, week: 12, label: "First ANC Visit", description: "Registration, blood tests, blood pressure, weight", recommendedWeek: "<16 weeks" },
  { number: 2, week: 16, label: "Second ANC Visit", description: "Blood pressure, weight, urine test, counselling", recommendedWeek: "16 weeks" },
  { number: 3, week: 20, label: "Third ANC Visit", description: "Blood pressure, weight, fetal heart rate, anomaly scan", recommendedWeek: "20 weeks" },
  { number: 4, week: 24, label: "Fourth ANC Visit", description: "Blood pressure, weight, fetal heart rate, iron supplements", recommendedWeek: "24 weeks" },
  { number: 5, week: 28, label: "Fifth ANC Visit", description: "Blood pressure, weight, fetal position, haemoglobin", recommendedWeek: "28 weeks" },
  { number: 6, week: 32, label: "Sixth ANC Visit", description: "Blood pressure, weight, fetal position, birth plan", recommendedWeek: "32 weeks" },
  { number: 7, week: 36, label: "Seventh ANC Visit", description: "Blood pressure, weight, fetal position, delivery preparation", recommendedWeek: "36 weeks" },
  { number: 8, week: 38, label: "Eighth ANC Visit", description: "Blood pressure, weight, fetal position, final preparation", recommendedWeek: "38 weeks" },
];

// Danger signs
export const DANGER_SIGNS = [
  { id: "heavy_bleeding", label: "Heavy vaginal bleeding", labelTwi: "Mogya a eba soro paa", severity: "emergency", icon: "🩸", description: "More than 2 pads soaked in an hour" },
  { id: "no_fetal_movement", label: "No fetal movement for 12+ hours", labelTwi: "Onhyia ntwumii wɔ 12+ dɔn biara", severity: "emergency", icon: "🤱", description: "Baby has not moved after 28 weeks" },
  { id: "convulsions", label: "Fits or convulsions", labelTwi: "Ahohoro anaa awireɛsɛm", severity: "emergency", icon: "⚡", description: "Uncontrolled shaking or seizure" },
  { id: "loss_of_consciousness", label: "Loss of consciousness", labelTwi: "Wura akokom", severity: "emergency", icon: "😵", description: "Fainting or unresponsive" },
  { id: "severe_headache_swelling", label: "Severe headache + swelling", labelTwi: "Ti yareɛ den + hyiw", severity: "urgent", icon: "🤕", description: "Headache with face/hand/foot swelling — signs of pre-eclampsia" },
  { id: "high_fever", label: "High fever (>38°C)", labelTwi: "Ahuhuro den (>38°C)", severity: "urgent", icon: "🌡️", description: "Temperature above 38°C with chills" },
  { id: "severe_abdominal_pain", label: "Severe abdominal pain", labelTwi: "Yafun yareɛ den", severity: "urgent", icon: "😣", description: "Constant or very severe stomach pain" },
  { id: "difficulty_breathing", label: "Difficulty breathing", labelTwi: "Home hyɛ den", severity: "urgent", icon: "😮‍💨", description: "Shortness of breath, can't speak full sentences" },
  { id: "blurred_vision", label: "Blurred or double vision", labelTwi: "Aniwa hia", severity: "urgent", icon: "👁️", description: "Vision problems, seeing spots or flashes" },
  { id: "burning_urination", label: "Pain when urinating", labelTwi: "Osutoɔ a yɛ yaw", severity: "monitor", icon: "💧", description: "Burning sensation during urination" },
  { id: "vomiting_cant_eat", label: "Vomiting — cannot eat or drink", labelTwi: "Ato mu a wontumi nni aduan", severity: "monitor", icon: "🤢", description: "Persistent vomiting preventing nutrition" },
  { id: "edema", label: "Swollen hands or face", labelTwi: "Nsa anaa anim hyiw", severity: "monitor", icon: "🫱", description: "Swelling especially in morning" },
];

// Nutrition foods guide for pregnancy
export const PREGNANCY_NUTRITION = [
  { food: "Kontomire (cocoyam leaves)", benefit: "Rich in iron and folate — prevents anaemia", emoji: "🥬", trimester: [1, 2, 3] },
  { food: "Eggs", benefit: "High protein and choline for baby brain development", emoji: "🥚", trimester: [1, 2, 3] },
  { food: "Beans (black-eyed peas)", benefit: "Excellent plant protein and fibre source", emoji: "🫘", trimester: [1, 2, 3] },
  { food: "Avocado (pear)", benefit: "Folate, potassium, and healthy fats for neural tube development", emoji: "🥑", trimester: [1] },
  { food: "Groundnuts", benefit: "Protein, healthy fats, vitamin E — great snack", emoji: "🥜", trimester: [1, 2, 3] },
  { food: "Fish (tilapia, herring)", benefit: "Omega-3 fatty acids for baby brain development", emoji: "🐟", trimester: [2, 3] },
  { food: "Orange/citrus fruits", benefit: "Vitamin C helps iron absorption", emoji: "🍊", trimester: [1, 2, 3] },
  { food: "Milk and dairy", benefit: "Calcium for baby bones and teeth", emoji: "🥛", trimester: [2, 3] },
  { food: "Sweet potatoes", benefit: "Beta-carotene, vitamin A, and fibre", emoji: "🍠", trimester: [1, 2, 3] },
  { food: "Plantain", benefit: "Energy, potassium, and vitamin B6 for nausea relief", emoji: "🌿", trimester: [1, 2, 3] },
];

// Language options
export const LANGUAGES = [
  { code: "english", label: "English", native: "English" },
  { code: "twi", label: "Twi", native: "Twi (Akan)" },
];

// WHO Weight-for-age Z-scores (simplified)
export const WHO_WEIGHT_PERCENTILES = {
  // [age_months]: [P3, P15, P50, P85, P97] for boys (approximate)
  boys: {
    0: [2.5, 2.9, 3.3, 3.8, 4.3],
    1: [3.4, 3.9, 4.5, 5.1, 5.7],
    2: [4.3, 4.9, 5.6, 6.3, 7.1],
    3: [5.0, 5.7, 6.4, 7.2, 8.0],
    6: [6.4, 7.1, 7.9, 8.8, 9.8],
    9: [7.1, 7.9, 8.9, 9.9, 10.9],
    12: [7.7, 8.6, 9.6, 10.8, 11.9],
    18: [8.8, 9.8, 10.9, 12.2, 13.5],
    24: [9.7, 10.8, 12.2, 13.6, 15.3],
    36: [11.0, 12.4, 14.3, 16.2, 18.3],
  }
};

// Greetings by time of day
export const GREETINGS = {
  morning: { english: "Good morning", twi: "Maakye" },
  afternoon: { english: "Good afternoon", twi: "Maaha" },
  evening: { english: "Good evening", twi: "Maadwo" },
};

export const EMERGENCY_CONTACTS = {
  ambulance: "112",
  police: "191",
  ghsHotline: "0800-111-011",
  nhisHotline: "0302-681-022",
};
