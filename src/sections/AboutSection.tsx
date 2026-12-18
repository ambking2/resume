import FadeIn from '../components/FadeIn';
import AnimatedText from '../components/AnimatedText';
import ContactButton from '../components/ContactButton';

const DECOR_BASE =
  'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7';

const ABOUT_TEXT =
  "I am a web designer and developer with more than five years of experience in web design, digital marketing, and computer services. I build modern websites with React, WordPress, and Elementor, design visuals with Photoshop, Illustrator, and Figma, and truly enjoy working with businesses that want to stand out. Let's build something incredible together!";

const CONTACTS = [
  { label: 'ambking188@gmail.com', href: 'mailto:ambking188@gmail.com' },
  { label: '0904 559 0254', href: 'tel:+989045590254' },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#0C0C0C] px-5 py-20 sm:px-8 md:px-10"
    >
      {/* Top-left: moon */}
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute left-[1%] top-[4%] z-0 w-[120px] select-none sm:left-[2%] sm:w-[160px] md:left-[4%] md:w-[210px]"
      >
        <img
          src={`${DECOR_BASE}/moon_icon.11395d36.png`}
          alt=""
          draggable={false}
          className="w-full select-none"
        />
      </FadeIn>

      {/* Bottom-left: 3D object */}
      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute bottom-[8%] left-[3%] z-0 w-[100px] select-none sm:left-[6%] sm:w-[140px] md:left-[10%] md:w-[180px]"
      >
        <img
          src={`${DECOR_BASE}/p59_1.4659672e.png`}
          alt=""
          draggable={false}
          className="w-full select-none"
        />
      </FadeIn>

      {/* Top-right: lego */}
      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute right-[1%] top-[4%] z-0 w-[120px] select-none sm:right-[2%] sm:w-[160px] md:right-[4%] md:w-[210px]"
      >
        <img
          src={`${DECOR_BASE}/lego_icon-1.703bb594.png`}
          alt=""
          draggable={false}
          className="w-full select-none"
        />
      </FadeIn>

      {/* Bottom-right: 3D group */}
      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute bottom-[8%] right-[3%] z-0 w-[130px] select-none sm:right-[6%] sm:w-[170px] md:right-[10%] md:w-[220px]"
      >
        <img
          src={`${DECOR_BASE}/Group_134-1.2e04f3ce.png`}
          alt=""
          draggable={false}
          className="w-full select-none"
        />
      </FadeIn>

      <div className="relative z-10 flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn
            as="h2"
            delay={0}
            y={40}
            className="hero-heading text-center font-black uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            About me
          </FadeIn>

          <AnimatedText
            text={ABOUT_TEXT}
            className="max-w-[560px] text-center font-medium leading-relaxed text-[#D7E2EA]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />
        </div>

        <div id="contact" className="flex flex-col items-center gap-6 sm:gap-8">
          <FadeIn delay={0.1} y={20}>
            <ContactButton />
          </FadeIn>

          <FadeIn
            delay={0.2}
            y={20}
            className="flex flex-col items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#D7E2EA]/60 sm:flex-row sm:gap-6 sm:text-xs"
          >
            {CONTACTS.map((contact) => (
              <a
                key={contact.label}
                href={contact.href}
                className="transition-colors duration-200 hover:text-[#D7E2EA]"
              >
                {contact.label}
              </a>
            ))}
            <span>Tehran &amp; Karaj</span>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
