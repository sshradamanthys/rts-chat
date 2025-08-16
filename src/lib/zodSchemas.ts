import { z } from "zod";
export const loginZodSchema = z.object({
  email: z.string().trim().pipe(z.email("Invalid email address")),
  password: z.string().min(6, "Password must be at least 6 characters long"),
});

export type LoginZodSchemaType = z.infer<typeof loginZodSchema>;

export const registerZodSchema = z
  .object({
    email: z.string().trim().pipe(z.email("Invalid email address")),
    password: z.string().min(6, "Password must be at least 6 characters long"),
    displayName: z
      .string()
      .min(3, "Display name must be at least 3 characters long")
      .max(20, "Display name must be at most 20 characters long"),
    confirmPassword: z
      .string()
      .min(6, "Password must be at least 6 characters long"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type RegisterZodSchemaType = z.infer<typeof registerZodSchema>;

export const profileZodSchema = z.object({
  displayName: z
    .string()
    .min(1, "Display name is required")
    .max(50, "Display name must be at most 50 characters long"),
  photoURL: z.union([z.url("Invalid URL format"), z.literal("")]).optional(),
});

export type ProfileZodSchemaType = z.infer<typeof profileZodSchema>;

export const taskZodSchema = z.object({
  title: z
    .string()
    .min(3, "Title must be at least 3 characters long")
    .max(50, "Title must be at most 50 characters long"),
  description: z
    .string()
    .max(200, "Description must be at most 200 characters long")
    .optional(),
});

export type TaskZodSchemaType = z.infer<typeof taskZodSchema>;

export const messageZodSchema = z.object({
  text: z
    .string()
    .min(1, "Message is required")
    .max(500, "Message must be at most 500 characters long"),
});

export type MessageZodSchemaType = z.infer<typeof messageZodSchema>;
