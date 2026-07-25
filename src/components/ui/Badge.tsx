import React from "react";
import { twMerge } from "tailwind-merge";

export function Badge({
  children,
  className,
  dot




}: {children: React.ReactNode;className?: string;dot?: string;}) {
  return (
    <span
      className={twMerge(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold",
        className
      )}>
      
      {dot &&
      <span
        className="h-2 w-2 rounded-full"
        style={{ backgroundColor: dot }}
        aria-hidden />

      }
      {children}
    </span>);

}