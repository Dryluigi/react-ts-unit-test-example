import React, { useState } from 'react'
import { Input } from '../ui/input';
import { cn } from '@/lib/utils';
import { Eye, EyeOff, Lock } from 'lucide-react';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '../ui/form';
import { useFormContext, type FieldValues, type Path } from 'react-hook-form';

type PasswordInputInternalProps = React.ComponentProps<typeof Input>;

// ---- Password Input (with visibility toggle) ----
const PasswordInputInternal = React.forwardRef<HTMLInputElement, PasswordInputInternalProps>(
    ({ className, ...props }, ref) => {
        const [reveal, setReveal] = useState(false);

        return (
            <div className="relative">
                {/* the input gets padding for both icons */}
                <Input
                    ref={ref}
                    type={reveal ? "text" : "password"}
                    className={cn("pl-8 pr-9", className)}
                    {...props}
                />

                {/* left lock icon */}
                <Lock
                    className="pointer-events-none absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                />

                {/* right visibility toggle */}
                <button
                    tabIndex={-1}
                    type="button"
                    aria-label={reveal ? "Hide password" : "Show password"}
                    onClick={() => setReveal((s) => !s)}
                    className="absolute inset-y-0 right-2 grid place-items-center px-1 text-muted-foreground hover:text-foreground"
                >
                    {reveal ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
            </div>
        );
    }
);

interface PasswordInputProps<T extends FieldValues> {
    name: Path<T>;
    label?: string;
    placeholder?: string;
}

function PasswordInput<T extends FieldValues>(props: PasswordInputProps<T>) {
    const form = useFormContext<T>();

    return (
        <FormField
            control={form.control}
            name={props.name}
            render={({ field, fieldState }) => (
                <FormItem>
                    <div className="flex items-center justify-between">
                        {props.label &&
                            <FormLabel>Password</FormLabel>
                        }
                        <a href="#" className="text-sm text-primary hover:underline" tabIndex={-1}>
                            Forgot password?
                        </a>
                    </div>
                    <FormControl>
                        <PasswordInputInternal
                            placeholder={props.placeholder}
                            autoComplete={props.name}
                            aria-invalid={fieldState.invalid}
                            className={cn(fieldState.invalid && "border-destructive focus-visible:ring-destructive")}
                            {...field}
                        />
                    </FormControl>
                    <FormMessage />
                </FormItem>
            )}
        />
    )
}

export default PasswordInput