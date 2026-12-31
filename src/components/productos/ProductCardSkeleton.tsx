import Skeleton from '../ui/Skeleton'

function ProductCardSkeleton() {
  return (
    <div aria-hidden="true" className="flex flex-col">
      <div className="relative mb-9">
        <Skeleton className="aspect-[3/2] w-full rounded-lg lg:aspect-square" />
        <Skeleton className="absolute -bottom-5 left-1/2 h-10 w-40 -translate-x-1/2 rounded-full ring-4 ring-rose-50" />
      </div>

      <div className="flex flex-col gap-2">
        <Skeleton className="h-3.5 w-20" />
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-4 w-16" />
      </div>
    </div>
  )
}

export default ProductCardSkeleton
