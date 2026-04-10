import { v } from "convex/values";
import { query, mutation } from "./_generated/server";

export const getCHW = query({
  args: { id: v.id("chws") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const getAssignedMothers = query({
  args: { chwId: v.id("chws") },
  handler: async (ctx, args) => {
    const chw = await ctx.db.get(args.chwId);
    if (!chw) return [];

    const mothers = await Promise.all(
      chw.assignedMothers.map(id => ctx.db.get(id))
    );

    const result = [];
    for (const mother of mothers) {
      if (!mother) continue;
      const pregnancy = await ctx.db
        .query("pregnancies")
        .filter(q => q.and(
          q.eq(q.field("motherId"), mother._id),
          q.eq(q.field("isActive"), true)
        ))
        .first();

      const activeAlerts = await ctx.db
        .query("dangerAlerts")
        .filter(q => q.and(
          q.eq(q.field("motherId"), mother._id),
          q.eq(q.field("resolved"), false)
        ))
        .collect();

      const upcomingVisit = pregnancy ? await ctx.db
        .query("antenatalVisits")
        .filter(q => q.and(
          q.eq(q.field("pregnancyId"), pregnancy._id),
          q.eq(q.field("status"), "scheduled")
        ))
        .first() : null;

      result.push({
        mother,
        pregnancy,
        activeAlerts,
        upcomingVisit,
      });
    }

    return result;
  },
});

export const assignMotherToCHW = mutation({
  args: {
    chwId: v.id("chws"),
    motherId: v.id("mothers"),
  },
  handler: async (ctx, args) => {
    const chw = await ctx.db.get(args.chwId);
    if (!chw) throw new Error("CHW not found");

    if (!chw.assignedMothers.includes(args.motherId)) {
      await ctx.db.patch(args.chwId, {
        assignedMothers: [...chw.assignedMothers, args.motherId],
      });
    }

    await ctx.db
      .query("mothers")
      .filter(q => q.eq(q.field("_id"), args.motherId))
      .first()
      .then(async mother => {
        if (mother) {
          await ctx.db.patch(args.motherId, { chwId: args.chwId });
        }
      });
  },
});

export const logHomeVisit = mutation({
  args: {
    chwId: v.id("chws"),
    motherId: v.id("mothers"),
    notes: v.string(),
  },
  handler: async (ctx, args) => {
    // In production: insert a home visit record table
    // For now: return success
    return { success: true, timestamp: Date.now() };
  },
});

export const createCHW = mutation({
  args: {
    name: v.string(),
    phone: v.string(),
    region: v.string(),
    district: v.string(),
    community: v.string(),
    facilityName: v.string(),
  },
  handler: async (ctx, args) => {
    const id = await ctx.db.insert("chws", {
      ...args,
      assignedMothers: [],
      createdAt: Date.now(),
    });
    return id;
  },
});
