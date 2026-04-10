import { DANGER_SIGNS } from './constants';

// Assess danger sign severity from a list of symptom IDs
export function assessDangerSeverity(symptoms) {
  if (!symptoms || symptoms.length === 0) return 'none';

  const emergencySymptoms = ['heavy_bleeding', 'no_fetal_movement', 'convulsions', 'loss_of_consciousness'];
  const urgentSymptoms = ['severe_headache_swelling', 'high_fever', 'severe_abdominal_pain', 'difficulty_breathing', 'blurred_vision'];

  for (const s of symptoms) {
    if (emergencySymptoms.includes(s)) return 'emergency';
  }
  for (const s of symptoms) {
    if (urgentSymptoms.includes(s)) return 'urgent';
  }
  return 'monitor';
}

// Get danger sign details by ID
export function getDangerSignDetails(id) {
  return DANGER_SIGNS.find(s => s.id === id) || null;
}

// Get all symptoms at or above a severity level
export function getSymptomsBySeverity(severity) {
  if (severity === 'emergency') return DANGER_SIGNS.filter(s => s.severity === 'emergency');
  if (severity === 'urgent') return DANGER_SIGNS.filter(s => s.severity !== 'monitor');
  return DANGER_SIGNS;
}

// Get recommended action based on severity
export function getRecommendedAction(severity) {
  if (severity === 'emergency') {
    return {
      title: "EMERGENCY — Call 112 NOW",
      titleTwi: "NKRANTE — Frɛ 112 SEISEI",
      message: "This is a medical emergency. Go to the nearest hospital immediately or call 112 for an ambulance.",
      messageTwi: "Yareɛ kɛse ni. Kɔ klinika a ɛbɛn wo h̃ ntɛm anaa frɛ 112 mma ambulance mmra.",
      color: "red",
      icon: "🚨",
      actions: ["Call 112", "Call CHW", "Alert Emergency Contact"],
    };
  }
  if (severity === 'urgent') {
    return {
      title: "Urgent — See a nurse or doctor today",
      titleTwi: "Ntɛm — Kɔ klinika nnɛ ara",
      message: "These symptoms need medical attention today. Visit your nearest health facility.",
      messageTwi: "Yareɛ no beɛhia onipa aduro nnɛ ara. Kɔ klinika a ɛbɛn wo h̃.",
      color: "amber",
      icon: "⚠️",
      actions: ["Visit clinic today", "Call CHW", "Alert family"],
    };
  }
  return {
    title: "Monitor carefully",
    titleTwi: "Hwɛ mu yiye",
    message: "Watch these symptoms carefully. If they worsen, visit your nearest health facility.",
    messageTwi: "Hwɛ yareɛ no mu yiye. Sɛ ɛkɔ so a, kɔ klinika.",
    color: "blue",
    icon: "👁️",
    actions: ["Monitor symptoms", "Contact CHW if worse"],
  };
}

// Check if a new alert should be sent to CHW
export function shouldNotifyCHW(severity) {
  return severity === 'emergency' || severity === 'urgent';
}

// Generate alert message for SMS/WhatsApp
export function generateAlertMessage(mother, symptoms, severity) {
  const signLabels = symptoms.map(s => getDangerSignDetails(s)?.label || s).join(', ');
  const action = severity === 'emergency' ? 'EMERGENCY — needs immediate hospital care' : 'Urgent attention needed today';
  return `NkɔsoHealth Alert: ${mother?.name || 'Patient'} reported danger signs.\nSymptoms: ${signLabels}\nAction: ${action}\nPhone: ${mother?.phone || 'N/A'}`;
}
