import { imageSrc } from '@/lib/images';

/* A photograph filling a hero section rather than sitting in a panel beside
   it. Renders nothing at all when the picture has not been supplied, so a
   hero is never a grey box.

   The section it goes in needs `relative overflow-hidden`, and the content
   after it needs `relative` so it sits above the scrims.

   The picture is decorative - the h1 already names the place - so it carries
   an empty alt. Two scrims keep the ivory text well past the 4.5:1 it needs
   while leaving the photograph visible. */
export default function HeroBackdrop({ kind, slug, priority = true }) {
  const src = imageSrc(kind, slug);
  if (!src) return null;

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        aria-hidden="true"
        width={1600}
        height={900}
        fetchPriority={priority ? 'high' : 'auto'}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-obsidian/45" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/80 to-transparent"
      />
    </>
  );
}
