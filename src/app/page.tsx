'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { ArrowRight, BookOpen, HeartHandshake, MapPin, Users } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';

export default function Home() {
  const { t } = useTranslation();

  const features = [
    {
      icon: <MapPin className="h-10 w-10 text-primary" />,
      title: t('home_meetings_title'),
      description: t('home_meetings_desc'),
      link: '/meetings',
    },
    {
      icon: <BookOpen className="h-10 w-10 text-primary" />,
      title: t('home_resources_title'),
      description: t('home_resources_desc'),
      link: '/resources',
    },
    {
      icon: <Users className="h-10 w-10 text-primary" />,
      title: t('nav_about'),
      description: t('home_about_desc'),
      link: '/about',
    },
    {
      icon: <HeartHandshake className="h-10 w-10 text-primary" />,
      title: t('home_contact_title'),
      description: t('home_contact_desc'),
      link: '/contact',
    },
  ];

  return (
    <div className="flex flex-col items-center">
      <section className="w-full bg-primary/10 py-20 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-primary md:text-6xl font-headline">
            {t('home_hero_title')}
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-foreground/80 md:text-xl">
            {t('home_hero_subtitle')}
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/meetings">{t('home_hero_cta1')}</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/resources">{t('home_hero_cta2')}</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="w-full py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary font-headline">{t('home_features_title')}</h2>
            <p className="mt-2 text-lg text-foreground/70">{t('home_features_subtitle')}</p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <Card key={feature.title} className="flex flex-col hover:shadow-lg transition-shadow">
                <CardHeader className="items-center text-center">
                  <div className="mb-4 rounded-full bg-primary/10 p-4">{feature.icon}</div>
                  <CardTitle className="font-headline text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow text-center">
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
                <div className="p-6 pt-0">
                  <Button asChild variant="link" className="text-accent-foreground group">
                    <Link href={feature.link}>
                      {t('learn_more')}
                      <ArrowRight className="ml-2 h-4 w-4 transform transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-card py-16 md:py-24">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <Image
              src="https://picsum.photos/seed/1/600/400"
              alt="Community Support"
              width={600}
              height={400}
              className="rounded-lg shadow-md"
              data-ai-hint="community support"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-primary font-headline">{t('home_community_title')}</h2>
            <p className="mt-4 text-lg text-foreground/80">
              {t('home_community_desc')}
            </p>
          </div>
        </div>
      </section>
      
      <section className="w-full bg-background py-16 md:py-24">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
           <div className="md:order-2">
            <Image
              src="https://picsum.photos/seed/2/600/400"
              alt="Recovery Journey"
              width={600}
              height={400}
              className="rounded-lg shadow-md"
              data-ai-hint="serene path"
            />
          </div>
          <div className="md:order-1">
            <h2 className="text-3xl font-bold text-primary font-headline">{t('home_journey_title')}</h2>
            <p className="mt-4 text-lg text-foreground/80">
                {t('home_journey_desc')}
            </p>
          </div>
        </div>
      </section>
      
       <section className="w-full bg-card py-16 md:py-24">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <Image
              src="https://picsum.photos/seed/3/600/400"
              alt="AA Literature"
              width={600}
              height={400}
              className="rounded-lg shadow-md"
              data-ai-hint="open book"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-primary font-headline">{t('home_literature_title')}</h2>
            <p className="mt-4 text-lg text-foreground/80">
                {t('home_literature_desc')}
            </p>
             <Button asChild size="lg" variant="link" className="px-0">
              <Link href="/resources">{t('home_hero_cta2')}</Link>
            </Button>
          </div>
        </div>
      </section>

    </div>
  );
}
