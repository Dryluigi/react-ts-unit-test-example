import { useState } from "react";
import { motion } from "framer-motion";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { LoginValues } from "../schemas/LoginSchema";
import LoginForm from "../partials/LoginForm";
import { toast } from "sonner";
import { Check } from "lucide-react";
import { useAuthStore } from "../core/authProvider";

export default function LoginPage() {
  const isLoggingIn = useAuthStore((state) => state.isLoggingIn);
  const login = useAuthStore((state) => state.login);

  const onSubmit = async (values: LoginValues) => {
    const res = await login(values.username, values.password);

    toast("Login sukses", {
      description: "Silakan gunakan dengan bijak.",
      icon: <Check />,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted grid place-items-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="shadow-xl border-border/60">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl">Welcome back</CardTitle>
            <CardDescription>
              Sign in to continue to your dashboard.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <LoginForm onSubmit={onSubmit} isSubmitting={isLoggingIn} />
          </CardContent>

          <CardFooter className="justify-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <a href="#" className="ml-1 text-primary hover:underline">
              Create one
            </a>
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  );
}
