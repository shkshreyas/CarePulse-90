import { cn } from "@/lib/utils"

interface ShimmerSkeletonProps {
  className?: string
  children?: React.ReactNode
}

export function ShimmerSkeleton({ className, children }: ShimmerSkeletonProps) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      {children}
    </div>
  )
}

export function TableRowSkeleton() {
  return (
    <div className="flex items-center space-x-4 p-4 border-b border-slate-200/50 dark:border-slate-700/50">
      <ShimmerSkeleton className="h-10 w-10 rounded-full bg-slate-200/50 dark:bg-slate-800/50" />
      <div className="flex-1 space-y-2">
        <ShimmerSkeleton className="h-4 w-32 bg-slate-200/50 dark:bg-slate-800/50 rounded" />
        <ShimmerSkeleton className="h-3 w-20 bg-slate-200/50 dark:bg-slate-800/50 rounded" />
      </div>
      <ShimmerSkeleton className="h-6 w-16 bg-slate-200/50 dark:bg-slate-800/50 rounded-full" />
      <ShimmerSkeleton className="h-4 w-12 bg-slate-200/50 dark:bg-slate-800/50 rounded" />
      <ShimmerSkeleton className="h-8 w-20 bg-slate-200/50 dark:bg-slate-800/50 rounded" />
      <ShimmerSkeleton className="h-8 w-16 bg-slate-200/50 dark:bg-slate-800/50 rounded" />
    </div>
  )
}

export function ChartSkeleton() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="flex items-center space-x-3">
          <ShimmerSkeleton className="h-4 w-20 bg-slate-200/50 dark:bg-slate-800/50 rounded" />
          <ShimmerSkeleton 
            className="h-4 bg-slate-200/50 dark:bg-slate-800/50 rounded" 
            style={{ width: `${Math.random() * 200 + 50}px` }}
          />
        </div>
      ))}
    </div>
  )
}