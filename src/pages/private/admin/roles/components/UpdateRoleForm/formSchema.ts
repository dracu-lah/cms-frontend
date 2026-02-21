import { z } from "zod";

export const updateRoleSchema = z.object({
  id: z.number(),
  code: z.string().min(1, "Code is required"),
  name: z.string().min(1, "Name is required"),
  active: z.boolean(),
  systemRole: z.boolean(),
});

export type UpdateRoleFormData = z.infer<typeof updateRoleSchema>;
