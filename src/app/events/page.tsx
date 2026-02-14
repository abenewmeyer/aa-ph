'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { useTranslation } from '@/hooks/useTranslation';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Ticket, CalendarDays, CalendarPlus } from 'lucide-react';

type Event = {
  date: Date;
  title: string;
  description: string;
};

const mockEvents: Event[] = [
  { date: new Date(2024, 7, 15), title: "Speaker Meeting", description: "Join us for a special speaker meeting at the main hall." },
  { date: new Date(2024, 7, 22), title: "Anniversary Celebration", description: "Celebrating 5 years of the Sunrise Sobriety group." },
  { date: new Date(2024, 8, 1), title: "Service Workshop", description: "Learn more about service opportunities in our community." },
  { date: new Date(2026, 1, 6), title: "Trudging the Road of Happy Destiny Convention", description: "Day 1 of the Digos City convention." },
  { date: new Date(2026, 1, 7), title: "Trudging the Road of Happy Destiny Convention", description: "Day 2 of the Digos City convention." },
  { date: new Date(2026, 1, 8), title: "Trudging the Road of Happy Destiny Convention", description: "Day 3 of the Digos City convention." },
  { date: new Date(2027, 1, 5), title: "42nd AA Philippines National Convention", description: "Day 1 of the Dumaguete convention." },
  { date: new Date(2027, 1, 6), title: "42nd AA Philippines National Convention", description: "Day 2 of the Dumaguete convention." },
  { date: new Date(2027, 1, 7), title: "42nd AA Philippines National Convention", description: "Day 3 of the Dumaguete convention." },
];

export default function EventsPage() {
  const { t } = useTranslation();
  const [date, setDate] = useState<Date | undefined>(new Date());

  const selectedEvents = date ? mockEvents.filter(event => format(event.date, 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')) : [];
  
  const eventDays = mockEvents.map(event => event.date);

  const convention2027 = {
    title: "42nd AA Philippines National Convention",
    start: new Date('2027-02-05').toISOString(),
    end: new Date('2027-02-08').toISOString(),
    description: "More information to follow as it is received.",
    location: "Dumaguete"
  };

  const convention2026 = {
    title: "Trudging the Road of Happy Destiny",
    start: new Date('2026-02-06').toISOString(),
    end: new Date('2026-02-09').toISOString(),
    description: "Join us for a weekend of fellowship, recovery, and hope.",
    location: "St. Benedict's Retreat House, Digos City"
  };

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-primary font-headline">{t('nav_events')}</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">{t('events_intro')}</p>
      </div>
      
      <Card className="mb-12 bg-secondary border-primary/50 border-2">
        <CardHeader>
            <div className="flex items-center gap-4">
                <CalendarDays className="h-10 w-10 text-primary"/>
                <div>
                    <CardTitle className="text-2xl font-headline text-primary">{convention2027.title}</CardTitle>
                    <CardDescription>February 5-7, 2027 in {convention2027.location}.</CardDescription>
                </div>
            </div>
        </CardHeader>
        <CardContent>
             <div className="flex flex-wrap gap-4 items-center">
                <p className="text-muted-foreground flex-grow">{convention2027.description}</p>
                 <Button asChild variant="outline">
                    <Link href={`/api/calendar?title=${encodeURIComponent(convention2027.title)}&start=${convention2027.start}&end=${convention2027.end}&description=${encodeURIComponent(convention2027.description)}&location=${encodeURIComponent(convention2027.location)}`} target="_blank">
                        <CalendarPlus className="mr-2 h-4 w-4" />
                        Add to Calendar
                    </Link>
                </Button>
            </div>
        </CardContent>
      </Card>

      <Card className="mb-12 bg-secondary border-primary/50 border-2">
        <CardHeader>
            <div className="flex items-center gap-4">
                <Ticket className="h-10 w-10 text-primary"/>
                <div>
                    <CardTitle className="text-2xl font-headline text-primary">{convention2026.title}</CardTitle>
                    <CardDescription>Feb 6-8, 2026 in Digos City. Join us for a weekend of fellowship, recovery, and hope. Click below to register.</CardDescription>
                </div>
            </div>
        </CardHeader>
        <CardContent>
             <div className="flex flex-wrap gap-4 items-center">
                <Button asChild>
                    <Link href="/convention">
                        Register Now <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
                <Button asChild variant="outline">
                    <Link href={`/api/calendar?title=${encodeURIComponent(convention2026.title)}&start=${convention2026.start}&end=${convention2026.end}&description=${encodeURIComponent(convention2026.description)}&location=${encodeURIComponent(convention2026.location)}`} target="_blank">
                        <CalendarPlus className="mr-2 h-4 w-4" />
                        Add to Calendar
                    </Link>
                </Button>
            </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
                <CardTitle className="font-headline">Event Calendar</CardTitle>
            </CardHeader>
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
