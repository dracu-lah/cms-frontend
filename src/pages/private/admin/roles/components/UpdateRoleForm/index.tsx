import { toast } from "sonner";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Pencil } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { UpdateRoleAPI, ListRolesAPI } from "@/services/api";
import useAuthStore from "@/store/useAuthStore";
import BasicFormField from "@/components/FormElements/BasicFormField";
import SwitchFormField from "@/components/FormElements/SwitchFormField";
import { updateRoleSchema, UpdateRoleFormData } from "./formSchema";
import { ResponsiveDialog } from "@/components/ResponsiveDialog";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { Role } from "@/services/types";
import showErrorAlert from "@/utils/functions/showErrorAlert";
import { AxiosError } from "axios";

interface UpdateRoleFormProps {
  role: Role;
}

export const UpdateRoleForm = ({ role }: UpdateRoleFormProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();

  const form = useForm<UpdateRoleFormData>({
    resolver: zodResolver(updateRoleSchema) as any,
    defaultValues: {
      id: role.id,
      code: role.code,
      name: role.name,
      active: role.active,
      systemRole: role.systemRole,
    },
  });

  useEffect(() => {
    if (role) {
      form.reset({
        id: role.id,
        code: role.code,
        name: role.name,
        active: role.active,
        systemRole: role.systemRole,
      });
    }
  }, [role, form]);

  const updateMutation = useMutation({
    mutationFn: (data: UpdateRoleFormData) =>
      UpdateRoleAPI(data.id, {
        code: data.code,
        name: data.name,
        active: data.active,
        systemRole: data.systemRole,
      }),
    onSuccess: () => {
      setIsOpen(false);
      queryClient.invalidateQueries({ queryKey: [ListRolesAPI.name] });
      toast.success("Role updated successfully");
    },
    onError: (error: AxiosError) => {
      showErrorAlert(error.response?.data);
    },
  });

  function onSubmit(data: UpdateRoleFormData) {
    updateMutation.mutate(data);
  }

  return (
    <ResponsiveDialog
      open={isOpen}
      onOpenChange={setIsOpen}
      title="Update Role"
      description="Update role details."
      trigger={
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <Pencil className="h-4 w-4" />
        </Button>
      }
    >
      <div className="mt-4">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-4 px-4 md:px-0"
          >
            <BasicFormField
              name="code"
              label="Role Code"
              placeholder="e.g. ADMIN"
            />
            <BasicFormField
              name="name"
              label="Role Name"
              placeholder="e.g. Administrator"
            />
            <SwitchFormField name="active" label="Active" />

            <Button
              type="submit"
              disabled={updateMutation.isPending}
              className="w-full"
            >
              {updateMutation.isPending ? "Updating..." : "Update Role"}
            </Button>
          </form>
        </Form>
      </div>
    </ResponsiveDialog>
  );
};
