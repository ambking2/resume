import { useEffect, useRef } from 'react';

// Screenshots of Amirhossein's live projects.
const IMAGES = [
  '/projects/music-main.webp',
  '/projects/hotel-main.webp',
  '/projects/restaurant-main.webp',
  '/projects/music-playlists.webp',
  '/projects/hotel-rooms.webp',
  '/projects/restaurant-menu.webp',
  '/projects/hotel-dining.webp',
];

const ROW_ONE = IMAGES;
const ROW_TWO = [...IMAGES].reverse();

function Tile({ src, index }: { src: string; index: number }) {
  return (
    <div className="h-[270px] w-[420px] shrink-0 overflow-hidden rounded-2xl">
      <img
        src={src}
        alt={`Web design work ${index + 1}`}
        loading="lazy"
        draggable={false}
        className="h-full w-full rounded-2xl object-cover"
      />
    </div>
  );
}

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const rowOneRef = useRef<HTMLDivElement>(null);
  const rowTwoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const section = sectionRef.current;
      const rowOne = rowOneRef.current;
      const rowTwo = rowTwoRef.current;
      if (!section || !rowOne || !rowTwo) return;

      const sectionTop = section.offsetTop;
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;

      rowOne.style.transform = `translateX(${offset - 200}px)`;
      rowTwo.style.transform = `translateX(${-(offset - 200)}px)`;
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0C0C0C] pb-10 pt-24 sm:pt-32 md:pt-40"
    >
      <div className="flex flex-col gap-3">
        <div className="overflow-hidden">
          <div
            ref={rowOneRef}
            className="flex w-max gap-3"
            style={{ willChange: 'transform' }}
          >
            {[0, 1, 2].map((copy) =>
              ROW_ONE.map((src, i) => (
                <Tile key={`r1-${copy}-${i}`} src={src} index={i} />
              ))
            )}
          </div>
        </div>

        <div className="overflow-hidden">
          <div
            ref={rowTwoRef}
            className="flex w-max gap-3"
            style={{ willChange: 'transform' }}
          >
            {[0, 1, 2].map((copy) =>
              ROW_TWO.map((src, i) => (
                <Tile key={`r2-${copy}-${i}`} src={src} index={i} />
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
