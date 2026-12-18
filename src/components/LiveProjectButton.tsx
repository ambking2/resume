type LiveProjectButtonProps = {
  className?: string;
  href?: string;
};

export default function LiveProjectButton({ className = '', href = '#' }: LiveProjectButtonProps) {
  return (
    <a
      href={href}
      target={href === '#' ? undefined : '_blank'}
      rel={href === '#' ? undefined : 'noopener noreferrer'}
      onClick={(e) => {
        if (href === '#') e.preventDefault();
      }}
      className={`inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-[#D7E2EA] px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors duration-200 hover:bg-[#D7E2EA]/10 sm:px-10 sm:py-3.5 sm:text-base ${className}`}
    >
      Live Project
    </a>
  );
}
