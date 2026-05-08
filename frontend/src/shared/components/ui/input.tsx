import type * as React from "react";
import { cn } from "@/lib/utils";

const baseWrapper =
  "flex h-9 w-full min-w-0 items-center rounded-md border border-input bg-transparent text-base shadow-xs transition-[color,box-shadow] dark:bg-input/30";

const focusRing =
  "has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-[3px] has-[input:focus-visible]:ring-ring/50";

const errorRing =
  "has-[input[aria-invalid=true]]:border-destructive has-[input[aria-invalid=true]]:ring-destructive/20 dark:has-[input[aria-invalid=true]]:ring-destructive/40";

const innerInput =
  "h-full w-full min-w-0 bg-transparent py-1 text-sm outline-none placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm";

interface InputProps extends Omit<React.ComponentProps<"input">, "prefix"> {
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
}

function Input({ className, type, prefix, suffix, ...props }: InputProps) {
  if (!prefix && !suffix) {
    return (
      <input
        type={type}
        data-slot="input"
        className={cn(
          "h-9 w-full min-w-0 rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm dark:bg-input/30",
          "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
          "aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
          className,
        )}
        {...props}
      />
    );
  }

  return (
    <div
      data-slot="input"
      className={cn(baseWrapper, focusRing, errorRing, className)}
    >
      {prefix && (
        <span className="flex shrink-0 items-center pl-3 text-muted-foreground">
          {prefix}
        </span>
      )}
      <input
        type={type}
        className={cn(
          innerInput,
          prefix ? "pl-2" : "pl-3",
          suffix ? "pr-2" : "pr-3",
        )}
        {...props}
      />
      {suffix && (
        <span className="flex shrink-0 items-center pr-2 text-muted-foreground">
          {suffix}
        </span>
      )}
    </div>
  );
}

export { Input };
