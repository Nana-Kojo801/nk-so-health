import { v } from "convex/values";
import { query, mutation } from "./_generated/server";

export const getMother = query({
  args: { id: v.id("mothers") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const getAllMothers = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("mothers").order("desc").collect();
  },
});

export const createMother = mutation({
  args: {
    name: v.string(),
    phone: v.string(),
    age: v.number(),
    region: v.string(),
    district: v.string(),
    community: v.string(),
    language: v.string(),
    nhisNumber: v.optional(v.string()),
    emergencyContact: v.object({
      name: v.string(),
      phone: v.string(),
      relationship: v.string(),
    }),
    chwId: v.optional(v.id("chws")),
  },
  handler: async (ctx, args) => {
    const id = await ctx.db.insert("mothers", {
      ...args,
      createdAt: Date.now(),
    });
    return id;
  },
});

export const updateMother = mutation({
  args: {
    id: v.id("mothers"),
    name: v.optional(v.string()),
    phone: v.optional(v.string()),
    age: v.optional(v.number()),
    region: v.optional(v.string()),
    district: v.optional(v.string()),
    community: v.optional(v.string()),
    language: v.optional(v.string()),
    nhisNumber: v.optional(v.string()),
    emergencyContact: v.optional(v.object({
      name: v.string(),
      phone: v.string(),
      relationship: v.string(),
    })),
    chwId: v.optional(v.id("chws")),
  },
  handler: async (ctx, args) => {
    const { id, ...fields } = args;
    const cleaned = Object.fromEntries(
      Object.entries(fields).filter(([, v]) => v !== undefined)
    );
    await ctx.db.patch(id, cleaned);
    return id;
  },
});
