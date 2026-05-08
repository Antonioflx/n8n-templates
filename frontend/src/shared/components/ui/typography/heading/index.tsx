import { type HTMLAttributes } from "react";
import { type VariantProps, cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const headingVariants = cva("font-sans tracking-tight", {
  variants: {
    level: {
      1: "text-5xl font-extrabold leading-tight",
      2: "text-4xl font-bold leading-tight",
      3: "text-3xl font-bold",
      4: "text-2xl font-semibold",
      5: "text-xl font-semibold",
      6: "text-lg font-semibold",
    },
    gradient: {
      true: "bg-gradient-to-r from-accent via-accent2 to-accent3 bg-clip-text text-transparent",
    },
    muted: {
      true: "text-muted-foreground",
      false: "text-text",
    },
  },
  defaultVariants: {
    level: 1,
    muted: false,
  },
});

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

export interface HeadingProps
  extends HTMLAttributes<HTMLHeadingElement>,
    Omit<VariantProps<typeof headingVariants>, "level"> {
  level?: HeadingLevel;
}

const tagMap: Record<HeadingLevel, `h${HeadingLevel}`> = {
  1: "h1",
  2: "h2",
  3: "h3",
  4: "h4",
  5: "h5",
  6: "h6",
};

export function Heading({
  level = 1,
  className,
  gradient,
  muted,
  ...props
}: HeadingProps) {
  const Tag = tagMap[level];
  return (
    <Tag
      className={cn(headingVariants({ level, gradient, muted }), className)}
      {...props}
    />
  );
}
