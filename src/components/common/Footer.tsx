'use client';

import Link from 'next/link';
import { useTranslation } from '@/hooks/useTranslation';

export function Footer() {
  const { t } = useTranslation();

  const navLinks = [
    { href: '/meetings', label: t('nav_meetings') },
    { href: '/resources', label: t('nav_literature') },
    { href: '/community', label: t('nav_community') },
    { href: '/about', label: t('nav_about') },
    { href: '/events', label: t('nav_events') },
    { href: '/contact', label: t('nav_contact') },
  ];

  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-lg text-primary font-headline">{t('appName')}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{t('home_hero_subtitle')}</p>
          </div>
          <div>
            <h3 className="font-bold text-lg text-primary font-headline">{t('nav_quick_links')}</h3>
            <ul className="mt-2 space-y-2">
              {navLinks.map(link => (
                <li key={link.href}><Link href={link.href} className="text-sm text-foreground hover:text-primary transition-colors">{link.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg text-primary font-headline">{t('nav_contact')}</h3>
            <ul className="mt-2 space-y-2">
              <li><Link href="/contact" className="text-sm text-foreground hover:text-primary transition-colors">{t('contact_title')}</Link></li>
              <li className="text-sm text-muted-foreground">{t('contact_hotline_number')}</li>
              <li className="text-sm text-muted-foreground">{t('contact_email_address')}</li>
            </ul>
          </div>
           <div>
            <h3 className="font-bold text-lg text-primary font-headline">Disclaimer</h3>
            <p className="mt-2 text-sm text-muted-foreground">This is a fictional app created for demonstration purposes and is not affiliated with Alcoholics Anonymous. It uses AI, which can make mistakes. Please consult a professional for medical advice.</p>
          </div>
        </div>
        <div className="mt-8 border-t pt-4 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} {t('appName')}. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
