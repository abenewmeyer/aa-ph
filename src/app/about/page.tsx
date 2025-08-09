'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useTranslation } from '@/hooks/useTranslation';
import { Users, Book, Shield } from 'lucide-react';

export default function AboutPage() {
  const { t } = useTranslation();

  const principles = [
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: t('about_p1_title'),
      description: t('about_p1_desc'),
    },
    {
      icon: <Book className="h-8 w-8 text-primary" />,
      title: t('about_p2_title'),
      description: t('about_p2_desc'),
    },
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: t('about_p3_title'),
      description: t('about_p3_desc'),
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-primary font-headline">{t('about_title')}</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-foreground/80">{t('about_intro')}</p>
      </div>

      <Card className="mb-12">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">{t('about_what_is_aa')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-foreground/90">
          <p>{t('about_what_is_aa_p1')}</p>
          <p>{t('about_what_is_aa_p2')}</p>
        </CardContent>
      </Card>

       <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-primary font-headline">{t('about_principles_title')}</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {principles.map((principle, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader className="items-center">
                    <div className="mb-4 rounded-full bg-primary/10 p-4">{principle.icon}</div>
                    <CardTitle className="font-headline text-xl">{principle.title}</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">{principle.description}</p>
                </CardContent>
            </Card>
        ))}
      </div>
    </div>
  );
}
