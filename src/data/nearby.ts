import type { LocaleKey } from '../i18n/config';
import { localizePath } from '../i18n/routing';
import { entries } from './nearby-entries';

export const nearbyPath = (locale: LocaleKey, slug?: string) =>
  localizePath(slug ? `/nearby/${slug}/` : '/nearby/', locale);

export type Translation = {
  name: string;
  introduction: string;
  arrival: string;
  highlights: string;
  route: string[];
  photo: string;
  advice: string;
};

export type Attraction = {
  slug: string;
  address: string;
  pin: string;
  source: string;
  credit: string;
  photoSource: string;
  operator?: Record<LocaleKey, string>;
  hours?: Record<LocaleKey, string>;
  price?: Record<LocaleKey, string>;
  base: 'coast' | 'town' | 'mountain';
  text: Record<LocaleKey, Translation>;
};

export const attractions: Attraction[] = entries;
export const photoPath = (slug: string) => `/nearby-photos/${slug}.webp`;
export const mapPath = (pin: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(pin)}`;
