import type { ContentTheme, CountryId } from '../types/domain.ts';

export interface FilterOption<T extends string> {
  id: T;
  label: string;
}

export const COUNTRY_OPTIONS: readonly FilterOption<CountryId>[] = [
  { id: 'italien', label: 'Italien' },
  { id: 'griechenland', label: 'Griechenland' },
  { id: 'aegypten', label: 'Ägypten' },
  { id: 'frankreich', label: 'Frankreich' },
  { id: 'deutschland_oesterreich', label: 'Deutschland & Österreich' },
  { id: 'grossbritannien', label: 'Großbritannien' },
  { id: 'nordeuropa', label: 'Nordeuropa' },
  { id: 'naher_osten', label: 'Naher Osten' },
  { id: 'amerika', label: 'Amerika' },
  { id: 'global', label: 'Weltweit' },
];

export const CONTENT_THEME_OPTIONS: readonly FilterOption<ContentTheme>[] = [
  { id: 'geschichte', label: 'Geschichte' },
  { id: 'kunstgeschichte', label: 'Kunstgeschichte' },
  { id: 'kirchen_religion', label: 'Kirchen' },
  { id: 'sehenswuerdigkeiten', label: 'Sehenswürdigkeiten' },
  { id: 'alltag', label: 'Alltag' },
  { id: 'sprache', label: 'Sprache' },
];

const COUNTRY_ID_SET = new Set<string>(COUNTRY_OPTIONS.map((o) => o.id));
const CONTENT_THEME_SET = new Set<string>(
  CONTENT_THEME_OPTIONS.map((o) => o.id),
);

export function isCountryId(value: string | null | undefined): value is CountryId {
  return typeof value === 'string' && COUNTRY_ID_SET.has(value);
}

export function isContentTheme(
  value: string | null | undefined,
): value is ContentTheme {
  return typeof value === 'string' && CONTENT_THEME_SET.has(value);
}

export function getCountryLabel(countryId: CountryId): string {
  return COUNTRY_OPTIONS.find((o) => o.id === countryId)?.label ?? countryId;
}

export function getContentThemeLabel(theme: ContentTheme): string {
  return CONTENT_THEME_OPTIONS.find((o) => o.id === theme)?.label ?? theme;
}

export interface TaggedContent {
  countries?: readonly CountryId[];
  themes?: readonly ContentTheme[];
}

export interface ContentFilterValue {
  country: CountryId | 'alle';
  theme: ContentTheme | 'alle';
}

export function matchesContentFilter(
  item: TaggedContent,
  filter: ContentFilterValue,
): boolean {
  if (filter.country !== 'alle') {
    if (!item.countries || !item.countries.includes(filter.country)) {
      return false;
    }
  }
  if (filter.theme !== 'alle') {
    if (!item.themes || !item.themes.includes(filter.theme)) {
      return false;
    }
  }
  return true;
}

export function getAvailableCountries(
  items: readonly TaggedContent[],
): readonly FilterOption<CountryId>[] {
  const present = new Set<CountryId>();
  for (const item of items) {
    if (item.countries) {
      for (const c of item.countries) {
        present.add(c);
      }
    }
  }
  return COUNTRY_OPTIONS.filter((option) => present.has(option.id));
}

export function getAvailableThemes(
  items: readonly TaggedContent[],
): readonly FilterOption<ContentTheme>[] {
  const present = new Set<ContentTheme>();
  for (const item of items) {
    if (item.themes) {
      for (const t of item.themes) {
        present.add(t);
      }
    }
  }
  return CONTENT_THEME_OPTIONS.filter((option) => present.has(option.id));
}
