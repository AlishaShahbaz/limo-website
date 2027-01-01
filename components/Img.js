import Icon from '@/components/Icon';
/* ============================================================================
   IMAGE SLOT

   The site has no photography yet. Rather than a broken image or a grey box,
   an empty slot renders as a deliberate panel in the brand palette, labelled
   with the shot that belongs there.

   TO ADD A REAL PHOTO:
     1. Put the file in public/img/  (e.g. public/img/sedan-hotel.jpg)
     2. Pass src="/img/sedan-hotel.jpg" to this component
   Nothing else changes — the layout and aspect ratio are already set.

   Every slot on the site is listed in docs/images.md with its size.
   ========================================================================= */

export default function Img({
  src,
  alt,
  label,
  className = '',
  imgClassName = '',
  ratio = 'aspect-[4/3]',
  priority = false,
}) {
  if (src) {
    return (
      <div className={`${ratio} overflow-hidden ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {/* width and height are nominal: the wrapper sets the real box with
            an aspect-ratio class and the image fills it. They are here so the
            browser knows the ratio before the file arrives, which is what
            Lighthouse's "image elements do not have explicit width and
            height" audit asks for. */}
        <img
          src={src}
          alt={alt}
          width={1200}
          height={900}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className={`w-full h-full object-cover ${imgClassName}`}
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`${ratio} relative overflow-hidden bg-obsidian-elevated border border-obsidian-border ${className}`}
    >
      {/* A faint champagne wash so the panel reads as designed, not missing */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'radial-gradient(120% 90% at 70% 10%, #D4AF37 0%, transparent 60%)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(135deg, #F5F3EE 0 1px, transparent 1px 11px)',
        }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 px-6 text-center">
        <Icon name="photo_camera" className="text-2xl text-champagne/80" />
        <span className="text-[11px] uppercase tracking-widest text-ivory-muted leading-relaxed max-w-[22rem]">
          {label ?? alt}
        </span>
      </div>
    </div>
  );
}
