import { type HTMLAttributes } from "react";
import { type VariantProps, cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const paragraphVariants = cva("font-sans leading-relaxed", {
  variants: {
    size: {
      sm: "text-sm",
      md: "text-base",
      lg: "text-lg",
      xl: "text-xl",
    },
    muted: {
      true: "text-muted-foreground",
      false: "text-text",
    },
    weight: {
      normal: "font-normal",
      medium: "font-medium",
      semibold: "font-semibold",
    },
  },
  defaultVariants: {
    size: "md",
    muted: false,
    weight: "normal",
  },
});

export interface ParagraphProps
  extends HTMLAttributes<HTMLParagraphElement>,
    VariantProps<typeof paragraphVariants> {}

export function Paragraph({
  className,
  size,
  muted,
  weight,
  ...props
}: ParagraphProps) {
  return (
    <p
      className={cn(paragraphVariants({ size, muted, weight }), className)}
      {...props}
    />
  );
}
