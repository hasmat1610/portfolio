import Image from "next/image";

export type TechLogoProps = {
  name: string;
  icon?: string;
  slug?: string;
  className?: string;
};

const TechVectorLogo = ({
  name,
  className = "w-5 h-5 md:w-[22px] md:h-[22px] shrink-0",
}: {
  name: string;
  className?: string;
}) => {
  switch (name) {
    case "React Router":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-[#0c0c0c]/80`} aria-hidden="true">
          <circle cx="6" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="18" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="18" cy="18" r="2.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8.5 11L15.5 7M8.5 13L15.5 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "Redux Toolkit":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-[#0c0c0c]/80`} aria-hidden="true">
          <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(30 12 12)" stroke="currentColor" strokeWidth="1.6" />
          <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(-30 12 12)" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="12" cy="12" r="2" fill="currentColor" />
        </svg>
      );
    case "Zustand":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="6.5" cy="7" r="3" fill="#6B4C35" />
          <circle cx="17.5" cy="7" r="3" fill="#6B4C35" />
          <circle cx="6.5" cy="7" r="1.4" fill="#D4A373" />
          <circle cx="17.5" cy="7" r="1.4" fill="#D4A373" />
          <circle cx="12" cy="13.5" r="7.5" fill="#78583A" />
          <ellipse cx="12" cy="15.5" rx="3.8" ry="2.8" fill="#E8D5B7" />
          <circle cx="9.2" cy="12" r="1.1" fill="#181818" />
          <circle cx="14.8" cy="12" r="1.1" fill="#181818" />
          <ellipse cx="12" cy="14.5" rx="1.4" ry="1" fill="#2B1D12" />
          <path d="M10.8 16.5C11.5 17.1 12.5 17.1 13.2 16.5" stroke="#2B1D12" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case "TanStack Query":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-[#0c0c0c]/80`} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.7" />
          <path d="M7 14C9.5 11.5 14.5 11.5 17 14M8.5 10C10.5 8 13.5 8 15.5 10" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "GSAP":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#0AE448" />
          <path d="M16.5 9.2C15.6 7.8 14 7 12 7C8.9 7 6.8 9.2 6.8 12C6.8 14.8 8.9 17 12 17C14.7 17 16.7 15.3 17 12.6H12.2V10.7" stroke="#0C0C0C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "React Hook Form":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-[#0c0c0c]/80`} aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" stroke="currentColor" strokeWidth="1.7" />
          <path d="M8 9H16M8 13H13M8 17H11" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "Zod":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-[#0c0c0c]/80`} aria-hidden="true">
          <path d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M8.5 9.5H15.5L8.5 14.5H15.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Axios":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-[#0c0c0c]/80`} aria-hidden="true">
          <path d="M12 4L19 19H15.2L12 12L8.8 19H5L12 4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
      );
    case "Lucide React":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-[#0c0c0c]/80`} aria-hidden="true">
          <path d="M12 3L14.5 9.5L21 12L14.5 14.5L12 21L9.5 14.5L3 12L9.5 9.5L12 3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
      );
    case "shadcn/ui":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-[#0c0c0c]/80`} aria-hidden="true">
          <path d="M19 5L5 19M19 12L12 19" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case "Recharts":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#22B5BF" />
          <path d="M7 17V12M11 17V8M15 17V13M18 17V6" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "React Three Fiber":
    case "Three.js":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-[#0c0c0c]/80`} aria-hidden="true">
          <path d="M12 3L21 19H3L12 3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M12 9L16.5 17H7.5L12 9Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case "Spectra":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#5733FF" />
          <path d="M15.5 8.5C15.5 7.4 14.2 6.5 12 6.5C9.8 6.5 8.5 7.5 8.5 8.8C8.5 10.3 10.2 10.9 12.2 11.4C14.2 11.9 15.8 12.6 15.8 14.3C15.8 15.9 14.3 17 12 17C9.7 17 8.2 16 8.2 14.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "Kadence Blocks":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#0073E6" />
          <path d="M8 6.5V17.5M16 6.5L10.5 12L16 17.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "WPBakery":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#0073AA" />
          <path d="M5.5 8L8 16L12 10L16 16L18.5 8" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "ACF Pro":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#00E4BC" />
          <path d="M8.5 8.5L5.5 12L8.5 15.5M15.5 8.5L18.5 12L15.5 15.5M13.5 7.5L10.5 16.5" stroke="#0C0C0C" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Secure Custom Fields":
    case "SCF":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 2.5L19.5 5.5V11.5C19.5 16.2 16.3 19.9 12 21.5C7.7 19.9 4.5 16.2 4.5 11.5V5.5L12 2.5Z" fill="#3858E9" />
          <path d="M9.5 12L11.2 13.7L14.8 10.1" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Gravity Forms":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#F15A29" />
          <path d="M16 9.5C15.1 8.3 13.7 7.5 12 7.5C9.2 7.5 7.2 9.5 7.2 12C7.2 14.5 9.2 16.5 12 16.5C14.4 16.5 16.2 15 16.5 12.5H12V10.5" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Contact Form 7":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#0085BA" />
          <path d="M5.5 8.5L12 13L18.5 8.5M5.5 8.5V15.5H18.5V8.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "WP Mail SMTP":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#E27730" />
          <path d="M5.5 8.5L12 13L18.5 8.5M5.5 8.5V15.5H18.5V8.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Rank Math":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#6C5CE7" />
          <path d="M6.5 15.5L10 11.5L13 13.5L17.5 8.5M17.5 8.5H14.5M17.5 8.5V11.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "WP Rocket":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#F56640" />
          <path d="M15.5 6.5C13.2 6.8 11 8.2 9.5 10.5L7.5 10.8L6.5 12.8L9 13.5L10.5 15L11.2 17.5L13.2 16.5L13.5 14.5C15.8 13 17.2 10.8 17.5 8.5L15.5 6.5Z" fill="#FFFFFF" />
          <circle cx="13.5" cy="10.5" r="1.1" fill="#F56640" />
        </svg>
      );
    case "LiteSpeed Cache":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#0066B3" />
          <path d="M13.5 5L7 13H12L10.5 19L17 11H12L13.5 5Z" fill="#FFC107" />
        </svg>
      );
    case "WebP Optimization":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#2563EB" />
          <path d="M6 16L10 11.5L13 14.5L15.5 12L18 16" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="8.5" cy="8.5" r="1.3" fill="#FFFFFF" />
        </svg>
      );
    case "WPGraphQL":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <polygon points="12,2.5 20.2,7.2 20.2,16.8 12,21.5 3.8,16.8 3.8,7.2" fill="#3F1F4E" />
          <polygon points="12,5.5 17.6,15.5 6.4,15.5" stroke="#E10098" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="12" cy="5.5" r="1.4" fill="#E10098" />
          <circle cx="17.6" cy="15.5" r="1.4" fill="#E10098" />
          <circle cx="6.4" cy="15.5" r="1.4" fill="#E10098" />
        </svg>
      );
    case "AOS":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#0F172A" />
          <path d="M12 6L17 16H14.2L12 11.4L9.8 16H7L12 6Z" fill="#38BDF8" />
          <path d="M9.5 14H14.5" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "Lenis":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#141414" />
          <path d="M8.5 6.5V15.5C8.5 16.6 9.4 17.5 10.5 17.5H16" stroke="#FF98A2" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="15.5" cy="8.5" r="2" fill="#FF98A2" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-[#0c0c0c]/80`} aria-hidden="true">
          <circle cx="12" cy="12" r="7" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
  }
};

export const TechLogo = ({
  name,
  icon,
  slug,
  className = "w-5 h-5 md:w-[22px] md:h-[22px] object-contain shrink-0",
}: TechLogoProps) => {
  if (icon) {
    return (
      <Image
        src={icon}
        alt=""
        width={32}
        height={32}
        draggable={false}
        className={className}
      />
    );
  }

  if (slug) {
    return (
      <Image
        src={`/images/tech/${slug}.svg`}
        alt=""
        width={32}
        height={32}
        draggable={false}
        className={className}
      />
    );
  }

  return <TechVectorLogo name={name} className={className} />;
};
