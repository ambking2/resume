import FadeIn from '../components/FadeIn';

const SERVICES = [
  {
    number: '01',
    name: 'Web Design & Development',
    description:
      'Designing and building modern, responsive websites with HTML, CSS, JavaScript, React, WordPress, and Elementor, with a focus on clean layout and user experience.',
  },
  {
    number: '02',
    name: 'Front-End Development',
    description:
      'Turning designs into fast, responsive interfaces with React and modern JavaScript, with attention to detail and clean code.',
  },
  {
    number: '03',
    name: 'Graphic Design',
    description:
      'Creating visual content and brand elements with Adobe Photoshop, Adobe Illustrator, and Figma for web and digital projects.',
  },
  {
    number: '04',
    name: 'SEO & Digital Marketing',
    description:
      'Improving website visibility with search engine optimization and supporting digital marketing projects with content and visual assets.',
  },
  {
    number: '05',
    name: 'Video Editing',
    description:
      'Editing and preparing video content with Adobe Premiere Pro for social media and digital campaigns.',
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative rounded-t-[40px] bg-white px-5 py-20 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <FadeIn
        as="h2"
        delay={0}
        y={40}
        className="mb-16 text-center font-black uppercase leading-none tracking-tight text-[#0C0C0C] sm:mb-20 md:mb-28"
        style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
      >
        Services
      </FadeIn>

      <div className="mx-auto max-w-5xl">
        {SERVICES.map((service, i) => (
          <FadeIn
            key={service.number}
            delay={i * 0.1}
            className={`flex items-start gap-4 border-b border-[rgba(12,12,12,0.15)] py-8 sm:gap-6 sm:py-10 md:gap-10 md:py-12 ${
              i === 0 ? 'border-t' : ''
            }`}
          >
            <span
              className="shrink-0 font-black leading-[0.85] text-[#0C0C0C]"
              style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
            >
              {service.number}
            </span>

            <div className="flex min-w-0 flex-col gap-2 pt-1 sm:gap-3">
              <h3
                className="font-medium uppercase leading-tight text-[#0C0C0C]"
                style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
              >
                {service.name}
              </h3>
              <p
                className="max-w-2xl font-light leading-relaxed text-[#0C0C0C] opacity-60"
                style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
              >
                {service.description}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
