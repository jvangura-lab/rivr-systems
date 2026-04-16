import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { invokeLLM } from "./_core/llm";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  contact: router({
    enhanceMessage: publicProcedure
      .input(z.object({ message: z.string().min(10).max(4000) }))
      .mutation(async ({ input }) => {
        const result = await invokeLLM({
          messages: [
            {
              role: "system",
              content:
                "You are a professional business writing assistant for RIVR Systems, a premium web design agency. " +
                "Your task is to enhance a prospective client's project description to be clearer, more detailed, and more professional. " +
                "Preserve ALL of the original intent, facts, and requirements — never add fictional details or change the scope. " +
                "Improve grammar, clarity, and structure. " +
                "Keep the tone direct and business-appropriate. " +
                "Return ONLY the enhanced message text with no preamble, no explanation, and no quotation marks.",
            },
            {
              role: "user",
              content: `Please enhance the following project description:\n\n${input.message}`,
            },
          ],
          maxTokens: 800,
        });

        const enhanced = result.choices[0]?.message?.content;
        if (typeof enhanced !== "string" || !enhanced.trim()) {
          throw new Error("Enhancement failed — no content returned");
        }

        return { enhanced: enhanced.trim() };
      }),
  }),
});

export type AppRouter = typeof appRouter;
