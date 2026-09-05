import { getAuthUserId } from "@convex-dev/auth/server";
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

const MAX_TEXT_LENGTH = 500;

/** All shared team to-dos, newest first, enriched with assignee/creator. */
export const list = query({
  args: {},
  handler: async (ctx) => {
    const todos = await ctx.db
      .query("todos")
      .withIndex("by_created")
      .order("desc")
      .collect();

    return Promise.all(
      todos.map(async (todo) => ({
        ...todo,
        assignee: todo.assigneeId ? await ctx.db.get(todo.assigneeId) : null,
        creator: await ctx.db.get(todo.createdBy),
      })),
    );
  },
});

/** Create a shared to-do. Optionally assign it to a team member. */
export const add = mutation({
  args: {
    text: v.string(),
    assigneeId: v.optional(v.id("users")),
  },
  handler: async (ctx, { text, assigneeId }) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) {
      throw new Error("Not signed in");
    }

    const trimmed = text.trim();
    if (trimmed.length === 0) {
      throw new Error("Task text is required");
    }
    if (trimmed.length > MAX_TEXT_LENGTH) {
      throw new Error(`Task text must be under ${MAX_TEXT_LENGTH} characters`);
    }
    if (assigneeId !== undefined && (await ctx.db.get(assigneeId)) === null) {
      throw new Error("Assignee is not a team member");
    }

    await ctx.db.insert("todos", {
      text: trimmed,
      completed: false,
      createdBy: userId,
      assigneeId,
      createdAt: Date.now(),
    });
  },
});

/** Mark a to-do done or back to open. */
export const toggle = mutation({
  args: { id: v.id("todos") },
  handler: async (ctx, { id }) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) {
      throw new Error("Not signed in");
    }

    const todo = await ctx.db.get(id);
    if (todo === null) {
      throw new Error("To-do not found");
    }

    await ctx.db.patch(id, {
      completed: !todo.completed,
      completedAt: todo.completed ? undefined : Date.now(),
    });
  },
});

/** Assign (or unassign) a to-do to a team member. */
export const assign = mutation({
  args: {
    id: v.id("todos"),
    assigneeId: v.optional(v.id("users")),
  },
  handler: async (ctx, { id, assigneeId }) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) {
      throw new Error("Not signed in");
    }

    const todo = await ctx.db.get(id);
    if (todo === null) {
      throw new Error("To-do not found");
    }
    if (assigneeId !== undefined && (await ctx.db.get(assigneeId)) === null) {
      throw new Error("Assignee is not a team member");
    }

    await ctx.db.patch(id, { assigneeId });
  },
});

/** Remove a to-do from the shared board. */
export const remove = mutation({
  args: { id: v.id("todos") },
  handler: async (ctx, { id }) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) {
      throw new Error("Not signed in");
    }

    const todo = await ctx.db.get(id);
    if (todo === null) {
      throw new Error("To-do not found");
    }

    await ctx.db.delete(id);
  },
});