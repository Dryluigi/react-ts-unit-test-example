import React from "react";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { useFormContext, type FieldValues, type Path } from "react-hook-form";
import { cn } from "@/lib/utils";
import { User } from "lucide-react";
import { Input } from "../ui/input";

interface TextInputProps<T extends FieldValues> {
  name: Path<T>;
  label?: string;
  placeholder?: string;
}

function TextInput<T extends FieldValues>(props: TextInputProps<T>) {
  const form = useFormContext<T>();

  return (
    <FormField
      control={form.control}
      name={props.name}
      render={({ field, fieldState }) => (
        <FormItem>
          {props.label && <FormLabel>{props.label}</FormLabel>}
          <FormControl>
            <div className="relative">
              <Input
                placeholder={props.placeholder}
                autoComplete={props.name}
                aria-invalid={fieldState.invalid}
                className={cn(
                  fieldState.invalid &&
                    "border-destructive focus-visible:ring-destructive"
                )}
                {...field}
              />
              <User className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            </div>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

export default TextInput;
