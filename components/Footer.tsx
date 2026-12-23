'use client';

import Link from 'next/link';
import { useLanguage } from '@/components/LanguageProvider';
import type { Messages } from '@/lib/i18n/messages';

const filledIcon = (path: string) => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d={path} />
  </svg>
);

const socialLinks = (t: Messages['footer']) => [
  {
    label: t.website,
    href: 'https://www.mededafrica.org/',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
  },
  {
    label: t.on('X'),
    href: 'https://x.com/coms_africa',
    icon: filledIcon(
      'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z'
    ),
  },
  {
    label: t.on('Instagram'),
    href: 'https://www.instagram.com/coms__africa/',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: t.on('LinkedIn'),
    href: 'https://www.linkedin.com/company/coms-a/',
    icon: filledIcon(
      'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452z'
    ),
  },
  {
    label: t.on('Facebook'),
    href: 'https://www.facebook.com/share/1L6pPdHkXs/',
    icon: filledIcon(
      'M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4z'
    ),
  },
];

export default function Footer() {
  const t = useLanguage().m.footer;
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img
              src="/mededlogo.png"
              alt="MedEd Africa Logo"
              className="h-16 w-auto"
            />
          </div>

          {/* Social Media Icons */}
          <div className="flex gap-3">
            {socialLinks(t).map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-primary-500 hover:bg-primary-600 text-white rounded flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500"
                aria-label={label}
              >
                {icon}
              </a>
            ))}
          </div>

          {/* Address */}
          <div className="text-right text-sm text-gray-600">
            <p className="font-medium"></p>
            <p>
              Consortium of Medical schools - Africa Secretariat,
              <br />
              Kigali Heights | 5th Floor, KG 7 Ave
            </p>
            <p>P.O. Box 3456, Kigali, Rwanda</p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-6 pt-6 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-600">
          <div className="flex gap-6 uppercase">
            <Link
              href="https://smartevent.rw/privacy-policy"
              target="_blank"
              className="hover:text-primary-500 transition-colors"
            >
              {t.privacy}
            </Link>
            <Link
              href="https://smartevent.rw/terms-of-use"
              target="_blank"
              className="hover:text-primary-500 transition-colors"
            >
              {t.terms}
            </Link>
          </div>
          <div>{t.rights}</div>
        </div>
      </div>
    </footer>
  );
}
