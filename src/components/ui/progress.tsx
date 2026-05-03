import * as React from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";
import { cn } from "@/lib/utils";
import PlantProgress from "@/components/PlantProgress";

/**
 * Progress — wraps PlantProgress for drop-in shadcn compatibility.
 * Accepts the same `value` (0–100) and `className` props.
 * Extra props like `label` and `showValue` can be passed via data attributes
 * or use PlantProgress directly for full control.
 */
const Progress = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root> & {
    label?: string;
    showValue?: boolean;
  }
>(({ className, value, label, showValue = true, ...props }, ref) => (
  <ProgressPrimitive.Root
    ref={ref}
    className={cn("relative w-full", className)}
    {...props}
  >
    <PlantProgress
      value={value ?? 0}
      label={label}
      showValue={showValue}
    />
  </ProgressPrimitive.Root>
));
Progress.displayName = ProgressPrimitive.Root.displayName;

export { Progress };
