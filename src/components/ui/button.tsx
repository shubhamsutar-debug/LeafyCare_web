import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-all duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "rounded-[14px] bg-gradient-to-r from-[#4CAF50] to-[#66BB6A] text-white shadow-[0_4px_12px_rgba(76,175,80,0.2)] hover:shadow-[0_4px_20px_rgba(76,175,80,0.35)] hover:scale-[1.03] hover:brightness-105",
        destructive:
          "rounded-[14px] bg-destructive text-destructive-foreground hover:bg-destructive/90 hover:scale-[1.02]",
        outline:
          "rounded-[14px] border-2 border-[#4CAF50] bg-transparent text-[#2E7D32] hover:bg-[#4CAF50]/8 hover:shadow-[0_4px_12px_rgba(76,175,80,0.15)] hover:scale-[1.02]",
        secondary:
          "rounded-[14px] bg-secondary text-secondary-foreground hover:bg-secondary/80 hover:scale-[1.02]",
        ghost:
          "rounded-[14px] hover:bg-[#4CAF50]/10 hover:text-[#2E7D32]",
        link:
          "text-primary underline-offset-4 hover:underline",
        hero:
          "rounded-[14px] bg-gradient-to-r from-[#4CAF50] via-[#66BB6A] to-[#81C784] text-white font-semibold shadow-[0_4px_12px_rgba(76,175,80,0.25)] hover:shadow-[0_6px_24px_rgba(76,175,80,0.4)] hover:scale-[1.03] hover:brightness-105",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-8 text-base",
        icon: "h-10 w-10 rounded-[12px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
