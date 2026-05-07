import * as React from "react"
import { cn } from "@/src/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "success" | "warning" | "destructive" | "outline";
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const variants = {
    default: "bg-slate-100 text-slate-700 font-bold uppercase",
    success: "bg-emerald-50 text-emerald-700 font-bold uppercase",
    warning: "bg-amber-50 text-amber-700 font-bold uppercase",
    destructive: "bg-red-50 text-red-700 font-bold uppercase",
    outline: "text-slate-900 border border-slate-200",
  }

  return (
    <div
      className={cn(
        "inline-flex items-center rounded text-[10px] px-2 py-0.5 font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2",
        variants[variant],
        className
      )}
      {...props}
    />
  )
}

export { Badge }
