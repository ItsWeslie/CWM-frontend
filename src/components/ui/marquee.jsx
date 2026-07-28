import { cn } from "@/lib/utils"

export function Marquee({ className, reverse, pauseOnHover = false, children, ...props }) {
  return (
    <div
      {...props}
      className={cn(
        "group flex overflow-hidden p-2 [--gap:1rem] [gap:var(--gap)]",
        {
          "flex-row": !reverse,
          "flex-row-reverse": reverse,
        },
        className,
      )}
    >
      <div
        className={cn("flex shrink-0 justify-around [gap:var(--gap)] min-w-full animate-marquee", {
          "group-hover:[animation-play-state:paused]": pauseOnHover,
          "[animation-direction:reverse]": reverse,
        })}
      >
        {children}
      </div>
      <div
        aria-hidden="true"
        className={cn("flex shrink-0 justify-around [gap:var(--gap)] min-w-full animate-marquee", {
          "group-hover:[animation-play-state:paused]": pauseOnHover,
          "[animation-direction:reverse]": reverse,
        })}
      >
        {children}
      </div>
    </div>
  )
}
