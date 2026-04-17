import { getSessionCookieOptions } from "./_core/cookies";
import { COOKIE_NAME } from "@shared/const";
import { invokeLLM } from "./_core/llm";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { CHATBOT_SYSTEM_PROMPT, CHATBOT_KNOWLEDGE_BASE } from "./chatbot-knowledge-base";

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
    submit: publicProcedure
      .input(
        z.object({
          name: z.string().min(2).max(100),
          email: z.string().email(),
          company: z.string().max(100).optional().default(""),
          projectType: z.string().min(1),
          budget: z.string().min(1),
          message: z.string().min(10).max(4000),
        })
      )
      .mutation(async ({ input }) => {
        const FORMSPREE_URL = "https://formspree.io/f/mpqovyvp";
        
        try {
          const res = await fetch(FORMSPREE_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              name: input.name,
              email: input.email,
              company: input.company || "(not provided)",
              projectType: input.projectType,
              budget: input.budget,
              message: input.message,
            }),
          });

          if (!res.ok) {
            throw new Error("Formspree submission failed");
          }

          return { success: true, message: "Inquiry received" };
        } catch (error) {
          throw new Error("Failed to process inquiry. Please try again.");
        }
      }),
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

  chatbot: router({
    chat: publicProcedure
      .input(
        z.object({
          messages: z.array(
            z.object({
              role: z.enum(["system", "user", "assistant"]),
              content: z.string(),
            })
          ),
        })
      )
      .mutation(async ({ input }) => {
        // Build the knowledge base context
        const knowledgeBaseContext = `
KNOWLEDGE BASE - RIVR Systems Information:

Company: ${CHATBOT_KNOWLEDGE_BASE.company.name}
Tagline: ${CHATBOT_KNOWLEDGE_BASE.company.tagline}
Mission: ${CHATBOT_KNOWLEDGE_BASE.company.mission}
Location: ${CHATBOT_KNOWLEDGE_BASE.company.location}
Contact: ${CHATBOT_KNOWLEDGE_BASE.company.contactEmail}
Response Time: ${CHATBOT_KNOWLEDGE_BASE.company.responseTime}
Team: ${CHATBOT_KNOWLEDGE_BASE.company.team}

Core Principles:
${CHATBOT_KNOWLEDGE_BASE.corePrinciples.map((p, i) => `${i + 1}. ${p}`).join("\n")}

Services:
${Object.values(CHATBOT_KNOWLEDGE_BASE.services)
  .map(
    (s) =>
      `- ${s.name}: ${s.description}\n  Deliverables: ${s.deliverables.join(", ")}`
  )
  .join("\n")}

Pricing Packages:
${Object.values(CHATBOT_KNOWLEDGE_BASE.pricing)
  .map(
    (p) => {
      const excludesText = "excludes" in p && p.excludes ? `\nExcludes: ${p.excludes.join(", ")}` : "";
      const badgeText = "badge" in p && p.badge ? `(${p.badge})` : "";
      return `${p.name} ${badgeText}: ${p.price} ${p.unit}\n${p.description}\nIncludes: ${p.includes.join(", ")}${excludesText}`;
    }
  )
  .join("\n\n")}

Add-Ons:
${CHATBOT_KNOWLEDGE_BASE.addOns.map((a) => `- ${a.name} (${a.price}): ${a.description}`).join("\n")}

Process:
${Object.values(CHATBOT_KNOWLEDGE_BASE.process)
  .map((p) => `${p.name}: ${p.description}`)
  .join("\n")}

FAQ:
${CHATBOT_KNOWLEDGE_BASE.faq.map((f) => `Q: ${f.question}\nA: ${f.answer}`).join("\n\n")}

Contact Information:
Email: ${CHATBOT_KNOWLEDGE_BASE.contactInfo.email}
Location: ${CHATBOT_KNOWLEDGE_BASE.contactInfo.location}
Response Time: ${CHATBOT_KNOWLEDGE_BASE.contactInfo.responseTime}
Project Types: ${CHATBOT_KNOWLEDGE_BASE.contactInfo.projectTypes.join(", ")}
Budget Ranges: ${CHATBOT_KNOWLEDGE_BASE.contactInfo.budgetRanges.join(", ")}
`;

        // Combine system prompt with knowledge base
        const systemMessage = `${CHATBOT_SYSTEM_PROMPT}\n\n${knowledgeBaseContext}`;

        // Invoke the LLM with the user's messages
        const result = await invokeLLM({
          messages: [
            { role: "system", content: systemMessage },
            ...input.messages.filter((m) => m.role !== "system"),
          ],
          maxTokens: 1000,
        });

        const response = result.choices[0]?.message?.content;
        if (typeof response !== "string" || !response.trim()) {
          throw new Error("Chatbot response failed — no content returned");
        }

        return { response: response.trim() };
      }),
  }),
});

export type AppRouter = typeof appRouter;
