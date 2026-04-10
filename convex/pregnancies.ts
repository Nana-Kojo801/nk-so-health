import { v } from "convex/values";
import { query, mutation } from "./_generated/server";

// Helper: calculate EDD from LMP (Naegele's rule: LMP + 280 days)
function calculateEDD(lmpDate: string): string {
  const lmp = new Date(lmpDate);
  const edd = new Date(lmp.getTime() + 280 * 24 * 60 * 60 * 1000);
  return edd.toISOString().split('T')[0];
}

export const getActivePregnancy = query({
  args: { motherId: v.id("mothers") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("pregnancies")
      .filter(q => q.and(
        q.eq(q.field("motherId"), args.motherId),
        q.eq(q.field("isActive"), true)
      ))
      .first();
  },
});

export const createPregnancy = mutation({
  args: {
    motherId: v.id("mothers"),
    lmpDate: v.string(),
    gestationalAge: v.number(),
    gravida: v.number(),
    parity: v.number(),
    riskLevel: v.string(),
    bloodGroup: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const edd = calculateEDD(args.lmpDate);

    // Deactivate any existing active pregnancy
    const existing = await ctx.db
      .query("pregnancies")
      .filter(q => q.and(
        q.eq(q.field("motherId"), args.motherId),
        q.eq(q.field("isActive"), true)
      ))
      .first();

    if (existing) {
      await ctx.db.patch(existing._id, { isActive: false });
    }

    const id = await ctx.db.insert("pregnancies", {
      ...args,
      edd,
      parity: args.parity,
      isActive: true,
      createdAt: Date.now(),
    });
    return id;
  },
});

export const updateRiskLevel = mutation({
  args: {
    id: v.id("pregnancies"),
    riskLevel: v.string(),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, { riskLevel: args.riskLevel });
  },
});

export const markDelivered = mutation({
  args: {
    id: v.id("pregnancies"),
    deliveryDate: v.string(),
    deliveryLocation: v.optional(v.string()),
    deliveryOutcome: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { id, ...fields } = args;
    await ctx.db.patch(id, {
      ...fields,
      isActive: false,
    });
  },
});
