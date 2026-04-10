import { v } from "convex/values";
import { query, mutation } from "./_generated/server";

// EPI vaccine names lookup
const VACCINE_NAMES: Record<string, string> = {
  BCG: "BCG",
  OPV0: "OPV (Birth dose)",
  HEPB_BIRTH: "Hepatitis B (Birth dose)",
  PENTA1: "Penta 1",
  OPV1: "OPV 1",
  PCV1: "PCV 1",
  ROTA1: "Rotavirus 1",
  PENTA2: "Penta 2",
  OPV2: "OPV 2",
  PCV2: "PCV 2",
  ROTA2: "Rotavirus 2",
  PENTA3: "Penta 3",
  OPV3: "OPV 3",
  PCV3: "PCV 3",
  MEASLES1: "Measles 1",
  YF: "Yellow Fever",
  VITA1: "Vitamin A (1st dose)",
  MEASLES2: "Measles 2",
  MEN: "Meningitis A",
  MEASLES3: "Measles 3 (Booster)",
  DTP_BOOSTER: "DTP Booster",
};

function addWeeks(dateStr: string, weeks: number): string {
  const date = new Date(dateStr);
  date.setDate(date.getDate() + weeks * 7);
  return date.toISOString().split('T')[0];
}

function addMonths(dateStr: string, months: number): string {
  const date = new Date(dateStr);
  date.setMonth(date.getMonth() + months);
  return date.toISOString().split('T')[0];
}

const SCHEDULE = [
  { code: "BCG", age: "Birth", offsetFn: (dob: string) => dob },
  { code: "OPV0", age: "Birth", offsetFn: (dob: string) => dob },
  { code: "HEPB_BIRTH", age: "Birth", offsetFn: (dob: string) => dob },
  { code: "PENTA1", age: "6 weeks", offsetFn: (dob: string) => addWeeks(dob, 6) },
  { code: "OPV1", age: "6 weeks", offsetFn: (dob: string) => addWeeks(dob, 6) },
  { code: "PCV1", age: "6 weeks", offsetFn: (dob: string) => addWeeks(dob, 6) },
  { code: "ROTA1", age: "6 weeks", offsetFn: (dob: string) => addWeeks(dob, 6) },
  { code: "PENTA2", age: "10 weeks", offsetFn: (dob: string) => addWeeks(dob, 10) },
  { code: "OPV2", age: "10 weeks", offsetFn: (dob: string) => addWeeks(dob, 10) },
  { code: "PCV2", age: "10 weeks", offsetFn: (dob: string) => addWeeks(dob, 10) },
  { code: "ROTA2", age: "10 weeks", offsetFn: (dob: string) => addWeeks(dob, 10) },
  { code: "PENTA3", age: "14 weeks", offsetFn: (dob: string) => addWeeks(dob, 14) },
  { code: "OPV3", age: "14 weeks", offsetFn: (dob: string) => addWeeks(dob, 14) },
  { code: "PCV3", age: "14 weeks", offsetFn: (dob: string) => addWeeks(dob, 14) },
  { code: "MEASLES1", age: "6 months", offsetFn: (dob: string) => addMonths(dob, 6) },
  { code: "YF", age: "6 months", offsetFn: (dob: string) => addMonths(dob, 6) },
  { code: "VITA1", age: "6 months", offsetFn: (dob: string) => addMonths(dob, 6) },
  { code: "MEASLES2", age: "9 months", offsetFn: (dob: string) => addMonths(dob, 9) },
  { code: "MEN", age: "9 months", offsetFn: (dob: string) => addMonths(dob, 9) },
  { code: "MEASLES3", age: "18 months", offsetFn: (dob: string) => addMonths(dob, 18) },
  { code: "DTP_BOOSTER", age: "18 months", offsetFn: (dob: string) => addMonths(dob, 18) },
];

export const getVaccinationsForChild = query({
  args: { childId: v.id("children") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("vaccinations")
      .filter(q => q.eq(q.field("childId"), args.childId))
      .collect();
  },
});

export const getUpcomingVaccinations = query({
  args: { childId: v.id("children") },
  handler: async (ctx, args) => {
    const today = new Date().toISOString().split('T')[0];
    const vaccinations = await ctx.db
      .query("vaccinations")
      .filter(q => q.eq(q.field("childId"), args.childId))
      .collect();

    return vaccinations
      .filter(v => v.status === "due" || (v.status === "upcoming" && v.scheduledDate >= today))
      .sort((a, b) => a.scheduledDate.localeCompare(b.scheduledDate))
      .slice(0, 5);
  },
});

export const createVaccinationSchedule = mutation({
  args: {
    childId: v.id("children"),
    dateOfBirth: v.string(),
  },
  handler: async (ctx, args) => {
    const today = new Date().toISOString().split('T')[0];
    const ids = [];

    for (const item of SCHEDULE) {
      const scheduledDate = item.offsetFn(args.dateOfBirth);
      const status = scheduledDate <= today ? "due" : "upcoming";

      const id = await ctx.db.insert("vaccinations", {
        childId: args.childId,
        vaccineName: VACCINE_NAMES[item.code] || item.code,
        vaccineCode: item.code,
        scheduledAge: item.age,
        scheduledDate,
        status,
        createdAt: Date.now(),
      });
      ids.push(id);
    }
    return ids;
  },
});

export const recordVaccination = mutation({
  args: {
    id: v.id("vaccinations"),
    administeredDate: v.string(),
    batchNumber: v.optional(v.string()),
    facility: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { id, ...fields } = args;
    const cleaned = Object.fromEntries(
      Object.entries(fields).filter(([, v]) => v !== undefined)
    );
    await ctx.db.patch(id, {
      ...cleaned,
      status: "completed",
    });
  },
});

export const markVaccinationMissed = mutation({
  args: { id: v.id("vaccinations") },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, { status: "missed" });
  },
});
