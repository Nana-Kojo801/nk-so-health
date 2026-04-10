import { v } from "convex/values";
import { query, mutation } from "./_generated/server";

// WHO weight-for-age medians (approximate, for boys — use same for simplified calculation)
const WHO_MEDIANS: Record<number, number> = {
  0: 3.3, 1: 4.5, 2: 5.6, 3: 6.4, 4: 7.0, 5: 7.5, 6: 7.9,
  7: 8.4, 8: 8.7, 9: 8.9, 10: 9.2, 11: 9.4, 12: 9.6,
  15: 10.2, 18: 10.9, 21: 11.5, 24: 12.2, 36: 14.3
};

function getWeightStatus(weightKg: number, ageMonths: number): string {
  const keys = Object.keys(WHO_MEDIANS).map(Number).sort((a, b) => a - b);
  let closest = keys[0];
  for (const k of keys) {
    if (k <= ageMonths) closest = k;
  }
  const median = WHO_MEDIANS[closest] || 9.6;
  const ratio = weightKg / median;
  if (ratio < 0.8) return 'underweight';
  if (ratio > 1.2) return 'overweight';
  return 'normal';
}

export const getGrowthForChild = query({
  args: { childId: v.id("children") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("growthRecords")
      .filter(q => q.eq(q.field("childId"), args.childId))
      .collect();
  },
});

export const getLatestGrowth = query({
  args: { childId: v.id("children") },
  handler: async (ctx, args) => {
    const records = await ctx.db
      .query("growthRecords")
      .filter(q => q.eq(q.field("childId"), args.childId))
      .collect();

    if (records.length === 0) return null;
    return records.sort((a, b) => b.createdAt - a.createdAt)[0];
  },
});

export const addGrowthRecord = mutation({
  args: {
    childId: v.id("children"),
    date: v.string(),
    ageMonths: v.number(),
    weightKg: v.number(),
    heightCm: v.optional(v.number()),
    headCircumferenceCm: v.optional(v.number()),
    muacCm: v.optional(v.number()),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const weightStatus = getWeightStatus(args.weightKg, args.ageMonths);
    const nutritionAlert = weightStatus === 'underweight' || (args.muacCm !== undefined && args.muacCm < 12.5);

    const id = await ctx.db.insert("growthRecords", {
      ...args,
      weightStatus,
      nutritionAlert,
      createdAt: Date.now(),
    });
    return id;
  },
});
