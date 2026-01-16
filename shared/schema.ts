import { z } from "zod";

export const nationSchema = z.enum(["domestic", "export"]);
export type Nation = z.infer<typeof nationSchema>;

export const radarModelSchema = z.object({
  id: z.string(),
  month: z.string(),
  nation: nationSchema,
  rank: z.number(),
  prevRank: z.number().nullable(),
  modelName: z.string(),
  brandName: z.string(),
  sales: z.number(),
  prevSales: z.number(),
  momAbs: z.number(),
  momPct: z.number(),
  rankChange: z.number().nullable(),
  score: z.number(),
  danawaLink: z.string(),
  isNew: z.boolean(),
});

export type RadarModel = z.infer<typeof radarModelSchema>;

export const radarQuerySchema = z.object({
  month: z.string().optional(),
  nation: nationSchema.optional(),
  minSales: z.number().optional(),
  excludeNew: z.boolean().optional(),
});

export type RadarQuery = z.infer<typeof radarQuerySchema>;

export const radarResponseSchema = z.object({
  month: z.string(),
  nation: nationSchema,
  models: z.array(radarModelSchema),
  availableMonths: z.array(z.string()),
});

export type RadarResponse = z.infer<typeof radarResponseSchema>;

export const users = {} as any;
export const insertUserSchema = z.object({
  username: z.string(),
  password: z.string(),
});
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = { id: string; username: string; password: string };
