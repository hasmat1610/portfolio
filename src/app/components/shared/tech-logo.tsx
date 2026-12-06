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
    case "JavaScript (ES6+)":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            fill="#F7DF1E"
            d="M6 6H42V42H6V6Z"
          />
          <path
            fill="#0C0C0C"
            d="M39.05 33.414C38.788 31.772 37.718 30.392 34.546 29.104C33.442 28.586 32.216 28.228 31.848 27.396C31.712 26.9 31.692 26.632 31.78 26.338C32.006 25.37 33.154 25.08 34.054 25.348C34.64 25.528 35.18 25.978 35.518 26.7C37.068 25.686 37.068 25.686 38.15 25.012C37.744 24.384 37.542 24.11 37.272 23.84C36.326 22.784 35.066 22.244 33.02 22.29L31.964 22.424C30.95 22.672 29.982 23.214 29.398 23.932C27.688 25.868 28.182 29.242 30.252 30.64C32.298 32.17 35.294 32.506 35.676 33.946C36.036 35.702 34.372 36.264 32.726 36.062C31.512 35.79 30.836 35.184 30.094 34.058L27.35 35.634C27.664 36.352 28.024 36.668 28.564 37.298C31.174 39.93 37.7 39.796 38.87 35.79C38.912 35.656 39.23 34.734 38.982 33.316L39.05 33.414ZM25.576 22.546H22.204C22.204 25.452 22.19 28.342 22.19 31.254C22.19 33.102 22.284 34.798 21.982 35.32C21.488 36.354 20.21 36.222 19.632 36.038C19.038 35.746 18.736 35.34 18.386 34.756C18.292 34.6 18.222 34.464 18.196 34.464L15.46 36.152C15.918 37.098 16.586 37.91 17.448 38.426C18.73 39.192 20.452 39.44 22.256 39.036C23.432 38.696 24.446 37.998 24.972 36.918C25.74 35.524 25.576 33.812 25.57 31.9C25.586 28.818 25.57 25.734 25.57 22.63L25.576 22.546Z"
          />
        </svg>
      );
    case "Supabase":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M13.3 21.1C12.7 21.8 11.5 21.4 11.5 20.5V13.5H4.8C3.9 13.5 3.4 12.4 4 11.7L11.7 2.9C12.3 2.2 13.5 2.6 13.5 3.5V10.5H20.2C21.1 10.5 21.6 11.6 21 12.3L13.3 21.1Z"
            fill="#3ECF8E"
          />
        </svg>
      );
    case "Prisma":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-[#0c0c0c]`} aria-hidden="true">
          <path
            d="M12.5 3L20 17.5L11.5 21L4 16.5L12.5 3Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M12.5 3L11.5 21" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "Auth.js":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-[#0c0c0c]/85`} aria-hidden="true">
          <path
            d="M12 3L19 6V11.5C19 16 16 19.6 12 21C8 19.6 5 16 5 11.5V6L12 3Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="11" r="1.8" fill="currentColor" />
          <path d="M12 12.8V15.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "TanStack Table":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-[#0c0c0c]/85`} aria-hidden="true">
          <rect x="3.5" y="4.5" width="17" height="15" stroke="currentColor" strokeWidth="1.7" />
          <path d="M3.5 9.5H20.5M3.5 14.5H20.5M9.5 9.5V19.5" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
    case "Radix UI":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-[#0c0c0c]`} aria-hidden="true">
          <path d="M5 4H11V10H5V4Z" fill="currentColor" />
          <circle cx="16.5" cy="7" r="3" fill="currentColor" />
          <path d="M11 12H5C5 15.3 7.7 18 11 18V12Z" fill="currentColor" />
        </svg>
      );
    case "Playwright":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4 6.5C4 5.4 4.9 4.5 6 4.5H12.5C13.6 4.5 14.5 5.4 14.5 6.5V12C14.5 15 12.2 17.5 9.25 17.5C6.3 17.5 4 15 4 12V6.5Z"
            fill="#2EAD33"
          />
          <circle cx="7.4" cy="9.5" r="1" fill="#FFFFFF" />
          <circle cx="11.1" cy="9.5" r="1" fill="#FFFFFF" />
          <path d="M7.5 13C8.5 14 10 14 11 13" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" />
          <path
            d="M11.5 9.5C11.5 8.4 12.4 7.5 13.5 7.5H18C19.1 7.5 20 8.4 20 9.5V14C20 17 17.7 19.5 14.75 19.5C13.3 19.5 12 18.9 11 17.9"
            stroke="#E2574C"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
    case "Custom Themes (PHP)":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-[#4F5B93]`} aria-hidden="true">
          <path d="M8 8L4 12L8 16M16 8L20 12L16 16M13.5 6L10.5 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "WPBakery":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-[#0073AA]`} aria-hidden="true">
          <rect x="3.5" y="4" width="7.5" height="7" stroke="currentColor" strokeWidth="1.7" />
          <rect x="13" y="4" width="7.5" height="7" stroke="currentColor" strokeWidth="1.7" />
          <rect x="3.5" y="13" width="17" height="7" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
    case "Spectra":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-[#5B47FB]`} aria-hidden="true">
          <path d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="2.5" fill="currentColor" />
        </svg>
      );
    case "Kadence Blocks":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-[#2B6CB0]`} aria-hidden="true">
          <path d="M6 4V20M18 4L10 12L18 20" stroke="currentColor" strokeWidth="2.1" strokeLinecap="square" strokeLinejoin="miter" />
        </svg>
      );
    case "ACF Pro":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-[#00D3A9]`} aria-hidden="true">
          <rect x="3.5" y="4.5" width="17" height="15" stroke="currentColor" strokeWidth="1.8" />
          <path d="M7.5 9.5H16.5M7.5 14.5H13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "Contact Form 7":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-[#0c0c0c]/85`} aria-hidden="true">
          <rect x="3.5" y="5.5" width="17" height="13" stroke="currentColor" strokeWidth="1.7" />
          <path d="M4 6.5L12 12.5L20 6.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Gravity Forms":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-[#F15A29]`} aria-hidden="true">
          <path d="M12 3.5L19.5 7.8V16.2L12 20.5L4.5 16.2V7.8L12 3.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M14.5 9.5H10.5C9.4 9.5 8.5 10.4 8.5 11.5V12.5C8.5 13.6 9.4 14.5 10.5 14.5H14.5V12H12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "Rank Math":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-[#6D4AFF]`} aria-hidden="true">
          <path d="M4 17L9.5 11.5L13.5 15L20 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 7.5H20V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "WP Rocket":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-[#F56537]`} aria-hidden="true">
          <path d="M14.5 4C18 4 20 6 20 9.5C20 13 15.5 16.5 12 18L6 12C7.5 8.5 11 4 14.5 4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <circle cx="14.5" cy="9.5" r="1.5" fill="currentColor" />
          <path d="M6 15L4 20L9 18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "LiteSpeed Cache":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-[#00A3E0]`} aria-hidden="true">
          <path d="M13 3L5 14H12L11 21L19 10H12L13 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
    case "WP REST API":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-[#0c0c0c]/85`} aria-hidden="true">
          <path d="M7 7H4V17H7M17 7H20V17H17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
          <circle cx="9.5" cy="12" r="1.2" fill="currentColor" />
          <circle cx="12" cy="12" r="1.2" fill="currentColor" />
          <circle cx="14.5" cy="12" r="1.2" fill="currentColor" />
        </svg>
      );
    case "WPGraphQL":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-[#E10098]`} aria-hidden="true">
          <polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <polygon points="12,5 18.5,16 5.5,16" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        </svg>
      );
    case "Design Tokens":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="7" height="7" fill="#FF4D1C" />
          <rect x="13" y="4" width="7" height="7" fill="#0C0C0C" />
          <rect x="4" y="13" width="7" height="7" stroke="#0C0C0C" strokeWidth="1.7" />
          <circle cx="16.5" cy="16.5" r="3.5" fill="#FF4D1C" fillOpacity="0.25" stroke="#FF4D1C" strokeWidth="1.5" />
        </svg>
      );
    case "WCAG 2.2":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-[#005A9C]`} aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="12" cy="7.5" r="1.3" fill="currentColor" />
          <path d="M7.5 10.5H16.5M12 10.5V14.5M12 14.5L9.5 18M12 14.5L14.5 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "WAVE":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-[#1A73E8]`} aria-hidden="true">
          <path d="M3 10C5.5 7 8 7 10.5 10C13 13 15.5 13 18 10C19.2 8.5 20.2 8 21 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M3 15.5C5.5 12.5 8 12.5 10.5 15.5C13 18.5 15.5 18.5 18 15.5C19.2 14 20.2 13.5 21 13.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
        </svg>
      );
    case "WP-CLI":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-[#0c0c0c]`} aria-hidden="true">
          <rect x="3" y="4.5" width="18" height="15" stroke="currentColor" strokeWidth="1.7" />
          <path d="M7 9.5L10.5 12L7 14.5M12 14.5H16.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Core Web Vitals":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-[#0CCE6B]`} aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.9" />
          <path d="M8.5 12.5L11 15L16 9.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Chrome DevTools":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-[#4285F4]`} aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="12" cy="12" r="3.5" fill="currentColor" />
          <path d="M12 8.5H20.2M8.9 13.7L4.8 6.8M15.1 13.7L11 20.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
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
