import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn('flex flex-col items-center leading-none', className)}>
      <span className="font-serif text-2xl tracking-[0.18em] md:text-[1.7rem]">ELLISON</span>
      <span className="mt-1 flex items-center gap-2 text-[0.6rem] uppercase tracking-[0.3em]">
        <span aria-hidden="true" className="h-px w-4 bg-current opacity-60" />
        Horse Co.
        <span aria-hidden="true" className="h-px w-4 bg-current opacity-60" />
      </span>
      <span className="mt-1 text-[0.5rem] uppercase tracking-[0.35em] opacity-70">Dallas, Texas</span>
    </div>
  )
}
