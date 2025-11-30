// labourSchema.ts
import { z } from "zod";

export const labourSchema = z.object({
  full_name: z.string().min(1).max(100),
  phone_number: z.string().min(1).max(20),
  profession: z.string().min(1).max(50),
  bio: z.string().optional().nullable().or(z.literal("")),
  image: z.any().optional().nullable(),
  skills: z
    .array(
      z.object({
        skill: z.string().min(1, "Skill cannot be empty"),
      })
    )
    .min(1, "At least one skill is required"),
});

export type LabourFormData = z.infer<typeof labourSchema>;
