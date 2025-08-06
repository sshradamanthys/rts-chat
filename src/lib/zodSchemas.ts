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
