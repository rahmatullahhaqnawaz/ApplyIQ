import { z } from "zod";

export const educationSchema = z.object({
  institution: z.string().default(""),
  degree: z.string().default(""),
  field: z.string().default(""),
  startYear: z.string().default(""),
  endYear: z.string().default(""),
});

export const experienceSchema = z.object({
  company: z.string().default(""),
  role: z.string().default(""),
  startDate: z.string().default(""),
  endDate: z.string().default(""),
  description: z.string().default(""),
});

export const projectSchema = z.object({
  name: z.string().default(""),
  description: z.string().default(""),
});

export const extractedProfileSchema = z.object({
  fullName: z.string().default(""),
  email: z.string().default(""),
  phone: z.string().default(""),
  location: z.string().default(""),
  professionalTitle: z.string().default(""),
  summary: z.string().default(""),
  education: z.array(educationSchema).default([]),
  experience: z.array(experienceSchema).default([]),
  skills: z.array(z.string()).default([]),
  projects: z.array(projectSchema).default([]),
  certifications: z.array(z.string()).default([]),
  languages: z.array(z.string()).default([]),
});

export type ExtractedProfileInput = z.infer<typeof extractedProfileSchema>;
