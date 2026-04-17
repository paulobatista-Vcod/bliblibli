import Image from 'next/image';

type LogoVariant = 'color' | 'dark' | 'light';

const logoByVariant: Record<LogoVariant, string> = {
  color: '/logos/viaseven-color.png',
  dark: '/logos/viaseven-dark.png',
  light: '/logos/viaseven-light.png',
};

export function Logo({
  variant = 'color',
  className = '',
  priority = false,
}: {
  variant?: LogoVariant;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative h-12 w-[220px] sm:h-14 sm:w-[260px] ${className}`}>
      <Image
        src={logoByVariant[variant]}
        alt="ViaSeven"
        fill
        className="object-contain"
        priority={priority}
      />
    </div>
  );
}
