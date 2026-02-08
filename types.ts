
export type Language = 'sq' | 'en' | 'de';

export interface Room {
  id: string;
  name: { [key in Language]: string };
  image: string;
  size: string;
  maxAdults: number;
  beds: { [key in Language]: string };
  features: string[];
  view: { [key in Language]: string };
}

export interface Landmark {
  name: string;
  distance: string;
}

export interface GalleryItem {
  id: number;
  url: string;
  category: 'rooms' | 'views' | 'facilities' | 'dining';
}
