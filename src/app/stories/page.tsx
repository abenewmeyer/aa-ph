'use client';

import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/hooks/useTranslation';
import type { Story } from '@/lib/types';
import { Quote } from 'lucide-react';

const mockStories: Story[] = [
    { id: '1', titleKey: 'story1_title', author: 'Jane D.', storyKey: 'story1_content' },
    { id: '2', titleKey: 'story2_title', author: 'Mark S.', storyKey: 'story2_content' },
    { id: '3', titleKey: 'story3_title', author: 'Anonymous', storyKey: 'story3_content' },
];

const extraTranslations = {
    en: {
        story1_title: "My First 90 Days",
        story1_content: "The first 90 days were the hardest, but with the support of my group, I made it through. Each day is a new victory...",
        story2_title: "Finding Peace in the Program",
        story2_content: "I came to A.A. a broken man. The steps helped me to not only stop drinking but to find a sense of peace I never thought possible.",
        story3_title: "A Grateful Heart",
        story3_content: "Today, I'm grateful for the simple things: a sunny day, a conversation with a friend, and another 24 hours of sobriety."
    },
    tl: {
        story1_title: "Ang Aking Unang 90 Araw",
        story1_content: "Ang unang 90 araw ang pinakamahirap, ngunit sa suporta ng aking grupo, nalampasan ko ito. Bawat araw ay isang bagong tagumpay...",
        story2_title: "Paghahanap ng Kapayapaan sa Programa",
        story2_content: "Dumating ako sa A.A. na isang sirang tao. Tinulungan ako ng mga hakbang na hindi lamang huminto sa pag-inom kundi makahanap din ng kapayapaan na hindi ko akalaing posible.",
        story3_title: "Isang Pusong Mapagpasalamat",
        story3_content: "Ngayon, nagpapasalamat ako sa mga simpleng bagay: isang maaraw na araw, isang pag-uusap sa isang kaibigan, at isa pang 24 na oras ng pagiging matino."
    },
    vs: {
        story1_title: "Akong Unang 90 ka Adlaw",
        story1_content: "Ang unang 90 ka adlaw mao ang pinakalisud, apan sa suporta sa akong grupo, nalampusan nako kini. Matag adlaw usa ka bag-ong kadaugan...",
        story2_title: "Pagpangita og Kalinaw sa Programa",
        story2_content: "Miabot ko sa A.A. nga usa ka guba nga tawo. Ang mga lakang nakatabang kanako dili lamang sa paghunong sa pag-inom apan sa pagpangita usab sa usa ka pagbati sa kalinaw nga wala nako damha nga posible.",
        story3_title: "Usa ka Mapasalamaton nga Kasingkasing",
        story3_content: "Karon, mapasalamaton ko sa yano nga mga butang: usa ka adlaw nga masidlak, usa ka panag-istoryahanay sa usa ka higala, ug lain nga 24 ka oras sa pagka-maayo."
    }
};

export default function StoriesPage() {
  const { t, language } = useTranslation();

  const getExtraTranslation = (key: string) => {
    return extraTranslations[language][key] || key;
  };

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-primary font-headline">{t('stories_title')}</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">{t('stories_intro')}</p>
        <Button asChild className="mt-6">
          <Link href="/share">{t('stories_cta')}</Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mockStories.map((story) => (
          <Card key={story.id} className="flex flex-col hover:shadow-lg transition-shadow">
            <CardHeader>
              <Quote className="h-8 w-8 text-accent" />
              <CardTitle className="pt-2 font-headline">{getExtraTranslation(story.titleKey)}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-muted-foreground italic">"{getExtraTranslation(story.storyKey)}"</p>
            </CardContent>
            <div className="p-6 pt-0">
                <CardDescription>{t('story_by')} {story.author}</CardDescription>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
