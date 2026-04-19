type WaveProps = {
  /** Hex/CSS color of the wave fill (matches the section BELOW the wave) */
  fill: string;
  /** Flip vertically — use when the wave sits at the top of a section */
  flip?: boolean;
  className?: string;
};

/**
 * Soft SVG wave divider. Place at the bottom of a section with `fill` set to
 * the next section's background color. Use `flip` for a wave at the top.
 */
export function Wave({ fill, flip = false, className = "" }: WaveProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none w-full leading-[0] ${className}`}
      style={{ transform: flip ? "rotate(180deg)" : undefined }}
    >
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="block h-[60px] w-full md:h-[90px]"
      >
        <path
          d="M0,40 C240,90 480,0 720,40 C960,80 1200,20 1440,50 L1440,90 L0,90 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
