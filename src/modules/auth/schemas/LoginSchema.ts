import { z } from "zod";

// ---- Schema ----
const LoginSchema = z.object({
    username: z
        .string()
        .min(1, { message: "Username is required" })
        .max(64, { message: "Too long" }),
    password: z
        .string()
        .min(1, { message: "Password is required" })
        .max(128, { message: "Too long" }),
    remember: z.boolean(),
});

type LoginValues = z.infer<typeof LoginSchema>;

export { LoginSchema }
export type { LoginValues }