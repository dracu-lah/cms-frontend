import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import showErrorAlert from "@/utils/functions/showErrorAlert";
import {
  MutationFunction,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { TrashIcon } from "lucide-react";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { AxiosError } from "axios";

type DeleteDialogProps = {
  id: number | string;
  setModal?: (value: boolean) => void;
  api: MutationFunction;
  redirect?: string;
  disabled?: boolean;
  invalidate: string[];
};
export function DeleteDialog({
  id,
  setModal,
  api,
  redirect,
  invalidate = [],
  disabled = false,
}: DeleteDialogProps) {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const mutation = useMutation({
    mutationFn: api,
    onSuccess: () => {
      if (redirect) navigate(redirect);
      if (setModal) setModal(false);
      toast.success("Deleted Successfully");
      queryClient.invalidateQueries({ queryKey: invalidate });
    },
    onError: (error: AxiosError) => {
      showErrorAlert(error.response?.data);
    },
  });
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive" disabled={disabled}>
          <TrashIcon className="text-slate-200" />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete the
            content.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            className="bg-destructive text-white duration-300 hover:bg-destructive/80"
            onClick={() => mutation.mutate(id)}
          >
            Continue
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
