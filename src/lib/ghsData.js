// Ghana Health Service specific data and configurations

export const GHS_FACILITIES_TYPES = ['Hospital', 'Polyclinic', 'Health Centre', 'CHPS Compound', 'Clinic'];

export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export const RELATIONSHIPS = ['Husband', 'Partner', 'Mother', 'Father', 'Sister', 'Brother', 'Aunt', 'Uncle', 'Friend', 'Neighbour', 'Other'];

// Ghana's health metrics targets (2024 GHS standards)
export const GHS_TARGETS = {
  ancVisits: 8,           // WHO recommends 8 ANC contacts
  deliveryInFacility: true,
  exclusiveBreastfeeding: 6, // months
  vaccineCompletion: 18,   // months
};

// NHIS coverage in Ghana (~50% of population as of 2024)
export const NHIS_INFO = {
  coverage: 0.5,
  renewalMonths: 12,
  maternalCareFree: true,  // Under-5 and maternal care are free under NHIS
  under5Free: true,
};

// Week-by-week pregnancy tips
export const WEEKLY_TIPS = {
  1: { en: "Start taking folic acid (400mcg) daily to prevent neural tube defects.", tw: "Hyɛ folic acid (400mcg) wura da biara sɛ ɛbɔ tumi akyene akwaa no mfi hɔ yie." },
  2: { en: "Drink at least 8 glasses of water daily. Eat fresh fruits and vegetables.", tw: "Nom nsu akyire nsia mpɛn nwɔtwe wɔ da biara. Di biribi foforo ne nnua." },
  3: { en: "Rest well. Your body is working hard to build a home for your baby.", tw: "Da nna yiye. Wo honam yɛ adwuma den sɛ ɛkɔ hyɛ ɔfie ama wo ba." },
  4: { en: "If you haven't seen a midwife yet, book your first ANC visit now!", tw: "Sɛ wonhyia obi a ɔhwɛ mame nyinaa ara ha, hyɛ bɔkɔ wo ANC a ɛdi kan no." },
  5: { en: "Morning sickness? Try eating dry crackers before getting out of bed.", tw: "Owia-anɔpa yareɛ? Hu sɛ wudi crackers tuntum ansa na wufiri mpa." },
  6: { en: "Your baby's heart is beating! Take care to avoid alcohol and smoking.", tw: "Wo ba koma retɔ! Bu hwɛ sɛ wunnom nsã na wunhunu saa." },
  7: { en: "Eat iron-rich foods like kontomire, beans, and eggs to prevent anaemia.", tw: "Di aduane a wɔ iron pii a tete sɛ kontomire, adua, ne kosua sɛ ɛbɔ tumi mogya." },
  8: { en: "You may feel very tired. Rest when you need to — your body is growing a baby!", tw: "Wotumi ahunu sɛ wowuo paa. Da nna bere a ehia — wo honam reyɛ ba!" },
  9: { en: "Keep taking your folic acid and iron supplements prescribed by your midwife.", tw: "Fa folic acid ne iron supplements a wo ɔbaa nyinaa de maa wo no." },
  10: { en: "You're almost through the first trimester! The risk of miscarriage decreases after week 12.", tw: "Ɛno na wabɛ kata trimester a edi kan no so! Twintim a ɛhia firi wɔ mfimfini akyiri week 12." },
  12: { en: "Your first ANC visit is due! Get blood tests, blood pressure and weight checked.", tw: "Wo ANC nhyiamu a edi kan no bɛtɔ! Hu sɛ woyɛ mogya nhwɛsoɔ, mogya hyɛ, ne keseɛ nhwɛsoɔ." },
  16: { en: "You may start to feel baby's first movements soon — called 'quickening'.", tw: "Wobɛhunu saa ntsɛm a ɛfiri wo ba a ɛwɔ wo mu ntɛm biara saa — wɔfrɛ no 'ntwumii a ɛdi kan'." },
  20: { en: "Halfway there! Consider your birth plan and where you want to deliver.", tw: "Efirisɛ ɛkɔ wɔ fa! Hu kaakyire wo woo ba plan ne baabi a wobɛwoo ba no." },
  24: { en: "Drink enough water and eat calcium-rich foods like milk and fish for baby's bones.", tw: "Nom nsu a ɛhia na di aduane a wɔ calcium pii a tete sɛ nufusu ne ɔnam efi ba no ahoma." },
  28: { en: "Count baby's kicks — at least 10 movements in 2 hours after 28 weeks.", tw: "Bu wo ba twe — ɛsɛ sɛ wɔyɛ ntwumii du mpɛn 2 akyiri wɔ week 28 akyiri." },
  32: { en: "Start preparing your hospital bag. Include: ID, NHIS card, clothes, pads.", tw: "Hyɛ aseɛ hɛn wo bag a wobɛfa klinika. Fa: ID, NHIS card, ntama, ne pads." },
  36: { en: "Almost there! Your baby is getting into position for birth.", tw: "Ebi ara a ɛbɛ kɔ! Wo ba reyɛ ho sɛ ɛbɛpopa." },
  38: { en: "Your last ANC visit is due. Discuss your birth plan with your midwife.", tw: "Wo ANC nhyiamu a edi awiei no bɛtɔ. Kasa ho ne wo ɔbaa nyinaa fa wo woo ba plan ho." },
  40: { en: "Your due date is here! Stay calm, watch for signs of labour, and go to the facility.", tw: "Wo bere a wobɛwoo ba no aba! Yɛ asomdwoeɛ, hwɛ labɔ nsɛm, na kɔ klinika." },
};

export function getWeekTip(week) {
  const closestWeek = Object.keys(WEEKLY_TIPS)
    .map(Number)
    .filter(w => w <= week)
    .sort((a, b) => b - a)[0] || 1;
  return WEEKLY_TIPS[closestWeek];
}

// Child development milestones
export const CHILD_MILESTONES = {
  2: ["Smiles at people", "Can briefly calm themselves", "Pays attention to faces"],
  4: ["Smiles spontaneously", "Babbles", "Holds head steady", "Pushes down legs when placed on flat surface"],
  6: ["Knows familiar faces", "Likes to look at self in mirror", "Sits with support", "Rolls over"],
  9: ["Stands with support", "Sits without help", "Babbles like 'mama' 'dada'", "Looks for things you hide"],
  12: ["Pulls to stand", "Walks holding furniture", "Says 'mama' 'dada'", "Points to things"],
  18: ["Walks alone", "Says several single words", "Uses a spoon", "Shows affection"],
  24: ["Runs", "Kicks a ball", "Uses 2-4 word sentences", "Begins to sort shapes and colors"],
};
