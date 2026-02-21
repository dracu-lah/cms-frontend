import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { LoginUserAPI } from "@/services/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Eye, EyeOff, LoaderIcon } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { testUsername, testPassword } from "@/utils/constants";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router";
import routePath from "@/router/routePath";
import useAuthStore from "@/store/useAuthStore";
import Logo from "@/components/Header/Logo";
import { AxiosError } from "axios";

// Define the form schema with Zod
const loginFormSchema = z.object({
  username: z.string().min(1, "Please enter a valid username"),
  password: z
    .string()
    .min(1, "Password is required")
    .min(4, "Password must be at least 8 characters"),
});

// Infer TypeScript type from Zod schema
type LoginFormData = z.infer<typeof loginFormSchema>;

const LoginPage: React.FC = () => {
  const { setToken } = useAuthStore();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const defaultValues: LoginFormData = {
    username: testUsername,
    password: testPassword,
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<LoginFormData>({
    defaultValues,
    resolver: zodResolver(loginFormSchema),
  });

  const loginMutation = useMutation({
    mutationFn: LoginUserAPI,
    onSuccess: ({ data }) => {
      setToken({
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
        data: {
          username: data.username,
        },
      });
      navigate(routePath.dashboard);
    },
    onError: (error: AxiosError<{ message?: string }>) => {
      setError("root.serverError", {
        type: error.name,
        message: error.response?.data?.message,
      });
    },
  });

  const onSubmit = (data: LoginFormData) => {
    queryClient.invalidateQueries();

    loginMutation.mutate({
      username: data.username,
      password: data.password,
    });
  };

  return (
    <Card className="m-auto my-40 w-[350px]">
      <CardHeader>
        <CardTitle className="flex justify-center">
          <Logo />
        </CardTitle>
      </CardHeader>
      <form onSubmit={handleSubmit(onSubmit)}>
        <CardContent className="px-4">
          <div className="grid w-full items-center gap-4">
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                type="username"
                placeholder="Enter your username"
                {...register("username")}
                className={errors.username ? "border-destructive" : ""}
              />
              {errors.username && (
                <span className="form-error text-destructive text-sm mt-1">
                  {errors.username.message}
                </span>
              )}
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  {...register("password")}
                  className={errors.password ? "border-destructive" : ""}
                />
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </Button>
                {errors.password && (
                  <span className="form-error text-destructive text-sm mt-1">
                    {errors.password.message}
                  </span>
                )}
              </div>
            </div>
          </div>
          {errors.root && (
            <span className="text-destructive text-sm">
              {errors.root.serverError.message}
            </span>
          )}
        </CardContent>
        <CardFooter>
          <Button
            className="w-full mt-4"
            type="submit"
            disabled={loginMutation.isPending}
          >
            {loginMutation.isPending ? (
              <LoaderIcon className="animate-spin h-4 w-4" />
            ) : (
              "Login"
            )}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
};

export default LoginPage;
