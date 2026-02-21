import { z } from "zod";

export const createRoleSchema = z.object({
  code: z.string().min(1, "Code is required"),
  name: z.string().min(1, "Name is required"),
  active: z.boolean().default(true),
  systemRole: z.boolean().default(false),
});

export type CreateRoleFormData = z.infer<typeof createRoleSchema>;
