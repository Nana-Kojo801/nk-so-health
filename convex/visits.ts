import { v } from "convex/values";
import { query, mutation } from "./_generated/server";

// ANC visit schedule relative to LMP
const VISIT_WEEKS = [12, 16, 20, 24, 28, 32, 36, 38];

function addWeeks(dateStr: string, weeks: number): string {
  const date = new Date(dateStr);
  date.setDate(date.getDate() + weeks * 7);
  return date.toISOString().split('T')[0];
}

export const getVisitsForPregnancy = query({
  args: { pregnancyId: v.id("pregnancies") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("antenatalVisits")
      .filter(q => q.eq(q.field("pregnancyId"), args.pregnancyId))
      .collect();
  },
});

export const getUpcomingVisit = query({
  args: { pregnancyId: v.id("pregnancies") },
  handler: async (ctx, args) => {
    const today = new Date().toISOString().split('T')[0];
    const visits = await ctx.db
      .query("antenatalVisits")
      .filter(q => q.and(
        q.eq(q.field("pregnancyId"), args.pregnancyId),
        q.eq(q.field("status"), "scheduled")
      ))
      .collect();

    return visits
      .filter(v => v.scheduledDate >= today)
      .sort((a, b) => a.scheduledDate.localeCompare(b.scheduledDate))[0] || null;
  },
});

export const getMissedVisits = query({
  args: { pregnancyId: v.id("pregnancies") },
  handler: async (ctx, args) => {
    const today = new Date().toISOString().split('T')[0];
    return await ctx.db
      .query("antenatalVisits")
      .filter(q => q.and(
        q.eq(q.field("pregnancyId"), args.pregnancyId),
        q.eq(q.field("status"), "missed")
      ))
      .collect();
  },
});

export const createVisitSchedule = mutation({
  args: {
    pregnancyId: v.id("pregnancies"),
    motherId: v.id("mothers"),
    lmpDate: v.string(),
  },
  handler: async (ctx, args) => {
    const ids = [];
    for (let i = 0; i < VISIT_WEEKS.length; i++) {
      const week = VISIT_WEEKS[i];
      const scheduledDate = addWeeks(args.lmpDate, week);
      const id = await ctx.db.insert("antenatalVisits", {
        pregnancyId: args.pregnancyId,
        motherId: args.motherId,
        visitNumber: i + 1,
        scheduledDate,
        status: "scheduled",
        gestationalWeek: week,
        medications: [],
        createdAt: Date.now(),
      });
      ids.push(id);
    }
    return ids;
  },
});

export const recordVisit = mutation({
  args: {
    id: v.id("antenatalVisits"),
    actualDate: v.string(),
    weight: v.optional(v.number()),
    bloodPressureSys: v.optional(v.number()),
    bloodPressureDia: v.optional(v.number()),
    fundalHeight: v.optional(v.number()),
    fetalHeartRate: v.optional(v.number()),
    urineProtein: v.optional(v.string()),
    haemoglobin: v.optional(v.number()),
    medications: v.array(v.string()),
    notes: v.optional(v.string()),
    chwId: v.optional(v.id("chws")),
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

export const markVisitMissed = mutation({
  args: { id: v.id("antenatalVisits") },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, { status: "missed" });
  },
});
