'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Map, MapPin, ExternalLink, Mail, Phone, Users } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import type { Meeting } from '@/lib/types';

const newMeetings: Omit<Meeting, 'mapLink'>[] = [
    // Redemptorist
    { id: 'r1', name: 'Topic / Discussion', day: 'Monday', time: '7:00 PM - 8:00 PM', location: 'Redemptorist Church, The Convento conference room', city: 'Cebu City', address: 'off Juana Osmena Street – on Aboitiz Street and Queen’s Road', type: 'Closed', language: 'English'},
    { id: 'r2', name: '12 & 12 / Came to believe / Living sober', day: 'Thursday', time: '7:00 PM - 8:00 PM', location: 'Redemptorist Church, The Convento conference room', city: 'Cebu City', address: 'off Juana Osmena Street – on Aboitiz Street and Queen’s Road', type: 'Closed', language: 'English'},
    { id: 'r3', name: 'Open Meeting', day: 'Friday', time: '7:00 PM - 8:00 PM', location: 'Redemptorist Church, The Convento conference room', city: 'Cebu City', address: 'off Juana Osmena Street – on Aboitiz Street and Queen’s Road', type: 'Open', language: 'Cebuano'},
    { id: 'r4', name: 'Big Book Reading', day: 'Saturday', time: '7:00 PM - 8:00 PM', location: 'Redemptorist Church, The Convento conference room', city: 'Cebu City', address: 'off Juana Osmena Street – on Aboitiz Street and Queen’s Road', type: 'Open', language: 'English'},
    // Other Cebu
    { id: 'c1', name: 'AA Meeting', day: 'Monday', time: '10:30 AM', location: 'Starbucks Coffee shop, SM Seaside Mall', city: 'Cebu City', type: 'Open', language: 'English'},
    { id: 'c2', name: 'As Bill Sees It', day: 'Tuesday', time: '12:00 PM', location: 'Elegant Circle Inn, 3rd Floor coffeeshop', city: 'Cebu City', address: 'Fuente Circle', type: 'Open', language: 'English', contact: 'Ted 0917 103 9800'},
    { id: 'c3', name: 'AA Meeting', day: 'Tuesday', time: '6:00 PM', location: 'Coffee Bean and Tea Leaf @ Ayala Mall', city: 'Cebu City', address: 'Ground floor on the terrace area', type: 'Open', language: 'English'},
    { id: 'c4', name: 'AA Stick Meeting', day: 'Wednesday', time: '10:30 AM', location: 'Denny\'s Restaurant, Robinson Galleria', city: 'Cebu City', address: 'First floor. Some meet at 10am for breakfast.', type: 'Open', language: 'English'},
    { id: 'c5', name: 'Step Meeting', day: 'Wednesday', time: '6:30 PM', location: 'Don Bosco Retreat House', city: 'Talisay', address: 'Lawaan, Km 11, Cebu South Road, Talisay', type: 'Open', language: 'English'},
    { id: 'c6', name: 'Sticking to Recovery', day: 'Thursday', time: '12:00 PM', location: 'Elegant Circle Inn, 3rd floor Coffeeshop', city: 'Cebu City', address: 'Fuente Circle', type: 'Open', language: 'English', contact: 'Bob: 0919 331 1999'},
    { id: 'c7', name: 'AA Meeting', day: 'Friday', time: '10:30 AM', location: 'Don Bosco Retreat House', city: 'Talisay', address: 'Lawaan, Km 11, Cebu South Road, Talisay', type: 'Open', language: 'English'},
    { id: 'c8', name: 'AA Meeting', day: 'Friday', time: '6:00 PM', location: 'Coffee Bean and Tea Leaf @ Ayala Mall', city: 'Cebu City', address: 'Ground floor on the terrace area', type: 'Open', language: 'English'},
    { id: 'c9', name: 'Pardo Smoke', day: 'Saturday', time: '09:30 AM', location: 'E. Sabellano Street, Basak Pardo', city: 'Cebu City', type: 'Open', language: 'English', contact: 'Timmy S. 0991-709-1156 or Anne M. 0932-888-6701'},
    // Mandaue
    { id: 'm1', name: 'Open Meeting', day: 'Wednesday', time: '7:00 PM', location: 'TIEZA Building, Corner Ouano Avenue, Brgy Centro, Mandaue City', city: 'Mandaue', type: 'Open', language: 'Cebuano/English', contact: 'Renan - 0929-089 9049'},
    // Bantayan
    { id: 'b1', name: 'Bantayan AA Group # 1', day: 'Tuesday & Friday', time: '1:00 PM', location: 'Parochial Hall, beside St. Peter and Paul’s Church', city: 'Bantayan', address: 'Bantayan town, upstairs', type: 'Open', language: 'English/Local', contact: 'Cherry M. (dialect) #0950-892 5832 or Bill B. (English) #0945-698 2469'},
    // New Meetings from user
    { id: 'v1', name: 'Valencia AA Meeting', day: 'Monday', time: '10:00 AM', location: 'Naspri Bistro (Across Fire Station)', city: 'Valencia', type: 'Open', language: 'English' },
    { id: 'd1', name: 'Balcony by the Sea AA Meeting', day: 'Tuesday', time: '10:00 AM', location: 'Bethel Guest House 5th Floor', city: 'Dumaguete City', type: 'Open', language: 'English' },
    { id: 'v2', name: 'Valencia AA Meeting', day: 'Wednesday', time: '10:00 AM', location: 'Naspri Bistro (Across Fire Station)', city: 'Valencia', type: 'Open', language: 'English' },
    { id: 'da1', name: 'Beach Sand AA Meeting', day: 'Thursday', time: '10:00 AM', location: 'Uzi Beach Resort', city: 'Dauin', type: 'Open', language: 'English' },
    { id: 'd2', name: 'Balcony by the Sea AA Meeting', day: 'Friday', time: '10:00 AM', location: 'Bethel Guest House 5th Floor', city: 'Dumaguete City', type: 'Open', language: 'English' },
    { id: 'd3', name: 'Monthly Business AA Meeting', day: 'Last Friday', time: '11:00 AM', location: 'Bethel Guest House 5th Floor', city: 'Dumaguete City', type: 'Closed', language: 'English' },
    { id: 'da2', name: 'The Last Resort AA Meeting', day: 'Saturday', time: '10:00 AM', location: '(Across Sierra Resort) Lipayo', city: 'Dauin', type: 'Open', language: 'English' },
    // Contacts
    { id: 'co1', name: 'Zoom & General Inquiries', type: 'Contact', day: 'Email', time: '', city: 'Online', location: 'aa.cebu@gmail.com', language: 'English/Visayan', notes: 'If you are interested to join our Zoom meetings, please send us an email.'},
    { id: 'co2', name: 'AA Contact', type: 'Contact', day: 'Phone', time: '', city: 'Cebu', location: 'Anne M. – 0968-419 7491', language: 'English/Visayan'},
    { id: 'co3', name: 'AA Contact', type: 'Contact', day: 'Phone', time: '', city: 'Cebu', location: 'Rod M. – 0917-102 3852', language: 'English'},
    { id: 'co4', name: 'AA Contact', type: 'Contact', day: 'Phone', time: '', city: 'Cebu', location: 'Mo – 0922-631 6914', language: 'English'},
];

const InfoCard: React.FC<{ title: string; children: React.ReactNode; icon: React.ReactNode }> = ({ title, children, icon }) => (
    <Card className="bg-secondary">
        <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base font-semibold">
                {icon}
                {title}
            </CardTitle>
        </CardHeader>
        <CardContent>
            {children}
        </CardContent>
    </Card>
);

export default function MeetingsPage() {
  const { t } = useTranslation();
  const [selectedCity, setSelectedCity] = useState('all');

  const meetingMeetings = newMeetings.filter(m => m.type === 'Open' || m.type === 'Closed');
  
  const cities = ['all', ...Array.from(new Set(meetingMeetings.map(m => m.city)))].sort();

  const filteredMeetings = meetingMeetings.filter(meeting => {
    if (selectedCity === 'all') return true;
    return meeting.city === selectedCity;
  });
  
  const contactList = newMeetings.filter(m => m.type === 'Contact');
  const zoomInfo = contactList.find(c => c.name.includes('Zoom'));
  
  const createMapLink = (meeting: Omit<Meeting, 'mapLink'>) => {
    const address = [meeting.location, meeting.address, meeting.city].filter(Boolean).join(', ');
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  };

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-primary font-headline">{t('nav_meetings')}</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-foreground/80">{t('meetings_intro')}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <aside className="lg:col-span-1 space-y-8 lg:sticky top-20 self-start">
            <Card>
                <CardHeader>
                    <CardTitle>Filter by City</CardTitle>
                </CardHeader>
                <CardContent>
                    <Select value={selectedCity} onValueChange={setSelectedCity}>
                        <SelectTrigger>
                            <SelectValue placeholder="Select a city" />
                        </SelectTrigger>
                        <SelectContent>
                            {cities.map(city => (
                                <SelectItem key={city} value={city}>
                                    {city === 'all' ? 'All Cities' : city}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </CardContent>
            </Card>

            {zoomInfo && (
                 <InfoCard title={zoomInfo.name} icon={<Mail className="h-5 w-5 text-accent-foreground" />} >
                     <p className="text-sm text-muted-foreground">{zoomInfo.notes}</p>
                    <p className="font-semibold text-accent mt-2">{zoomInfo.location}</p>
                 </InfoCard>
            )}

            {contactList.length > 0 && (
                 <InfoCard title="AA Contacts" icon={<Phone className="h-5 w-5 text-accent-foreground" />} >
                    <ul className="space-y-2 text-sm">
                       {contactList.filter(c => !c.name.includes('Zoom')).map(c => (
                            <li key={c.id} className="flex justify-between">
                                <span>{c.location}</span>
                                <Badge variant="outline">{c.language}</Badge>
                            </li>
                       ))}
                    </ul>
                 </InfoCard>
            )}
             <Card>
                <CardContent className="pt-6 text-sm text-muted-foreground space-y-2">
                    <p><span className="font-semibold text-foreground">Closed Meetings</span> are for alcoholics and those who have a desire to stop drinking.</p>
                    <p><span className="font-semibold text-foreground">Open Meetings</span> are open to anyone, alcoholic or not.</p>
                </CardContent>
            </Card>

        </aside>

        <main className="lg:col-span-2 space-y-6">
          {filteredMeetings.map((meeting) => (
            <Card key={meeting.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <CardTitle className="text-accent">{meeting.name}</CardTitle>
                    <CardDescription>{meeting.day} at {meeting.time}</CardDescription>
                  </div>
                  <div className="flex-shrink-0 flex gap-2">
                    <Badge variant="secondary">{meeting.language}</Badge>
                     <Badge variant={meeting.type === 'Open' ? 'default' : 'outline'}>
                        {t(meeting.type === 'Open' ? 'meetings_open' : 'meetings_closed')}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                 <div className="flex items-start text-sm">
                  <MapPin className="h-4 w-4 mr-2 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground">{meeting.location} - {meeting.city}</p>
                    {meeting.address && <p className="text-muted-foreground">{meeting.address}</p>}
                  </div>
                </div>
                <Link href={createMapLink(meeting)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-sm text-primary hover:underline">
                    Get Directions <ExternalLink className="ml-1 h-3 w-3" />
                </Link>
                {meeting.contact && (
                     <div className="flex items-center text-sm pt-2">
                        <Phone className="h-4 w-4 mr-2" />
                        <p className="text-muted-foreground">{meeting.contact}</p>
                    </div>
                )}
                {meeting.notes && <p className="text-sm text-muted-foreground pt-2">{meeting.notes}</p>}
              </CardContent>
            </Card>
          ))}
          {filteredMeetings.length === 0 && (
             <Card>
                <CardContent className="pt-6">
                    <p className="text-center text-muted-foreground">No meetings found for the selected city.</p>
                </CardContent>
             </Card>
          )}
        </main>
      </div>
    </div>
  );
}
