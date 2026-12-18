import { useEffect, useRef } from 'react';

const CDN = 'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P';

const IMAGES = [
  `${CDN}/248bfc5d-56db-4239-9b8b-55d078c89c70.webp`,
  `${CDN}/42da50f7-535b-49bc-a72a-0138b2f15755.webp`,
  `${CDN}/7ada20e6-bbc6-453e-b6a4-680482f45f83.webp`,
  `${CDN}/3bf83841-dc08-4ce8-8854-b34e6bbe7dd9.webp`,
  `${CDN}/f5d2e3bf-2320-43f8-94ec-8b451f0537d8.webp`,
  `${CDN}/2a92fa81-1507-4698-b82e-641a8e1ebd54.webp`,
  `${CDN}/12228a3b-6b4d-4054-87b2-0b7b2e21a464.webp`,
  `${CDN}/55e16004-e636-4340-8194-9719ea9f0033.webp`,
  `${CDN}/1185e3d2-9101-42b5-bee0-54c53c1e2c66.webp`,
  `${CDN}/7e8cae29-2041-43ae-ae70-4aa1ca292eba.webp`,
  `${CDN}/18674b94-060b-4a3b-9fd4-5d25a0951ace.webp`,
  `${CDN}/ef3346bf-f2a4-4657-8941-0b7dbf781c0e.webp`,
  `${CDN}/f43de64a-7d88-4b0b-b9cb-d93ae4378f7d.webp`,
  `${CDN}/02e9b7cc-3194-4206-b4d5-6280cce7170f.webp`,
  `${CDN}/8dd2ab4a-166c-4c64-a6c4-57ef2c9618e3.webp`,
  `${CDN}/0fcce704-0219-4d80-876f-fe1effbef7b5.webp`,
  `${CDN}/78f09194-6f98-4b51-8bf2-555b3d613e5a.webp`,
  `${CDN}/ec416072-5508-4057-81b3-db72b42c510c.webp`,
  `${CDN}/c95010ee-ded7-45ac-82ca-b76f4e742dd7.webp`,
  `${CDN}/c77626df-fc94-46d4-a032-069923d39ef0.webp`,
  `${CDN}/5f31a038-b188-4d05-81e9-1427fc36609b.webp`,
];

const ROW_ONE = IMAGES.slice(0, 11);
const ROW_TWO = IMAGES.slice(11);

function Tile({ src, index }: { src: string; index: number }) {
  return (
    <div className="h-[270px] w-[420px] shrink-0 overflow-hidden rounded-2xl">
      <img
        src={src}
        alt={`3D work ${index + 1}`}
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
                <Tile key={`r2-${copy}-${i}`} src={src} index={ROW_ONE.length + i} />
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
