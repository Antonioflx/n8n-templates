import { type ElementType, type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface BoxProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
}

export function Box({ as: Tag = "div", className, ...props }: BoxProps) {
  return <Tag className={cn(className)} {...props} />;
}
