'use client';

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Map, MapPin, ExternalLink, Mail, Phone, Users, LocateFixed, CalendarClock } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import type { Meeting } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';

const newMeetings: Omit<Meeting, 'mapLink'>[] = [
    // Redemptorist
    { id: 'r1', name: 'Topic / Discussion', day: 'Monday', time: '7:00 PM - 8:00 PM', location: 'Redemptorist Church, The Convento conference room', city: 'Cebu City', address: 'off Juana Osmena Street – on Aboitiz Street and Queen’s Road', type: 'Closed', language: 'English', lat: 10.3129, lng: 123.8945},
    { id: 'r2', name: '12 & 12 / Came to believe / Living sober', day: 'Thursday', time: '7:00 PM - 8:00 PM', location: 'Redemptorist Church, The Convento conference room', city: 'Cebu City', address: 'off Juana Osmena Street – on Aboitiz Street and Queen’s Road', type: 'Closed', language: 'English', lat: 10.3129, lng: 123.8945},
    { id: 'r3', name: 'Open Meeting', day: 'Friday', time: '7:00 PM - 8:00 PM', location: 'Redemptorist Church, The Convento conference room', city: 'Cebu City', address: 'off Juana Osmena Street – on Aboitiz Street and Queen’s Road', type: 'Open', language: 'Cebuano', lat: 10.3129, lng: 123.8945},
    { id: 'r4', name: 'Big Book Reading', day: 'Saturday', time: '7:00 PM - 8:00 PM', location: 'Redemptorist Church, The Convento conference room', city: 'Cebu City', address: 'off Juana Osmena Street – on Aboitiz Street and Queen’s Road', type: 'Open', language: 'English', lat: 10.3129, lng: 123.8945},
    // Other Cebu
    { id: 'c1', name: 'AA Meeting', day: 'Monday', time: '10:30 AM', location: 'Starbucks Coffee shop, SM Seaside Mall', city: 'Cebu City', type: 'Open', language: 'English', lat: 10.2838, lng: 123.8821},
    { id: 'c2', name: 'As Bill Sees It', day: 'Tuesday', time: '11:00 AM', location: 'Elegant Circle Inn, 3rd Floor coffeeshop', city: 'Cebu City', address: 'Fuente Circle', type: 'Open', language: 'English', contact: 'Ted 0917 103 9800', lat: 10.3122, lng: 123.8953},
    { id: 'c3', name: 'AA Meeting', day: 'Tuesday', time: '6:00 PM', location: 'Coffee Bean and Tea Leaf @ Ayala Mall', city: 'Cebu City', address: 'Ground floor on the terrace area', type: 'Open', language: 'English', lat: 10.3174, lng: 123.9056},
    { id: 'c4', name: 'AA Stick Meeting', day: 'Wednesday', time: '10:30 AM', location: 'Denny\'s Restaurant, Robinson Galleria', city: 'Cebu City', address: 'First floor. Some meet at 10am for breakfast.', type: 'Open', language: 'English', lat: 10.3051, lng: 123.9181},
    { id: 'c5', name: 'Step Meeting', day: 'Wednesday', time: '6:30 PM', location: 'Don Bosco Retreat House', city: 'Talisay', address: 'Lawaan, Km 11, Cebu South Road, Talisay', type: 'Open', language: 'English', lat: 10.2523, lng: 123.8441},
    { id: 'c6', name: 'Sticking to Recovery', day: 'Thursday', time: '11:00 AM', location: 'Elegant Circle Inn, 3rd floor Coffeeshop', city: 'Cebu City', address: 'Fuente Circle', type: 'Open', language: 'English', contact: 'Bob: 0919 331 1999', lat: 10.3122, lng: 123.8953},
    { id: 'c7', name: 'AA Meeting', day: 'Friday', time: '10:30 AM', location: 'Don Bosco Retreat House', city: 'Talisay', address: 'Lawaan, Km 11, Cebu South Road, Talisay', type: 'Open', language: 'English', lat: 10.2523, lng: 123.8441},
    { id: 'c8', name: 'AA Meeting', day: 'Friday', time: '6:00 PM', location: 'Coffee Bean and Tea Leaf @ Ayala Mall', city: 'Cebu City', address: 'Ground floor on the terrace area', type: 'Open', language: 'English', lat: 10.3174, lng: 123.9056},
    { id: 'c9', name: 'Pardo Smoke', day: 'Saturday', time: '09:30 AM', location: 'E. Sabellano Street, Basak Pardo', city: 'Cebu City', type: 'Open', language: 'English', contact: 'Timmy S. 0991-709-1156 or Anne M. 0932-888-6701', lat: 10.2882, lng: 123.8647},
    // Mandaue
    { id: 'm1', name: 'Open Meeting', day: 'Wednesday', time: '7:00 PM', location: 'TIEZA Building, Corner Ouano Avenue, Brgy Centro, Mandaue City', city: 'Mandaue', type: 'Open', language: 'Cebuano/English', contact: 'Renan - 0929-089 9049', lat: 10.3300, lng: 123.9317},
    // Bantayan
    { id: 'b1', name: 'Bantayan AA Group # 1', day: 'Tuesday & Friday', time: '1:00 PM', location: 'Parochial Hall, beside St. Peter and Paul’s Church', city: 'Bantayan', address: 'Bantayan town, upstairs', type: 'Open', language: 'English/Local', contact: 'Cherry M. (dialect) #0950-892 5832 or Bill B. (English) #0945-698 2469', lat: 11.1654, lng: 123.7226},
    { id: 'b2', name: 'Spiritual Awakening Bantayan', day: 'Monday, Wednesday & Saturday', time: '8:00 AM', location: 'On the beach in front of Jellys Resort', city: 'Bantayan', type: 'Open', language: 'English', notes: 'Literature discussion meeting. We read from the Big Book, As Bill Sees It, 12 & 12, Living Sober, and Came to Believe.', contact: 'Morgan: 1 808 909 6395 or +63 917 190 7686', lat: 11.1444, lng: 123.8055},
    // New Meetings from user
    { id: 'v1', name: 'Valencia AA Meeting', day: 'Monday', time: '10:00 AM', location: 'Naspri Bistro (Across Fire Station)', city: 'Valencia', type: 'Open', language: 'English', lat: 9.2560, lng: 123.2505},
    { id: 'd1', name: 'Balcony by the Sea AA Meeting', day: 'Tuesday', time: '10:00 AM', location: 'Bethel Guest House 5th Floor', city: 'Dumaguete City', type: 'Open', language: 'English', lat: 9.3082, lng: 123.3085},
    { id: 'v2', name: 'Valencia AA Meeting', day: 'Wednesday', time: '10:00 AM', location: 'Naspri Bistro (Across Fire Station)', city: 'Valencia', type: 'Open', language: 'English', lat: 9.2560, lng: 123.2505},
    { id: 'da1', name: 'Beach Sand AA Meeting', day: 'Thursday', time: '10:00 AM', location: 'Uzi Beach Resort', city: 'Dauin', type: 'Open', language: 'English', lat: 9.2155, lng: 123.2721},
    { id: 'd2', name: 'Balcony by the Sea AA Meeting', day: 'Friday', time: '10:00 AM', location: 'Bethel Guest House 5th Floor', city: 'Dumaguete City', type: 'Open', language: 'English', lat: 9.3082, lng: 123.3085},
    { id: 'd3', name: 'Monthly Business AA Meeting', day: 'Last Friday', time: '11:00 AM', location: 'Bethel Guest House 5th Floor', city: 'Dumaguete City', type: 'Closed', language: 'English', lat: 9.3082, lng: 123.3085},
    { id: 'da2', name: 'The Last Resort AA Meeting', day: 'Saturday', time: '10:00 AM', location: '(Across Sierra Resort) Lipayo', city: 'Dauin', type: 'Open', language: 'English', lat: 9.2155, lng: 123.2721},
    // New Subic/Olongapo meetings
    { id: 's1', name: 'Sober By The Sea', day: 'Wednesday', time: '11:00 AM', location: 'Vasco’s Hotel & Restaurant', city: 'Subic Bay Freeport Zone', address: 'R74W+X7W, Argonauta Hwy, Subic Bay Freeport Zone, Bataan', type: 'Open', language: 'English', contact: 'Tim S. ‪+63 917 150 9670‬ or Richard H ‪+63 920 984 2768', lat: 14.8049, lng: 120.2958},
    // Boracay
    { id: 'bor1', name: 'AA Boracay Group', day: 'Tuesday', time: '5:00 PM', location: 'Real Coffee & Tea Cafe, Station 2', city: 'Boracay', type: 'Open', language: 'English', contact: 'Stuart +63 917 653 6135, Rafael +63 999 892 1337, Nadine +63 969 435 8126', lat: 11.9613, lng: 121.9268 },
    { id: 'bor2', name: 'AA Boracay Group', day: 'Thursday', time: '3:00 PM', location: 'Real Coffee & Tea Cafe, Station 2', city: 'Boracay', type: 'Open', language: 'English', contact: 'Stuart +63 917 653 6135, Rafael +63 999 892 1337, Nadine +63 969 435 8126', lat: 11.9613, lng: 121.9268 },
    // Tagaytay
    { id: 't1', name: 'A.A. Cavite (Zoom)', day: 'Wednesday, Friday, Sunday', time: 'Contact for time', location: 'Online via Zoom', city: 'Tagaytay', type: 'Open', language: 'English', notes: "Wednesday: Big Book study. 4th Wed/Fri/Sun of month: Speaker meeting. Other meetings: Open discussion. Please use a registered Zoom account. Contact for Zoom details.", lat: 14.1163, lng: 120.9625},
    // Contacts
    { id: 'co1', name: 'Zoom & General Inquiries', type: 'Contact', day: 'Email', time: '', city: 'Online', location: 'aaphilippinesgso@gmail.com', language: 'English/Visayan', notes: 'If you are interested to join our Zoom meetings, please send us an email.'},
    { id: 'co2', name: 'AA Contact', type: 'Contact', day: 'Phone', time: '', city: 'Cebu', location: 'Anne M. – 0968-419 7491', language: 'English/Visayan'},
    { id: 'co3', name: 'AA Contact', type: 'Contact', day: 'Phone', time: '', city: 'Cebu', location: 'Rod M. – 0917-102 3852', language: 'English'},
    { id: 'co4', name: 'AA Contact', type: 'Contact', day: 'Phone', time: '', city: 'Cebu', location: 'Mo – 0922-631 6914', language: 'English'},
];

const haversineDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
  const R = 6371; // Radius of the Earth in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c; // Distance in km
};

type MeetingWithDistance = Omit<Meeting, 'mapLink'> & { distance?: number };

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

const MeetingList: React.FC<{ meetings: MeetingWithDistance[], title?: string }> = ({ meetings, title }) => {
    const { t } = useTranslation();

    if (meetings.length === 0) return null;

    const createMapLink = (meeting: MeetingWithDistance) => {
        if (meeting.lat && meeting.lng) {
            return `https://www.google.com/maps/search/?api=1&query=${meeting.lat},${meeting.lng}`;
        }
        const address = [meeting.location, meeting.address, meeting.city].filter(Boolean).join(', ');
        return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
    };

    return (
        <div className="space-y-6">
            {title && (
                 <div className="flex items-center gap-4">
                    <CalendarClock className="h-6 w-6 text-primary" />
                    <h2 className="text-2xl font-bold text-accent">{title}</h2>
                 </div>
            )}
            {meetings.map((meeting) => (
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
                         {meeting.distance !== undefined && (
                          <p className="text-sm font-semibold text-primary">{meeting.distance.toFixed(2)} km away</p>
                        )}
                    </div>
                    </div>
                    {(meeting.lat && meeting.lng) && (
                        <Link href={createMapLink(meeting)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-sm text-primary hover:underline">
                            Get Directions <ExternalLink className="ml-1 h-3 w-3" />
                        </Link>
                    )}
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
        </div>
    );
};


export default function MeetingsPage() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [selectedCity, setSelectedCity] = useState('all');
  const [meetings, setMeetings] = useState<MeetingWithDistance[]>(newMeetings.filter(m => m.type === 'Open' || m.type === 'Closed'));
  const [isLocating, setIsLocating] = useState(false);
  const [meetingsToday, setMeetingsToday] = useState<MeetingWithDistance[]>([]);
  const [otherMeetings, setOtherMeetings] = useState<MeetingWithDistance[]>([]);
  const [showSortedByLocation, setShowSortedByLocation] = useState(false);

  const meetingMeetings = newMeetings.filter(m => m.type === 'Open' || m.type === 'Closed');
  
  const cities = ['all', ...Array.from(new Set(meetingMeetings.map(m => m.city)))].sort();

  useEffect(() => {
    setShowSortedByLocation(false);
    const filtered = meetingMeetings.filter(meeting => {
      if (selectedCity === 'all') return true;
      return meeting.city === selectedCity;
    });
    setMeetings(filtered);
    setMeetingsToday([]);
    setOtherMeetings([]);
  }, [selectedCity, meetingMeetings]);
  
  const contactList = newMeetings.filter(m => m.type === 'Contact');
  const zoomInfo = contactList.find(c => c.name.includes('Zoom'));

  const findMeetingsNearMe = () => {
    if (!navigator.geolocation) {
      toast({
        variant: "destructive",
        title: "Geolocation not supported",
        description: "Your browser does not support geolocation.",
      });
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const today = new Date().toLocaleString('en-US', { weekday: 'long' });

        const meetingsWithDistance = meetingMeetings.map(meeting => ({
          ...meeting,
          distance: meeting.lat && meeting.lng ? haversineDistance(latitude, longitude, meeting.lat, meeting.lng) : Infinity,
        }));

        const todayMeetings = meetingsWithDistance
          .filter(m => m.day.includes(today))
          .sort((a, b) => a.distance - b.distance);

        const otherMeetings = meetingsWithDistance
          .filter(m => !m.day.includes(today))
          .sort((a, b) => a.distance - b.distance);

        setMeetingsToday(todayMeetings);
        setOtherMeetings(otherMeetings);
        setShowSortedByLocation(true);
        setSelectedCity('all');
        setIsLocating(false);
        toast({
          title: "Location found!",
          description: "Displaying meetings closest to you, with today's meetings first.",
        });
      },
      (error) => {
        setIsLocating(false);
        toast({
          variant: "destructive",
          title: "Location access denied",
          description: "Please enable location services in your browser settings to use this feature.",
        });
        console.error(error);
      }
    );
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
                    <CardTitle>Filter Meetings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Button onClick={findMeetingsNearMe} disabled={isLocating} className="w-full">
                      <LocateFixed className="mr-2 h-4 w-4" />
                      {isLocating ? 'Locating...' : 'Find meetings near me'}
                    </Button>
                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t" />
                      </div>
                      <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-card px-2 text-muted-foreground">
                          Or
                        </span>
                      </div>
                    </div>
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
            {showSortedByLocation ? (
                 <div className="space-y-8">
                    <MeetingList meetings={meetingsToday} title="Today's Meetings Near You" />
                    {meetingsToday.length > 0 && otherMeetings.length > 0 && <Separator />}
                    <MeetingList meetings={otherMeetings} title={meetingsToday.length > 0 ? "Other Meetings Near You" : "Meetings Near You"}/>
                 </div>
            ) : (
                <>
                    <MeetingList meetings={meetings} />
                    {meetings.length === 0 && (
                        <Card>
                            <CardContent className="pt-6">
                                <p className="text-center text-muted-foreground">No meetings found for the selected city.</p>
                            </CardContent>
                        </Card>
                    )}
                </>
            )}
        </main>
      </div>
    </div>
  );
}
