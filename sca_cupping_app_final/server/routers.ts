import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import {
  createCuppingSession,
  getCuppingSessionsByUser,
  getCuppingSessionById,
  updateCuppingSession,
  deleteCuppingSession,
  createDescriptiveAssessment,
  getDescriptiveAssessmentsBySession,
  updateDescriptiveAssessment,
  createAffectiveAssessment,
  getAffectiveAssessmentsBySession,
  updateAffectiveAssessment,
} from "./db";

export const appRouter = router({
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

  cupping: router({
    // Cupping Session operations
    createSession: protectedProcedure
      .input(z.object({
        evaluatorName: z.string(),
        date: z.string(),
        purpose: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        return createCuppingSession({
          userId: ctx.user.id,
          evaluatorName: input.evaluatorName,
          date: input.date,
          purpose: input.purpose,
        });
      }),

    listSessions: protectedProcedure
      .query(async ({ ctx }) => {
        return getCuppingSessionsByUser(ctx.user.id);
      }),

    getSession: protectedProcedure
      .input(z.object({ sessionId: z.number() }))
      .query(async ({ input }) => {
        return getCuppingSessionById(input.sessionId);
      }),

    updateSession: protectedProcedure
      .input(z.object({
        sessionId: z.number(),
        evaluatorName: z.string().optional(),
        date: z.string().optional(),
        purpose: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        return updateCuppingSession(input.sessionId, {
          evaluatorName: input.evaluatorName,
          date: input.date,
          purpose: input.purpose,
        });
      }),

    deleteSession: protectedProcedure
      .input(z.object({ sessionId: z.number() }))
      .mutation(async ({ input }) => {
        return deleteCuppingSession(input.sessionId);
      }),

    // Descriptive Assessment operations
    createDescriptiveAssessment: protectedProcedure
      .input(z.object({
        sessionId: z.number(),
        sampleNumber: z.string(),
        fragranceIntensity: z.number().optional(),
        aromaIntensity: z.number().optional(),
        flavorIntensity: z.number().optional(),
        aftertasteIntensity: z.number().optional(),
        acidityIntensity: z.number().optional(),
        sweetnessIntensity: z.number().optional(),
        mouthfeelIntensity: z.number().optional(),
        flavorDescriptors: z.string().optional(),
        aftertasteDescriptors: z.string().optional(),
        mainTastes: z.string().optional(),
        acidityType: z.string().optional(),
        mouthfeelDescriptors: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        return createDescriptiveAssessment(input);
      }),

    getDescriptiveAssessments: protectedProcedure
      .input(z.object({ sessionId: z.number() }))
      .query(async ({ input }) => {
        return getDescriptiveAssessmentsBySession(input.sessionId);
      }),

    updateDescriptiveAssessment: protectedProcedure
      .input(z.object({
        id: z.number(),
        sampleNumber: z.string().optional(),
        fragranceIntensity: z.number().optional(),
        aromaIntensity: z.number().optional(),
        flavorIntensity: z.number().optional(),
        aftertasteIntensity: z.number().optional(),
        acidityIntensity: z.number().optional(),
        sweetnessIntensity: z.number().optional(),
        mouthfeelIntensity: z.number().optional(),
        flavorDescriptors: z.string().optional(),
        aftertasteDescriptors: z.string().optional(),
        mainTastes: z.string().optional(),
        acidityType: z.string().optional(),
        mouthfeelDescriptors: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        return updateDescriptiveAssessment(id, data);
      }),

    // Affective Assessment operations
    createAffectiveAssessment: protectedProcedure
      .input(z.object({
        sessionId: z.number(),
        sampleNumber: z.string(),
        fragranceScore: z.number().optional(),
        aromaScore: z.number().optional(),
        flavorScore: z.number().optional(),
        aftertasteScore: z.number().optional(),
        acidityScore: z.number().optional(),
        sweetnessScore: z.number().optional(),
        mouthfeelScore: z.number().optional(),
        overallScore: z.number().optional(),
        nonUniformCups: z.number().default(0),
        defectiveCups: z.number().default(0),
        defectTypes: z.string().optional(),
        finalScore: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        return createAffectiveAssessment(input);
      }),

    getAffectiveAssessments: protectedProcedure
      .input(z.object({ sessionId: z.number() }))
      .query(async ({ input }) => {
        return getAffectiveAssessmentsBySession(input.sessionId);
      }),

    updateAffectiveAssessment: protectedProcedure
      .input(z.object({
        id: z.number(),
        sampleNumber: z.string().optional(),
        fragranceScore: z.number().optional(),
        aromaScore: z.number().optional(),
        flavorScore: z.number().optional(),
        aftertasteScore: z.number().optional(),
        acidityScore: z.number().optional(),
        sweetnessScore: z.number().optional(),
        mouthfeelScore: z.number().optional(),
        overallScore: z.number().optional(),
        nonUniformCups: z.number().optional(),
        defectiveCups: z.number().optional(),
        defectTypes: z.string().optional(),
        finalScore: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        return updateAffectiveAssessment(id, data);
      }),

    // Score calculation helper
    calculateFinalScore: publicProcedure
      .input(z.object({
        scores: z.array(z.number()).length(8),
        nonUniformCups: z.number().default(0),
        defectiveCups: z.number().default(0),
      }))
      .query(({ input }) => {
        const sum = input.scores.reduce((a, b) => a + b, 0);
        const finalScore = 0.65625 * sum + 52.75 - 2 * input.nonUniformCups - 4 * input.defectiveCups;
        return {
          finalScore: Math.round(finalScore * 100) / 100,
        };
      }),
  }),
});

export type AppRouter = typeof appRouter;
