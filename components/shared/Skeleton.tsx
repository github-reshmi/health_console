interface SkeletonProps {
    className?: string;
}

export function Skeleton({ className = "" }: SkeletonProps) {
    return (
        <div
            className={`animate-pulse rounded bg-gray-100 ${className}`}
            aria-hidden="true"
        />
    );
}

export function CardSkeleton() {
    return (
        <div className="bg-white rounded-2xl border border-[#E6E8EC] p-5 space-y-3">
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-8 w-1/2" />
            <Skeleton className="h-3 w-1/4" />
        </div>
    );
}

export function ChartSkeleton() {
    return (
        <div className="bg-white rounded-2xl border border-[#E6E8EC] p-5">
            <Skeleton className="h-5 w-1/4 mb-6" />
            <Skeleton className="h-48 w-full" />
        </div>
    );
}
