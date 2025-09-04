import { z } from "zod";

export const trainingSessionSchema = z.object({
  date: z.string().nonempty("Date is required"),
  weather: z.enum(["sunny", "cloudy", "rainy", "windy", "cold"]),
  temperature: z
    .number()
    .min(-20, "Temperature too low")
    .max(50, "Temperature too high"),
  helmet: z.string().min(2, "Helmet name too short"),
  jacket: z.string().optional().default(""),
  jersey: z.string().optional().default(""),
  shorts: z.string().optional().default(""),
  shoes: z.string().optional().default(""),
  gloves: z.string().optional().default(""),
  accessories: z.string().optional().default(""),
  notes: z.string().max(500, "Notes too long").nullable().optional(),
});

export type TrainingSessionInput = z.infer<typeof trainingSessionSchema>;
