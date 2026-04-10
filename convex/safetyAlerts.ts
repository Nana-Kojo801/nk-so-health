import { v } from "convex/values";
import { query, mutation } from "./_generated/server";

const EMERGENCY_SYMPTOMS = ['heavy_bleeding', 'no_fetal_movement', 'convulsions', 'loss_of_consciousness'];
const URGENT_SYMPTOMS = ['severe_headache_swelling', 'high_fever', 'severe_abdominal_pain', 'difficulty_breathing', 'blurred_vision'];

function assessSeverity(symptoms: string[]): string {
  for (const s of symptoms) {
    if (EMERGENCY_SYMPTOMS.includes(s)) return 'emergency';
  }
  for (const s of symptoms) {
    if (URGENT_SYMPTOMS.includes(s)) return 'urgent';
  }
  return 'monitor';
}

export const createAlert = mutation({
  args: {
    motherId: v.id("mothers"),
    pregnancyId: v.id("pregnancies"),
    symptoms: v.array(v.string()),
    notifiedCHW: v.optional(v.boolean()),
    notifiedFamily: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const severity = assessSeverity(args.symptoms);
    const id = await ctx.db.insert("dangerAlerts", {
      motherId: args.motherId,
      pregnancyId: args.pregnancyId,
      symptoms: args.symptoms,
      severity,
      timestamp: Date.now(),
      resolved: false,
      notifiedCHW: args.notifiedCHW ?? false,
      notifiedFamily: args.notifiedFamily ?? false,
    });
    return { id, severity };
  },
});

export const getActiveAlerts = query({
  args: { motherId: v.id("mothers") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("dangerAlerts")
      .filter(q => q.and(
        q.eq(q.field("motherId"), args.motherId),
        q.eq(q.field("resolved"), false)
      ))
      .collect();
  },
});

export const resolveAlert = mutation({
  args: {
    id: v.id("dangerAlerts"),
    actionTaken: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, {
      resolved: true,
      resolvedAt: Date.now(),
      actionTaken: args.actionTaken,
    });
  },
});
