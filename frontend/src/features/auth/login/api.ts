import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authService } from "../auth.service";

export function useLogin() {
  const router = useRouter();

  return useMutation({
    mutationFn: authService.login,
    onSuccess: ({ accessToken }) => {
      sessionStorage.setItem("access_token", accessToken);
      router.push("/dashboard");
    },
    onError: (err: { message?: string }) => {
      toast.error(err?.message ?? "Credenciais inválidas.");
    },
  });
}
