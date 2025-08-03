'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Phone, Mail, MapPin } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';

export default function ContactPage() {
  const { t } = useTranslation();

  const contactInfo = [
    {
      icon: <Phone className="h-8 w-8 text-primary" />,
      title: t('contact_hotline_title'),
      description: t('contact_hotline_desc'),
      content: t('contact_hotline_number'),
    },
    {
      icon: <Mail className="h-8 w-8 text-primary" />,
      title: t('contact_email_title'),
      description: t('contact_email_desc'),
      content: t('contact_email_address'),
    },
    {
      icon: <MapPin className="h-8 w-8 text-primary" />,
      title: t('contact_hq_title'),
      description: t('contact_hq_desc'),
      content: t('contact_hq_address'),
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-primary font-headline">{t('contact_title')}</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">{t('contact_intro')}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {contactInfo.map((item, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center items-center">
              <div className="mb-4 rounded-full bg-primary/10 p-4">{item.icon}</div>
              <CardTitle className="font-headline text-xl">{item.title}</CardTitle>
              <CardDescription>{item.description}</CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <p className="font-semibold text-accent">{item.content}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
