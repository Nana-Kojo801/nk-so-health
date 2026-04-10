import { addWeeks, differenceInWeeks, differenceInDays, format, addDays, parseISO, isAfter, isBefore, addMonths } from 'date-fns';
import { GREETINGS, BABY_SIZE_BY_WEEK } from './constants';

// Calculate EDD from LMP
export function calculateEDD(lmpDate) {
  const lmp = typeof lmpDate === 'string' ? parseISO(lmpDate) : lmpDate;
  return addDays(lmp, 280); // Naegele's rule
}

// Calculate gestational age in weeks
export function getGestationalAge(lmpDate) {
  const lmp = typeof lmpDate === 'string' ? parseISO(lmpDate) : lmpDate;
  const weeks = differenceInWeeks(new Date(), lmp);
  return Math.min(Math.max(weeks, 0), 42);
}

// Get days until EDD
export function getDaysUntilEDD(edd) {
  const eddDate = typeof edd === 'string' ? parseISO(edd) : edd;
  return differenceInDays(eddDate, new Date());
}

// Get trimester from gestational weeks
export function getTrimester(weeks) {
  if (weeks <= 13) return 1;
  if (weeks <= 27) return 2;
  return 3;
}

// Get trimester label
export function getTrimesterLabel(weeks) {
  const t = getTrimester(weeks);
  const labels = { 1: "First Trimester", 2: "Second Trimester", 3: "Third Trimester" };
  return labels[t];
}

// Get greeting based on time of day
export function getGreeting(language = 'english') {
  const hour = new Date().getHours();
  let timeOfDay;
  if (hour >= 5 && hour < 12) timeOfDay = 'morning';
  else if (hour >= 12 && hour < 17) timeOfDay = 'afternoon';
  else timeOfDay = 'evening';
  return GREETINGS[timeOfDay][language] || GREETINGS[timeOfDay].english;
}

// Get baby size for current week
export function getBabySize(week) {
  const w = Math.min(Math.max(week, 4), 40);
  // Find the closest week in our data
  let closest = 4;
  for (const key of Object.keys(BABY_SIZE_BY_WEEK)) {
    if (parseInt(key) <= w) closest = parseInt(key);
  }
  return BABY_SIZE_BY_WEEK[closest] || BABY_SIZE_BY_WEEK[40];
}

// Format phone number for Ghana
export function formatGhanaPhone(phone) {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.startsWith('0') && cleaned.length === 10) {
    return '+233' + cleaned.slice(1);
  }
  if (cleaned.startsWith('233') && cleaned.length === 12) {
    return '+' + cleaned;
  }
  return phone;
}

// Calculate ANC visit dates from LMP
export function calculateANCDates(lmpDate) {
  const lmp = typeof lmpDate === 'string' ? parseISO(lmpDate) : lmpDate;
  return [
    { number: 1, scheduledDate: format(addWeeks(lmp, 12), 'yyyy-MM-dd'), gestationalWeek: 12 },
    { number: 2, scheduledDate: format(addWeeks(lmp, 16), 'yyyy-MM-dd'), gestationalWeek: 16 },
    { number: 3, scheduledDate: format(addWeeks(lmp, 20), 'yyyy-MM-dd'), gestationalWeek: 20 },
    { number: 4, scheduledDate: format(addWeeks(lmp, 24), 'yyyy-MM-dd'), gestationalWeek: 24 },
    { number: 5, scheduledDate: format(addWeeks(lmp, 28), 'yyyy-MM-dd'), gestationalWeek: 28 },
    { number: 6, scheduledDate: format(addWeeks(lmp, 32), 'yyyy-MM-dd'), gestationalWeek: 32 },
    { number: 7, scheduledDate: format(addWeeks(lmp, 36), 'yyyy-MM-dd'), gestationalWeek: 36 },
    { number: 8, scheduledDate: format(addWeeks(lmp, 38), 'yyyy-MM-dd'), gestationalWeek: 38 },
  ];
}

// Calculate vaccination dates from date of birth
export function calculateVaccinationDates(dob) {
  const birth = typeof dob === 'string' ? parseISO(dob) : dob;
  return [
    // Birth
    { code: "BCG", scheduledDate: format(birth, 'yyyy-MM-dd'), scheduledAge: "Birth" },
    { code: "OPV0", scheduledDate: format(birth, 'yyyy-MM-dd'), scheduledAge: "Birth" },
    { code: "HEPB_BIRTH", scheduledDate: format(birth, 'yyyy-MM-dd'), scheduledAge: "Birth" },
    // 6 weeks
    { code: "PENTA1", scheduledDate: format(addWeeks(birth, 6), 'yyyy-MM-dd'), scheduledAge: "6 weeks" },
    { code: "OPV1", scheduledDate: format(addWeeks(birth, 6), 'yyyy-MM-dd'), scheduledAge: "6 weeks" },
    { code: "PCV1", scheduledDate: format(addWeeks(birth, 6), 'yyyy-MM-dd'), scheduledAge: "6 weeks" },
    { code: "ROTA1", scheduledDate: format(addWeeks(birth, 6), 'yyyy-MM-dd'), scheduledAge: "6 weeks" },
    // 10 weeks
    { code: "PENTA2", scheduledDate: format(addWeeks(birth, 10), 'yyyy-MM-dd'), scheduledAge: "10 weeks" },
    { code: "OPV2", scheduledDate: format(addWeeks(birth, 10), 'yyyy-MM-dd'), scheduledAge: "10 weeks" },
    { code: "PCV2", scheduledDate: format(addWeeks(birth, 10), 'yyyy-MM-dd'), scheduledAge: "10 weeks" },
    { code: "ROTA2", scheduledDate: format(addWeeks(birth, 10), 'yyyy-MM-dd'), scheduledAge: "10 weeks" },
    // 14 weeks
    { code: "PENTA3", scheduledDate: format(addWeeks(birth, 14), 'yyyy-MM-dd'), scheduledAge: "14 weeks" },
    { code: "OPV3", scheduledDate: format(addWeeks(birth, 14), 'yyyy-MM-dd'), scheduledAge: "14 weeks" },
    { code: "PCV3", scheduledDate: format(addWeeks(birth, 14), 'yyyy-MM-dd'), scheduledAge: "14 weeks" },
    // 6 months
    { code: "MEASLES1", scheduledDate: format(addMonths(birth, 6), 'yyyy-MM-dd'), scheduledAge: "6 months" },
    { code: "YF", scheduledDate: format(addMonths(birth, 6), 'yyyy-MM-dd'), scheduledAge: "6 months" },
    { code: "VITA1", scheduledDate: format(addMonths(birth, 6), 'yyyy-MM-dd'), scheduledAge: "6 months" },
    // 9 months
    { code: "MEASLES2", scheduledDate: format(addMonths(birth, 9), 'yyyy-MM-dd'), scheduledAge: "9 months" },
    { code: "MEN", scheduledDate: format(addMonths(birth, 9), 'yyyy-MM-dd'), scheduledAge: "9 months" },
    // 18 months
    { code: "MEASLES3", scheduledDate: format(addMonths(birth, 18), 'yyyy-MM-dd'), scheduledAge: "18 months" },
    { code: "DTP_BOOSTER", scheduledDate: format(addMonths(birth, 18), 'yyyy-MM-dd'), scheduledAge: "18 months" },
  ];
}

// Calculate age from date of birth
export function getAgeInMonths(dob) {
  const birth = typeof dob === 'string' ? parseISO(dob) : dob;
  const now = new Date();
  const years = now.getFullYear() - birth.getFullYear();
  const months = now.getMonth() - birth.getMonth();
  return years * 12 + months;
}

export function getAgeDisplay(dob) {
  const months = getAgeInMonths(dob);
  if (months < 1) return `${differenceInDays(new Date(), parseISO(dob))} days`;
  if (months < 24) return `${months} month${months > 1 ? 's' : ''}`;
  const years = Math.floor(months / 12);
  const rem = months % 12;
  if (rem === 0) return `${years} year${years > 1 ? 's' : ''}`;
  return `${years}yr ${rem}mo`;
}

// Calculate weight status
export function getWeightStatus(weightKg, ageMonths, gender = 'male') {
  // Simplified WHO z-score calculation
  // These are approximate median weights for Ghana
  const medians = [3.3, 4.5, 5.6, 6.4, 7.0, 7.5, 7.9, 8.9, 9.6, 10.2, 10.9, 12.2, 14.3];
  const ageIndex = Math.min(Math.floor(ageMonths / 3), medians.length - 1);
  const median = medians[ageIndex];
  const ratio = weightKg / median;
  if (ratio < 0.8) return 'underweight';
  if (ratio > 1.3) return 'overweight';
  return 'normal';
}

// Risk level color
export function getRiskColor(level) {
  if (level === 'high') return 'text-red-600 bg-red-50 border-red-200';
  if (level === 'medium') return 'text-amber-600 bg-amber-50 border-amber-200';
  return 'text-green-600 bg-green-50 border-green-200';
}

// Severity color
export function getSeverityColor(severity) {
  if (severity === 'emergency') return 'text-red-600 bg-red-50 border-red-200';
  if (severity === 'urgent') return 'text-amber-600 bg-amber-50 border-amber-200';
  return 'text-blue-600 bg-blue-50 border-blue-200';
}

// Format date display
export function formatDate(dateStr) {
  if (!dateStr) return '';
  try {
    return format(parseISO(dateStr), 'MMM d, yyyy');
  } catch {
    return dateStr;
  }
}

export function formatDateShort(dateStr) {
  if (!dateStr) return '';
  try {
    return format(parseISO(dateStr), 'MMM d');
  } catch {
    return dateStr;
  }
}

// Days from now
export function daysFromNow(dateStr) {
  if (!dateStr) return null;
  try {
    return differenceInDays(parseISO(dateStr), new Date());
  } catch {
    return null;
  }
}

// Relative date display
export function getRelativeDateLabel(dateStr) {
  const days = daysFromNow(dateStr);
  if (days === null) return '';
  if (days < 0) return `${Math.abs(days)} days ago`;
  if (days === 0) return 'Today';
  if (days === 1) return 'Tomorrow';
  if (days < 7) return `In ${days} days`;
  if (days < 14) return 'Next week';
  if (days < 30) return `In ${Math.round(days / 7)} weeks`;
  return formatDate(dateStr);
}

// Generate avatar initials
export function getInitials(name) {
  if (!name) return '?';
  const parts = name.trim().split(' ');
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

// Generate placeholder avatar color
export function getAvatarColor(name) {
  const colors = [
    'bg-purple-500', 'bg-pink-500', 'bg-indigo-500',
    'bg-violet-500', 'bg-fuchsia-500', 'bg-rose-500'
  ];
  if (!name) return colors[0];
  const index = name.charCodeAt(0) % colors.length;
  return colors[index];
}
