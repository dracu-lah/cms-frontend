import { toast } from "sonner";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CreateRoleAPI, ListRolesAPI } from "@/services/api";
import useAuthStore from "@/store/useAuthStore";
import BasicFormField from "@/components/FormElements/BasicFormField";
import SwitchFormField from "@/components/FormElements/SwitchFormField";
import { createRoleSchema, CreateRoleFormData } from "./formSchema";
import { ResponsiveDialog } from "@/components/ResponsiveDialog";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import showErrorAlert from "@/utils/functions/showErrorAlert";
import { AxiosError } from "axios";

export const CreateRoleForm = () => {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();

  const form = useForm<CreateRoleFormData>({
    resolver: zodResolver(createRoleSchema) as any,
    defaultValues: {
      code: "",
      name: "",
      active: true,
      systemRole: false,
    },
  });

  const createMutation = useMutation({
    mutationFn: (data: CreateRoleFormData) =>
      CreateRoleAPI({
        code: data.code,
        name: data.name,
        active: data.active ?? true,
        systemRole: data.systemRole ?? false,
      }),
    onSuccess: () => {
      form.reset();
      queryClient.invalidateQueries({ queryKey: [ListRolesAPI.name] });
      toast.success("Role created successfully");
    },
    onError: (error: AxiosError) => {
      showErrorAlert(error.response?.data);
    },
  });

  function onSubmit(data: CreateRoleFormData) {
    createMutation.mutate(data);
  }

  return (
    <ResponsiveDialog
      open={isOpen}
      onOpenChange={setIsOpen}
      title="Create New Role"
      description="Define a new user role."
      trigger={
        <Button>
          <Plus className="mr-2 h-4 w-4" /> Add Role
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
              disabled={createMutation.isPending}
              className="w-full"
            >
              {createMutation.isPending ? "Saving..." : "Save Role"}
            </Button>
          </form>
        </Form>
      </div>
    </ResponsiveDialog>
  );
};
