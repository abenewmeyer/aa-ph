'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Map, MapPin } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import type { Meeting } from '@/lib/types';

const mockMeetings: Meeting[] = [
  { id: '1', name: 'Sunrise Sobriety', day: 'Mondays', time: '7:00 AM', location: 'Community Center', address: '123 Main St, Anytown', type: 'Open' },
  { id: '2', name: 'New Beginnings Group', day: 'Tuesdays', time: '8:00 PM', location: 'St. John\'s Church', address: '456 Oak Ave, Anytown', type: 'Closed' },
  { id: '3', name: 'One Day at a Time', day: 'Wednesdays', time: '12:00 PM', location: 'Online Meeting', address: 'Zoom Link', type: 'Open' },
  { id: '4', name: 'Gratitude Group', day: 'Thursdays', time: '6:30 PM', location: 'Serenity Hall', address: '789 Pine Ln, Anytown', type: 'Open' },
  { id: '5', name: 'Keep It Simple', day: 'Fridays', time: '9:00 PM', location: 'Online Meeting', address: 'Google Meet', type: 'Closed' },
  { id: '6', name: 'Weekend Warriors', day: 'Saturdays', time: '10:00 AM', location: 'Community Center', address: '123 Main St, Anytown', type: 'Open' },
];


export default function MeetingsPage() {
  const { t } = useTranslation();
  const [filter, setFilter] = useState<'All' | 'Open' | 'Closed'>('All');

  const filteredMeetings = mockMeetings.filter(meeting => {
    if (filter === 'All') return true;
    return meeting.type === filter;
  });

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-primary font-headline">{t('meetings_title')}</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">{t('meetings_intro')}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>{t('meetings_type')}</CardTitle>
            </CardHeader>
            <CardContent>
              <RadioGroup value={filter} onValueChange={(value) => setFilter(value as any)}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="All" id="r1" />
                  <Label htmlFor="r1">{t('meetings_all')}</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Open" id="r2" />
                  <Label htmlFor="r2">{t('meetings_open')}</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Closed" id="r3" />
                  <Label htmlFor="r3">{t('meetings_closed')}</Label>
                </div>
              </RadioGroup>
            </CardContent>
          </Card>
          <Card className="mt-8">
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Map /> {t('map_placeholder')}</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="aspect-video bg-muted rounded-md flex items-center justify-center text-muted-foreground">
                    <p>{t('map_placeholder')}</p>
                </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
          {filteredMeetings.map((meeting) => (
            <Card key={meeting.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-accent">{meeting.name}</CardTitle>
                    <CardDescription>{meeting.day} at {meeting.time}</CardDescription>
                  </div>
                  <div className={`text-xs font-semibold px-2 py-1 rounded-full ${meeting.type === 'Open' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {t(meeting.type === 'Open' ? 'meetings_open' : 'meetings_closed')}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 mr-2" />
                  <div>
                    <p className="font-semibold text-foreground">{meeting.location}</p>
                    <p>{meeting.address}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
