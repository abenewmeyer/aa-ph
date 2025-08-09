'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { useTranslation } from '@/hooks/useTranslation';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

type Event = {
  date: Date;
  title: string;
  description: string;
};

const mockEvents: Event[] = [
  { date: new Date(2024, 7, 15), title: "Speaker Meeting", description: "Join us for a special speaker meeting at the main hall." },
  { date: new Date(2024, 7, 22), title: "Anniversary Celebration", description: "Celebrating 5 years of the Sunrise Sobriety group." },
  { date: new Date(2024, 8, 1), title: "Service Workshop", description: "Learn more about service opportunities in our community." },
];

export default function EventsPage() {
  const { t } = useTranslation();
  const [date, setDate] = useState<Date | undefined>(new Date());

  const selectedEvents = date ? mockEvents.filter(event => format(event.date, 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')) : [];
  
  const eventDays = mockEvents.map(event => event.date);

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-primary font-headline">{t('nav_events')}</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">{t('events_intro')}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <Card>
            <CardContent className="p-0">
               <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-md"
                modifiers={{
                    events: eventDays
                }}
                modifiersStyles={{
                    events: {
                        color: 'hsl(var(--primary-foreground))',
                        backgroundColor: 'hsl(var(--primary))'
                    }
                }}
              />
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-bold font-headline text-accent">
                {t('events_on')} {date ? format(date, 'PPP') : '...'}
            </h2>
            {selectedEvents.length > 0 ? (
                selectedEvents.map((event, index) => (
                    <Card key={index} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                        <CardTitle className="text-accent">{event.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p>{event.description}</p>
                    </CardContent>
                    </Card>
                ))
            ) : (
                <p>{t('events_none')}</p>
            )}
        </div>
      </div>
    </div>
  );
}
