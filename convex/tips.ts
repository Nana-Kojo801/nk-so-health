import { v } from "convex/values";
import { query, mutation } from "./_generated/server";

export const getTipsForWeek = query({
  args: { week: v.number() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("healthTips")
      .filter(q => q.eq(q.field("week"), args.week))
      .collect();
  },
});

export const getAllTips = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("healthTips").collect();
  },
});

export const createTip = mutation({
  args: {
    week: v.number(),
    category: v.string(),
    titleEn: v.string(),
    titleTwi: v.string(),
    contentEn: v.string(),
    contentTwi: v.string(),
    isAudio: v.boolean(),
  },
  handler: async (ctx, args) => {
    const id = await ctx.db.insert("healthTips", {
      ...args,
      createdAt: Date.now(),
    });
    return id;
  },
});
