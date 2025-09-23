export interface Meeting {
  id: string;
  name: string;
  day: string;
  time: string;
  location: string;
  city: string;
  address?: string;
  type: 'Open' | 'Closed' | 'Info' | 'Contact';
  language: string;
  mapLink?: string;
  notes?: string;
  contact?: string;
  lat?: number;
  lng?: number;
}

export interface Resource {
  id: string;
  titleKey: string;
  descriptionKey: string;
  link: string;
  type: 'Pamphlet' | 'Article';
}

export interface Story {
  id: string;
  titleKey: string;
  author: string;
  storyKey: string;
}
