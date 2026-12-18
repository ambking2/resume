import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import FadeIn from '../components/FadeIn';
import LiveProjectButton from '../components/LiveProjectButton';

type Project = {
  number: string;
  name: string;
  category: string;
  href: string;
  col1Image1: string;
  col1Image2: string;
  col2Image: string;
  col2Position?: string;
};

const PROJECTS: Project[] = [
  {
    number: '01',
    name: 'Muis Music Platform',
    category: 'Personal Project',
    href: 'https://muse-harmony-36.ambking.workers.dev/',
    col1Image1: '/projects/music-main.webp',
    col1Image2: '/projects/music-playlists.webp',
    col2Image: '/projects/music-main.webp',
    col2Position: '30% center',
  },
  {
    number: '02',
    name: 'Espinas Palace Hotel',
    category: 'Personal Project',
    href: 'https://spinas.ambking.workers.dev/',
    col1Image1: '/projects/hotel-main.webp',
    col1Image2: '/projects/hotel-rooms.webp',
    col2Image: '/projects/hotel-main.webp',
    col2Position: '70% center',
  },
  {
    number: '03',
    name: 'Milad Tower Restaurant',
    category: 'Personal Project',
    href: 'https://hi.ambking.workers.dev/',
    col1Image1: '/projects/restaurant-main.webp',
    col1Image2: '/projects/restaurant-menu.webp',
    col2Image: '/projects/restaurant-main.webp',
    col2Position: '25% center',
  },
];

const IMAGE_RADIUS = 'rounded-[40px] sm:rounded-[50px] md:rounded-[60px]';

function ProjectCard({
  project,
  index,
  totalCards,
}: {
  project: Project;
  index: number;
  totalCards: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'start start'],
  });

  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div
      ref={containerRef}
      className="sticky top-24 flex h-[85vh] items-start justify-center md:top-32"
    >
      <motion.div
        style={{
          scale,
          top: `${index * 28}px`,
          transformOrigin: 'top center',
        }}
        className="relative mx-auto w-full max-w-[1400px] rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8"
      >
        {/* Top row */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 sm:mb-6 sm:gap-4">
          <div className="flex min-w-0 items-center gap-3 sm:gap-5 md:gap-8">
            <span
              className="shrink-0 font-black leading-[0.85] text-[#D7E2EA]"
              style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
            >
              {project.number}
            </span>
            <div className="flex min-w-0 flex-col">
              <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#D7E2EA]/60 sm:text-xs md:text-sm">
                {project.category}
              </span>
              <h3
                className="font-medium uppercase leading-tight text-[#D7E2EA]"
                style={{ fontSize: 'clamp(1.1rem, 2.4vw, 2.4rem)' }}
              >
                {project.name}
              </h3>
            </div>
          </div>

          <LiveProjectButton href={project.href} />
        </div>

        {/* Bottom row: image grid */}
        <div className="grid grid-cols-[40%_60%] gap-3 sm:gap-4">
          <div className="flex flex-col gap-3 sm:gap-4">
            <img
              src={project.col1Image1}
              alt={`${project.name} preview 1`}
              loading="lazy"
              draggable={false}
              className={`w-full object-cover ${IMAGE_RADIUS}`}
              style={{ height: 'clamp(130px, 16vw, 230px)' }}
            />
            <img
              src={project.col1Image2}
              alt={`${project.name} preview 2`}
              loading="lazy"
              draggable={false}
              className={`w-full object-cover ${IMAGE_RADIUS}`}
              style={{ height: 'clamp(160px, 22vw, 340px)' }}
            />
          </div>

          <img
            src={project.col2Image}
            alt={`${project.name} preview 3`}
            loading="lazy"
            draggable={false}
            className={`h-full min-h-0 w-full object-cover ${IMAGE_RADIUS}`}
            style={{ objectPosition: project.col2Position ?? 'center' }}
          />
        </div>
      </motion.div>
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 pb-20 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:pt-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-32"
    >
      <FadeIn
        as="h2"
        delay={0}
        y={40}
        className="hero-heading mb-16 text-center font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-28"
        style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
      >
        Projects
      </FadeIn>

      <div className="mx-auto max-w-[1400px]">
        {PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={index}
            totalCards={PROJECTS.length}
          />
        ))}
      </div>
    </section>
  );
}
