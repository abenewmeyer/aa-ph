
'use client';

import Link from 'next/link';
import { Menu } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { useIsMobile } from '@/hooks/use-mobile';
import React from 'react';

export function Header() {
  const { t } = useTranslation();
  const isMobile = useIsMobile();

  const navLinks = [
    { href: '/meetings', label: t('nav_meetings') },
    { href: '/convention', label: 'Convention' },
    { href: '/resources', label: t('nav_literature') },
    { href: '/community', label: t('nav_community') },
    { href: '/about', label: t('nav_about') },
    { href: '/events', label: t('nav_events') },
    { href: '/service', label: 'Service' },
    { href: '/contact', label: t('nav_contact') },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 print:hidden">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
           <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6 text-primary"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="m9.5 9 2 2.5 2.5-2.5" />
              <path d="m9.5 14 2.5-2.5 2.5 2.5" />
            </svg>
          <span className="font-bold sm:inline-block font-headline text-primary">{t('appName')}</span>
        </Link>

        {isMobile ? (
          <div className="flex-1 flex justify-end items-center gap-2">
             <LanguageSwitcher />
             <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <nav className="flex flex-col gap-4 mt-8">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="text-lg font-medium text-foreground hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        ) : (
          <>
            <nav className="flex-1 items-center space-x-6 text-sm font-medium hidden md:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="flex items-center justify-end">
              <LanguageSwitcher />
            </div>
          </>
        )}
      </div>
    </header>
  );
}
