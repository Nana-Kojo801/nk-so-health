import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0",
  {
    variants: {
      variant: {
        default: "bg-purple-700 text-white shadow hover:bg-purple-800 active:scale-95",
        destructive: "bg-red-600 text-white shadow hover:bg-red-700",
        outline: "border border-purple-200 bg-white text-purple-700 shadow-sm hover:bg-purple-50",
        secondary: "bg-pink-600 text-white shadow hover:bg-pink-700",
        ghost: "text-purple-700 hover:bg-purple-50",
        link: "text-purple-700 underline-offset-4 hover:underline",
        amber: "bg-amber-500 text-white shadow hover:bg-amber-600",
        success: "bg-emerald-600 text-white shadow hover:bg-emerald-700",
        danger: "bg-red-600 text-white shadow hover:bg-red-700 pulse-danger",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-8 rounded-lg px-3 text-xs",
        lg: "h-12 rounded-xl px-8 text-base",
        xl: "h-14 rounded-2xl px-10 text-base font-semibold",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({ className, variant, size, asChild = false, ...props }) {
  const Comp = asChild ? Slot : "button"
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
