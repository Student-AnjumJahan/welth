// "use client"

// import * as React from "react"
// import * as ProgressPrimitive from "@radix-ui/react-progress"

// import { cn } from "@/lib/utils"

// function Progress({
//   className,
//   value,
//   ...props
// }) {
//   return (
//     <ProgressPrimitive.Root
//       data-slot="progress"
//       className={cn(
//         "bg-primary/20 relative h-2 w-full overflow-hidden rounded-full",
//         className
//       )}
//       {...props}>
//       <ProgressPrimitive.Indicator
//         data-slot="progress-indicator"
//         className="bg-primary h-full w-full flex-1 transition-all"
//         style={{ transform: `translateX(-${100 - (value || 0)}%)` }} />
//     </ProgressPrimitive.Root>
//   );
// }

// export { Progress }

"use client"

import * as React from "react"
import * as ProgressPrimitive from "@radix-ui/react-progress"
import { cn } from "@/lib/utils"

function Progress({
  className,
  value,
  extraStyles = "", // <-- ADD THIS
  ...props
}) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      className={cn(
        "bg-primary/20 relative h-2 w-full overflow-hidden rounded-full",
        extraStyles,   // <-- APPLY CUSTOM COLOR HERE
        className
      )}
      {...props}     // <-- extraStyles is NOT passed to DOM anymore
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className="bg-primary h-full w-full flex-1 transition-all"
        style={{ transform: `translateX(-${100 - (value || 0)}%) `}}
      />
    </ProgressPrimitive.Root>
  )
}

export { Progress }