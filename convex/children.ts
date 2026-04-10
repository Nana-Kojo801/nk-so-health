import { v } from "convex/values";
import { query, mutation } from "./_generated/server";

export const getChildrenForMother = query({
  args: { motherId: v.id("mothers") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("children")
      .filter(q => q.and(
        q.eq(q.field("motherId"), args.motherId),
        q.eq(q.field("isActive"), true)
      ))
      .collect();
  },
});

export const getChild = query({
  args: { id: v.id("children") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const createChild = mutation({
  args: {
    motherId: v.id("mothers"),
    name: v.string(),
    dateOfBirth: v.string(),
    gender: v.string(),
    birthWeight: v.optional(v.number()),
    birthLength: v.optional(v.number()),
    birthFacility: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const id = await ctx.db.insert("children", {
      ...args,
      isActive: true,
      createdAt: Date.now(),
    });
    return id;
  },
});

export const updateChild = mutation({
  args: {
    id: v.id("children"),
    name: v.optional(v.string()),
    dateOfBirth: v.optional(v.string()),
    gender: v.optional(v.string()),
    birthWeight: v.optional(v.number()),
    birthLength: v.optional(v.number()),
    birthFacility: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { id, ...fields } = args;
    const cleaned = Object.fromEntries(
      Object.entries(fields).filter(([, v]) => v !== undefined)
    );
    await ctx.db.patch(id, cleaned);
  },
});
