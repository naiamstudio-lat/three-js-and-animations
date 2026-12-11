import logoSvg from '@/assets/naiam-logo.svg?raw';

/** Inline SVG logo: ships inside the JS bundle, so it paints instantly
 *  together with the loading text (no separate image request). */
export function NaiamLogo({ className }: { className?: string }) {
  return (
    <span
      className={`block [&>svg]:h-full [&>svg]:w-full ${className ?? ''}`}
      role="img"
      aria-label="Naiam Studio"
      dangerouslySetInnerHTML={{ __html: logoSvg }}
    />
  );
}
