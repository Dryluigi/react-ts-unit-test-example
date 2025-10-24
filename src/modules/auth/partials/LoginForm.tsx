import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { LoginSchema, type LoginValues } from "../schemas/LoginSchema";
import TextInput from "@/components/forms/TextInput";
import PasswordInput from "@/components/forms/PasswordInput";
import { FormControl, FormField, FormItem, Form } from "@/components/ui/form";
import { Label } from "@radix-ui/react-label";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";

interface LoginFormProps {
  onSubmit: (values: LoginValues) => void;
  isSubmitting?: boolean;
}

function LoginForm(props: LoginFormProps) {
  const form = useForm<LoginValues>({
    resolver: zodResolver(LoginSchema),
    defaultValues: { username: "", password: "", remember: false },
    mode: "onTouched",
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(props.onSubmit)} className="grid gap-5">
        <TextInput<LoginValues>
          name="username"
          label="Username atau Email"
          placeholder="Username atau email"
        />

        <PasswordInput<LoginValues>
          name="password"
          label="Password"
          placeholder="••••••••"
        />

        {/* Remember me */}
        <FormField
          control={form.control}
          name="remember"
          render={({ field }) => (
            <FormItem className="flex items-center gap-2 space-y-0">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={(v) => field.onChange(Boolean(v))}
                  id="remember"
                />
              </FormControl>
              <Label
                htmlFor="remember"
                className="font-normal text-sm text-muted-foreground"
              >
                Remember me on this device
              </Label>
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full" disabled={props.isSubmitting}>
          {props.isSubmitting ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" />
              Signing in...
            </span>
          ) : (
            "Sign in"
          )}
        </Button>
      </form>
    </Form>
  );
}

export default LoginForm;
