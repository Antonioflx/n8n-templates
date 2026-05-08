import { type ElementType, type HTMLAttributes } from "react";
import { type VariantProps, cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const gridVariants = cva("grid", {
  variants: {
    cols: {
      1: "grid-cols-1",
      2: "grid-cols-2",
      3: "grid-cols-3",
      4: "grid-cols-4",
      5: "grid-cols-5",
      6: "grid-cols-6",
      12: "grid-cols-12",
    },
    rows: {
      1: "grid-rows-1",
      2: "grid-rows-2",
      3: "grid-rows-3",
      4: "grid-rows-4",
    },
    gap: {
      none: "gap-0",
      xs: "gap-1",
      sm: "gap-2",
      md: "gap-4",
      lg: "gap-6",
      xl: "gap-8",
    },
    align: {
      start: "items-start",
      center: "items-center",
      end: "items-end",
      stretch: "items-stretch",
    },
  },
});

export interface GridProps
  extends HTMLAttributes<HTMLElement>,
    VariantProps<typeof gridVariants> {
  as?: ElementType;
}

export function Grid({
  as: Tag = "div",
  className,
  cols,
  rows,
  gap,
  align,
  ...props
}: GridProps) {
  return (
    <Tag
      className={cn(gridVariants({ cols, rows, gap, align }), className)}
      {...props}
    />
  );
}
