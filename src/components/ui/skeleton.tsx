/**
 * @gallery loader
 * @id ui-skeleton
 * @label 骨架屏
 * @source shadcn
 */
import { cn } from "cn"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("animate-pulse rounded-md bg-muted", className)}
      {...props}
    />
  )
}

export { Skeleton }

export default Skeleton
