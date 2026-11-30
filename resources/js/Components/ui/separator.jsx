import * as React from "react"
import { cn } from "@Lib/Utils"
import { Separator as SeparatorPrimitive } from "radix-ui"

function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}) {
  return (
    <SeparatorPrimitive.Root
      data-slot="separator"
      decorative={decorative}
      orientation={orientation}
      className={cn(
        "shrink-0 bg-border",
        orientation === "horizontal" ? "w-full border-b" : "h-full border-r",
        className
      )}
      {...props}
    />
  )
}

export { Separator }
