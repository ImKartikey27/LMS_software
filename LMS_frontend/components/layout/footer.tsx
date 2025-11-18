import Link from 'next/link';
import { Logo } from '@/components/icons/logo';
import { WavyDivider } from './wavy-divider';

export function Footer() {
  return (
    <footer className="relative">
      <WavyDivider reverse={true} shadow={true} flip={false} topColor='#EDF7FF' bottomColor='#000C66' />
      {/* Main footer content */}
      <div className="bg-[#EDF7FF] pb-12">
        <div className="flex flex-col items-center">
          {/* Logo */}
          <div className="flex flex-col items-center mb-6">
            <Logo width={240} height={240} />
            <div className="flex items-baseline gap-1 mt-4">
              <span className="text-4xl font-normal text-[#000C66]">BLUE</span>
              <span className="text-4xl font-normal text-[#7B8FE8]">NELUMBO</span>
            </div>
          </div>

          {/* Contact US */}
          <h3 className="text-[#050A30] text-xl font-medium underline mb-8">
            CONTACT US
          </h3>

          {/* Social Media Icons */}
          <div className="flex gap-4 mb-12">
            {/* Instagram */}
            <a
              href="#"
              className="w-12 h-12 bg-[#000C66] rounded-lg flex items-center justify-center hover:bg-[#050A30] transition-colors"
              aria-label="Instagram"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-white"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" stroke="white" strokeWidth="2" fill="none" />
                <circle cx="12" cy="12" r="4" stroke="white" strokeWidth="2" fill="none" />
                <circle cx="17" cy="7" r="1" fill="white" />
              </svg>
            </a>

            {/* X (Twitter) */}
            <a
              href="#"
              className="w-12 h-12 bg-[#000C66] rounded-lg flex items-center justify-center hover:bg-[#050A30] transition-colors"
              aria-label="X (Twitter)"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
                  fill="white"
                />
              </svg>
            </a>

            {/* Facebook */}
            <a
              href="#"
              className="w-12 h-12 bg-[#000C66] rounded-lg flex items-center justify-center hover:bg-[#050A30] transition-colors"
              aria-label="Facebook"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"
                  fill="white"
                />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href="#"
              className="w-12 h-12 bg-[#000C66] rounded-lg flex items-center justify-center hover:bg-[#050A30] transition-colors"
              aria-label="LinkedIn"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"
                  fill="white"
                />
                <circle cx="4" cy="4" r="2" fill="white" />
              </svg>
            </a>
          </div>

          {/* Footer Links */}
          <nav className="flex flex-wrap justify-center gap-6 text-[#050A30] text-base font-medium">
            <Link href="#" className="hover:underline">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:underline">
              Careers
            </Link>
            <Link href="#" className="hover:underline">
              Terms & Conditions
            </Link>
            <Link href="#" className="hover:underline">
              Cookie Settings
            </Link>
            <Link href="#" className="hover:underline">
              Sitemap
            </Link>
            <Link href="#" className="hover:underline">
              Return & Refund Policy
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

