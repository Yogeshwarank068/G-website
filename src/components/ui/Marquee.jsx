import { cn } from '@/utils/cn';

/**
 * Infinite scrolling marquee component supporting horizontal/vertical orientation,
 * reverse direction, pause-on-hover/focus, and reduced-motion accessibility.
 */
export function Marquee({
  className,
  reverse = false,
  pauseOnHover = false,
  children,
  vertical = false,
  repeat = 4,
  style,
  ...props
}) {
  const repeatCount = Math.max(0, Math.floor(repeat));

  return (
    <div
      {...props}
      style={{
        '--duration': '32s',
        '--gap': '1.25rem',
        ...style,
      }}
      className={cn(
        'group flex gap-[var(--gap)] overflow-hidden p-2',
        {
          'flex-row': !vertical,
          'flex-col': vertical,
        },
        className
      )}
    >
      {Array.from({ length: repeatCount }, (_, i) => (
        <div
          key={i}
          aria-hidden={i > 0 || undefined}
          className={cn(
            'flex shrink-0 justify-around gap-[var(--gap)] motion-reduce:animate-none',
            {
              'animate-marquee flex-row': !vertical,
              'animate-marquee-vertical flex-col': vertical,
              'group-focus-within:[animation-play-state:paused] group-hover:[animation-play-state:paused]':
                pauseOnHover,
              '[animation-direction:reverse]': reverse,
            }
          )}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
