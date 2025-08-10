'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { BookOpen, FileText, ArrowRight, AlertTriangle } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import type { Resource } from '@/lib/types';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const mockResources: Resource[] = [
  { id: 'p1', titleKey: 'resource_p1_title', descriptionKey: 'resource_p1_desc', link: '#', type: 'Pamphlet' },
  { id: 'p2', titleKey: 'resource_p2_title', descriptionKey: 'resource_p2_desc', link: '#', type: 'Pamphlet' },
  { id: 'a1', titleKey: 'resource_a1_title', descriptionKey: 'resource_a1_desc', link: '#', type: 'Article' },
  { id: 'a2', titleKey: 'resource_a2_title', descriptionKey: 'resource_a2_desc', link: '#', type: 'Article' },
  { id: 'p3', titleKey: 'resource_p3_title', descriptionKey: 'resource_p3_desc', link: '#', type: 'Pamphlet' },
  { id: 'a3', titleKey: 'resource_a3_title', descriptionKey: 'resource_a3_desc', link: '#', type: 'Article' },
];

const extraTranslations = {
  en: {
    resource_p1_title: "Living Sober",
    resource_p1_desc: "A booklet on how to live sober on a day-to-day basis.",
    resource_p2_title: "This is A.A.",
    resource_p2_desc: "An introduction to the A.A. program.",
    resource_a1_title: "The 12 Steps Illustrated",
    resource_a1_desc: "A visual guide and explanation of the 12 steps.",
    resource_a2_title: "Finding a Sponsor",
    resource_a2_desc: "Guidance on the importance of sponsorship in recovery.",
    resource_p3_title: "A.A. for the Woman",
    resource_p3_desc: "Experiences of women in A.A.",
    resource_a3_title: "Understanding Anonymity",
    resource_a3_desc: "Why anonymity is the spiritual foundation of all our traditions."
  },
  tl: {
    resource_p1_title: "Pamumuhay na Matino",
    resource_p1_desc: "Isang booklet kung paano mamuhay nang matino sa araw-araw.",
    resource_p2_title: "Ito ang A.A.",
    resource_p2_desc: "Isang pagpapakilala sa programa ng A.A.",
    resource_a1_title: "Ang 12 Hakbang na may Larawan",
    resource_a1_desc: "Isang biswal na gabay at paliwanag sa 12 hakbang.",
    resource_a2_title: "Paghahanap ng Sponsor",
    resource_a2_desc: "Patnubay sa kahalagahan ng sponsorship sa paggaling.",
    resource_p3_title: "A.A. para sa Babae",
    resource_p3_desc: "Mga karanasan ng mga kababaihan sa A.A.",
    resource_a3_title: "Pag-unawa sa Anonymity",
    resource_a3_desc: "Bakit ang anonymity ang espirituwal na pundasyon ng lahat ng ating tradisyon."
  },
  vs: {
    resource_p1_title: "Pagkinabuhi nga Maayo",
    resource_p1_desc: "Usa ka basahon kon unsaon pagkinabuhi nga maayo sa adlaw-adlaw.",
    resource_p2_title: "Kini ang A.A.",
    resource_p2_desc: "Usa ka introduksyon sa programa sa A.A.",
    resource_a1_title: "Ang 12 ka Lakang nga Gihulagway",
    resource_a1_desc: "Usa ka biswal nga giya ug katin-awan sa 12 ka mga lakang.",
    resource_a2_title: "Pagpangita og Sponsor",
    resource_a2_desc: "Giya sa kamahinungdanon sa sponsorship sa pagkaayo.",
    resource_p3_title: "A.A. para sa Babaye",
    resource_p3_desc: "Mga kasinatian sa mga babaye sa A.A.",
    resource_a3_title: "Pagsabot sa Anonymity",
    resource_a3_desc: "Ngano nga ang anonymity mao ang espirituhanong sukaranan sa tanan natong mga tradisyon."
  }
}

export default function ResourcesPage() {
  const { t, language } = useTranslation();

  const getExtraTranslation = (key: string) => {
    // @ts-ignore
    return extraTranslations[language][key] || key;
  };

  const pamphlets = mockResources.filter(r => r.type === 'Pamphlet');
  const articles = mockResources.filter(r => r.type === 'Article');

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-primary font-headline">{t('nav_literature')}</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">{t('resources_intro')}</p>
      </div>

      <Alert className="mb-12 bg-secondary">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>{t('resources_translation_info_title')}</AlertTitle>
        <AlertDescription>
          {t('resources_translation_info_desc')}
        </AlertDescription>
      </Alert>

      <div>
        <h2 className="text-3xl font-bold font-headline text-accent mb-6 flex items-center gap-3"><FileText /> {t('resources_pamphlets')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pamphlets.map(resource => (
            <Card key={resource.id} className="flex flex-col hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle>{getExtraTranslation(resource.titleKey)}</CardTitle>
                <CardDescription>{getExtraTranslation(resource.descriptionKey)}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow"></CardContent>
              <div className="p-6 pt-0">
                 <Button asChild variant="link" className="text-accent-foreground group p-0">
                    <Link href={resource.link}>
                      {t('resource_view')}
                      <ArrowRight className="ml-2 h-4 w-4 transform transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-3xl font-bold font-headline text-accent mb-6 flex items-center gap-3"><BookOpen /> {t('resources_articles')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map(resource => (
            <Card key={resource.id} className="flex flex-col hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle>{getExtraTranslation(resource.titleKey)}</CardTitle>
                <CardDescription>{getExtraTranslation(resource.descriptionKey)}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow"></CardContent>
              <div className="p-6 pt-0">
                 <Button asChild variant="link" className="text-accent-foreground group p-0">
                    <Link href={resource.link}>
                      {t('resource_view')}
                      <ArrowRight className="ml-2 h-4 w-4 transform transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
