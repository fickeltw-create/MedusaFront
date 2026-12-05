'use client';

import Link from 'next/link';
import { Facebook, Instagram, Linkedin } from 'lucide-react';
import { useI18n } from '@/lib/i18n';

const SOCIALS = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/61594290516753/videos/29696824556602836/',
    Icon: Facebook,
  },
  {
    label: 'LinkedIn',
    href: 'https://be.linkedin.com/in/modura-construction-b32660437',
    Icon: Linkedin,
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/reel/DeRaqrYKlvY/',
    Icon: Instagram,
  },
];

export default function Footer() {
  const { t } = useI18n();
  
  const footerLinks = [
    { href: '/shop', label: t.footer.links.catalog },
    { href: '/catalogue', label: t.footer.links.catalog },
    { href: '/contact', label: t.nav.contact },
  ];

  return (
    <footer className="border-t border-gray-100 bg-white">
      <div className="container-wide py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_0.6fr]">
          <div>
            <p className="font-syne font-bold text-2xl text-[#0f172a] mb-3">MODURA</p>
            <p className="max-w-xl text-gray-500">
              {t.footer.slogan}
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold text-[#0f172a] mb-4">{t.footer.quickLinks}</p>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-gray-500 hover:text-[#2563eb] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-gray-100">
          <ul className="flex items-center gap-2.5">
            {SOCIALS.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition-colors hover:border-[#2563EB] hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]/40"
                >
                  <Icon size={18} strokeWidth={1.75} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}