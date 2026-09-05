import { query } from "./_generated/server";

/**
 * All team members — for v1 the whole signed-in workspace is one team,
 * so every user is a member who can be assigned to-dos.
 */
export const listMembers = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("users").collect();
  },
});