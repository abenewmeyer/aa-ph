'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useTranslation } from '@/hooks/useTranslation';
import { MessageSquareHeart } from 'lucide-react';

export default function CommunityPage() {
  const { t } = useTranslation();

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-primary font-headline">{t('community_title')}</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-foreground/80">{t('community_intro')}</p>
      </div>

      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline text-2xl">
            <MessageSquareHeart className="h-8 w-8 text-primary" />
            {t('community_forum_title')}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-foreground/90">
          <p>{t('community_placeholder')}</p>
          <div className="mt-6 p-8 text-center bg-muted rounded-lg">
             <p className="text-muted-foreground">{t('community_coming_soon')}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
