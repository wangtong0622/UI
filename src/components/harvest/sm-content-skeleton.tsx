// @ts-nocheck
/**
 * @gallery loader
 * @label 内容骨架
 * @source 顺滑
 */
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export interface ContentSkeletonProps {
  /** Content to wrap - skeleton will match its dimensions */
  children?: ReactNode;
  /** Additional classes */
  className?: string;
  /** When true, shows skeleton effect. When false, shows children */
  loading?: boolean;
}

const ContentSkeleton = ({
  loading = true,
  children,
  className,
}: ContentSkeletonProps) => {
  // If not loading and has children, just render children
  if (!loading && children) {
    return <>{children}</>;
  }

  // If loading with children, wrap them and apply skeleton effect
  if (loading && children) {
    return (
      <div
        aria-busy="true"
        aria-live="polite"
        className={cn("relative", className)}
      >
        {/* Children are invisible but maintain layout */}
        <div className="invisible">{children}</div>
        {/* Skeleton overlay that matches children's dimensions */}
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse rounded-[inherit] bg-muted-foreground/20"
        />
      </div>
    );
  }

  // Basic skeleton block (no children)
  return (
    <div
      aria-busy="true"
      className={cn(
        "animate-pulse rounded-md bg-muted-foreground/20",
        className
      )}
    />
  );
};

export default function GalleryPreview() {
  return (
    <div className="grid h-full min-h-[24rem] place-items-center p-6">
      <ContentSkeleton className="w-full">
        <div className="rounded-2xl border bg-background px-8 py-10 text-center text-sm shadow-sm">点一下，或把光标放上来</div>
      </ContentSkeleton>
    </div>
  )
}
