// Series data (seasons, schedules, standings) from the leaderboarder API.
// Everything is fetched at build time, so the site shows the data as of its last build.
// Fetch failures return null so the build still succeeds.
import { siteConfig } from '../config/site';

export interface SeriesDivisionRef {
  code: string;
  name: string;
  playerCount?: number;
  minRating?: number | null;
  maxRating?: number | null;
  gender?: string | null;
  // Two-letter state for state divisions ("MA", "VT", "NH")
  stateProv?: string | null;
  // Short label shown in place of a rating range (used by Open)
  description?: string;
  // Path to the division standings, relative to the file that lists it
  standings: string;
}

export interface SeriesSeasonRef {
  id: string;
  name: string;
  generatedAt?: string;
  playerCount?: number;
  standings: string; // relative to the series index
  divisions: SeriesDivisionRef[];
}

export interface SeriesIndex {
  id: string;
  name: string;
  seasons: SeriesSeasonRef[];
}

export interface SeriesEvent {
  // Null until the event is linked to its PDGA event page
  eventId: number | null;
  // "linked" once the event is on the PDGA; "scheduled" before then
  status?: string | null;
  name: string;
  level: string | null;
  // Points added to each round rating at this event
  modifier?: number | null;
  startDate: string | null; // YYYY-MM-DD; null when the date isn't set yet
  endDate: string | null; // YYYY-MM-DD
  location: string | null;
}

export interface SeriesRules {
  countedRounds?: number;
  levels?: { name: string; modifier: number }[];
}

export interface CountedRound {
  eventId: number | null;
  eventName: string;
  level: string | null;
  division: string | null;
  round: number | null;
  rating: number | null;
  modifier: number | null;
  weighted: number | null;
  isUnofficial: boolean;
}

export interface SeriesPlayer {
  rank: number;
  tied: boolean;
  pdgaNum: number | null;
  firstName: string | null;
  lastName: string | null;
  city: string | null;
  stateProv: string | null;
  country: string | null;
  // "M" or "F" from the player's PDGA profile; null when unknown
  gender?: string | null;
  // Division codes the player is in this season ("RPA", "VT"); the rating division is one of them
  divisions?: string[];
  currentRating: number | null;
  eventsPlayed?: number | null;
  totalRounds?: number | null;
  roundsCounted: number;
  sum: number;
  // Average points per counted round
  average?: number | null;
  countedRounds?: CountedRound[];
}

export interface SeriesSeasonData {
  tourName: string;
  seasonId: string;
  seasonName: string;
  generatedAt?: string;
  rules?: SeriesRules;
  events: SeriesEvent[];
  playerCount?: number;
  // The season's divisions with their rating limits
  divisions?: SeriesDivisionRef[];
  // Everyone in the series, across all divisions (shown as the Open division)
  standings?: SeriesPlayer[];
}

// Many pages read the same files during one build, so each URL is fetched only once.
const cache = new Map<string, Promise<unknown>>();

function fetchJson<T>(url: string): Promise<T | null> {
  if (!cache.has(url)) {
    cache.set(
      url,
      fetch(url)
        .then((response) => {
          if (!response.ok) {
            console.warn(`Series data: ${url} returned ${response.status}`);
            return null;
          }
          return response.json();
        })
        .catch((error) => {
          console.warn(`Series data: could not fetch ${url}`, error);
          return null;
        })
    );
  }
  return cache.get(url) as Promise<T | null>;
}

const resolve = (path: string) => new URL(path, siteConfig.tourApiURL).href;

export async function fetchSeriesIndex(): Promise<SeriesIndex | null> {
  const index = await fetchJson<SeriesIndex>(siteConfig.tourApiURL);
  if (!index || !Array.isArray(index.seasons)) return null;
  return index;
}

// Newest season first ("2027" before "2026")
export function sortSeasons(seasons: SeriesSeasonRef[]): SeriesSeasonRef[] {
  return [...seasons].sort((a, b) => b.id.localeCompare(a.id, undefined, { numeric: true }));
}

export async function fetchSeason(season: SeriesSeasonRef): Promise<SeriesSeasonData | null> {
  const data = await fetchJson<SeriesSeasonData>(resolve(season.standings));
  if (!data) return null;
  const events = Array.isArray(data.events) ? data.events : [];
  // Dated events first, in date order; events without a date yet keep their API order at the end
  const sorted = [...events].sort((a, b) =>
    a.startDate && b.startDate ? a.startDate.localeCompare(b.startDate) : a.startDate ? -1 : b.startDate ? 1 : 0
  );
  return { ...data, events: sorted };
}

// Today's date in Eastern time, as YYYY-MM-DD, to compare with event dates
export const easternDay = (date: Date = new Date()) => date.toLocaleDateString('en-CA', { timeZone: 'America/New_York' });

export interface UpcomingSeriesEvent extends SeriesEvent {
  startDate: string;
  season: SeriesSeasonRef;
}

// The next few dated Series events that haven't ended yet, soonest first. Once a season's last
// event is over, this reaches into the next season's schedule. It only picks what's next: each
// season's schedule and standings stay their own.
export async function upcomingSeriesEvents(limit = 3, today = easternDay()): Promise<UpcomingSeriesEvent[]> {
  const index = await fetchSeriesIndex();
  if (!index) return [];
  // Oldest season first, skipping seasons from past years
  const seasons = sortSeasons(index.seasons)
    .reverse()
    .filter((s) => !/^\d{4}$/.test(s.id) || s.id >= today.slice(0, 4));
  const upcoming: UpcomingSeriesEvent[] = [];
  for (const season of seasons) {
    const data = await fetchSeason(season);
    for (const event of data?.events ?? []) {
      if (event.startDate && (event.endDate ?? event.startDate) >= today) {
        upcoming.push({ ...event, startDate: event.startDate, season });
      }
    }
    if (upcoming.length >= limit) break;
  }
  return upcoming.slice(0, limit);
}

// "Open" isn't a division in the API: it's the season's overall standings (every player).
export const OPEN_CODE = 'Open';

export const isWomen = (d: SeriesDivisionRef) => d.gender === 'F' || /\bwomen\b/i.test(d.name);

// State divisions (Massachusetts, Vermont, New Hampshire). The series index doesn't carry
// `stateProv`, so the two-letter code is the fallback.
const STATE_CODES = new Set(['MA', 'VT', 'NH']);
export const isState = (d: SeriesDivisionRef) => Boolean(d.stateProv) || STATE_CODES.has(d.code.toUpperCase());

export type DivisionGroup = 'all' | 'rating' | 'state';
export const divisionGroup = (d: SeriesDivisionRef): DivisionGroup =>
  d.code === OPEN_CODE || isWomen(d) ? 'all' : isState(d) ? 'state' : 'rating';


// ---------------------------------------------------------------------------------------------
// Standings filters. Every view is the season's full ranking (everyone in the Series), narrowed by
// rating division, home state, and gender, and re-ranked within what's left. The same rules run at
// build time (season page previews) and in the browser (the standings page).

export interface StandingsFilter {
  division?: string; // rating division slug: "gold"
  state?: string; // "ma", "vt", "nh", "other"
  gender?: string; // "women", "men"
}

export const STATE_OPTIONS = [
  { value: 'ma', label: 'Massachusetts', code: 'MA' },
  { value: 'vt', label: 'Vermont', code: 'VT' },
  { value: 'nh', label: 'New Hampshire', code: 'NH' },
  // Anywhere else, in or outside the US; players with no known location aren't in it
  { value: 'other', label: 'Other', code: null }
] as const;

export const GENDER_OPTIONS = [
  { value: 'women', label: 'Women', code: 'F' },
  { value: 'men', label: 'Men', code: 'M' }
] as const;

// The season's rating divisions in API order (Gold, Blue, …), without Women and the state divisions
export const ratingDivisions = (data: SeriesSeasonData | null): SeriesDivisionRef[] =>
  (data?.divisions ?? []).filter((d) => divisionGroup(d) === 'rating');

export const divisionSlug = (d: SeriesDivisionRef) => toSlug(d.name);

// Each player's value for each filter, or null when it can't be known
export function playerFilterValues(p: SeriesPlayer, divisions: SeriesDivisionRef[]) {
  const division = divisions.find((d) => p.divisions?.includes(d.code));
  // MA, VT, or NH by state; anyone else with a known location is Other; no location, no state
  const stateCode = p.stateProv?.toUpperCase() || null;
  const inUS = !p.country || p.country === 'US';
  const home = stateCode && inUS ? STATE_OPTIONS.find((o) => o.code === stateCode)?.value : undefined;
  const state = home ?? (stateCode || p.country ? 'other' : null);
  const gender = GENDER_OPTIONS.find((o) => o.code === p.gender)?.value ?? null;
  return { division: division ? divisionSlug(division) : null, state, gender };
}

export function matchesFilter(p: SeriesPlayer, filter: StandingsFilter, divisions: SeriesDivisionRef[]): boolean {
  const values = playerFilterValues(p, divisions);
  return (['division', 'state', 'gender'] as const).every((key) => !filter[key] || values[key] === filter[key]);
}

// Rank players by points within a filtered list. Equal points share a rank, as in the full standings.
export function rankWithin(players: SeriesPlayer[]): SeriesPlayer[] {
  const sorted = [...players].sort((a, b) => b.sum - a.sum);
  return sorted.map((p) => {
    const rank = sorted.findIndex((q) => q.sum === p.sum) + 1;
    const tied = sorted.filter((q) => q.sum === p.sum).length > 1;
    return { ...p, rank, tied };
  });
}

export const standingsPath = (season: SeriesSeasonRef) => `/series/${toSlug(season.id)}/standings/`;

// "/series/2026/standings/?division=gold&state=vt#pdga-12345"
export function standingsUrl(season: SeriesSeasonRef, filter: StandingsFilter = {}, anchor?: string): string {
  const params = new URLSearchParams();
  (['division', 'state', 'gender'] as const).forEach((key) => {
    if (filter[key]) params.set(key, filter[key]!);
  });
  const query = params.toString();
  return `${standingsPath(season)}${query ? `?${query}` : ''}${anchor ? `#${anchor}` : ''}`;
}

// URL-safe slugs: "2026" -> "2026", "RAH" -> "rah"
export const toSlug = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export const seasonPath = (season: SeriesSeasonRef) => `/series/${toSlug(season.id)}/`;

export const pdgaPlayerUrl = (pdgaNum: number | null | undefined) =>
  pdgaNum ? `https://www.pdga.com/player/${pdgaNum}` : null;
export const pdgaEventUrl = (eventId: number | null | undefined) =>
  eventId ? `https://www.pdga.com/tour/event/${eventId}` : null;

export const playerName = (p: { firstName: string | null; lastName: string | null }) =>
  [p.firstName, p.lastName].filter(Boolean).join(' ') || 'Unknown player';

export const formatRank = (p: { rank: number; tied: boolean }) => (p.tied ? `T-${p.rank}` : `${p.rank}`);

// Points are whole numbers
export const formatPoints = (value: number | null | undefined) =>
  value == null ? '' : Math.round(value).toLocaleString('en-US');

// Average points per counted round, to one decimal: "1,034.8"
export const formatAverage = (value: number | null | undefined) =>
  value == null ? '—' : value.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

// "+10" points added to a round rating; "+0" for events without a bonus
export const formatModifier = (value: number | null | undefined) => (value == null ? '' : `+${value}`);

export const playerLocation = (p: { city: string | null; stateProv: string | null; country: string | null }) =>
  [p.city, p.stateProv, p.country].filter(Boolean).join(', ');

// Who a division is for, in players' words: "All players", "All women", "Rated 970+",
// "Rated 935–969", "Rated under 900", "MA players". Division codes stay out of the display.
export function divisionLabel(division: SeriesDivisionRef): string | null {
  if (division.code === OPEN_CODE) return 'All players';
  if (isWomen(division)) return 'All women';
  if (isState(division)) return `${division.stateProv ?? division.code} players`;
  const { minRating, maxRating, description } = division;
  if (description) return description;
  if (minRating != null && maxRating != null) return `Rated ${minRating}–${maxRating - 1}`;
  if (minRating != null) return `Rated ${minRating}+`;
  if (maxRating != null) return `Rated under ${maxRating}`;
  return null;
}

// Stable per-player anchor on a division page. PDGA numbers never change;
// players without one fall back to name + rank.
export const playerAnchor = (p: SeriesPlayer) =>
  p.pdgaNum ? `pdga-${p.pdgaNum}` : `player-${toSlug(playerName(p))}-${p.rank}`;

// Where a season stands as of its data: "Final standings" once every event has been played,
// "After 8 of 13 events" while it's under way, null before the first event.
// Unofficial ratings can still change, so a season isn't final until they're official.
export function standingsStatus(events: SeriesEvent[], asOf: string | undefined, hasUnofficial = false): string | null {
  if (!asOf || events.length === 0) return null;
  const day = easternDay(new Date(asOf));
  const played = events.filter((e) => {
    const last = e.endDate ?? e.startDate;
    return last != null && last < day;
  }).length;
  if (played === 0) return null;
  if (played === events.length) return hasUnofficial ? 'All events played' : 'Final standings';
  return `After ${played} of ${events.length} events`;
}

// Dates are plain YYYY-MM-DD values; format in UTC so they never shift a day.
const parseDay = (value: string) => new Date(`${value}T00:00:00Z`);
const fmt = (date: Date, options: Intl.DateTimeFormatOptions) =>
  date.toLocaleDateString('en-US', { timeZone: 'UTC', ...options });

// "Apr 24, 2026", "Apr 18–19, 2026", "May 31 – Jun 1, 2026".
// With { year: false } the year is left off ("Apr 18–19"), unless the dates cross into a new year:
// for lists under a season heading, where the year would repeat on every row.
export function formatDateRange(start: string | null, end?: string | null, { year = true } = {}): string {
  if (!start) return 'Date to come';
  const s = parseDay(start);
  if (Number.isNaN(s.getTime())) return start;
  const e = end ? parseDay(end) : s;
  const withYear = (text: string, date: Date) => (year ? `${text}, ${date.getUTCFullYear()}` : text);
  if (Number.isNaN(e.getTime()) || e.getTime() === s.getTime()) {
    return withYear(fmt(s, { month: 'short', day: 'numeric' }), s);
  }
  if (s.getUTCFullYear() !== e.getUTCFullYear()) {
    return `${fmt(s, { month: 'short', day: 'numeric', year: 'numeric' })} – ${fmt(e, { month: 'short', day: 'numeric', year: 'numeric' })}`;
  }
  if (s.getUTCMonth() !== e.getUTCMonth()) {
    return withYear(`${fmt(s, { month: 'short', day: 'numeric' })} – ${fmt(e, { month: 'short', day: 'numeric' })}`, s);
  }
  return withYear(`${fmt(s, { month: 'short', day: 'numeric' })}–${fmt(e, { day: 'numeric' })}`, s);
}

export const formatUpdated = (generatedAt?: string) =>
  generatedAt
    ? new Date(generatedAt).toLocaleString('en-US', {
        timeZone: 'America/New_York',
        dateStyle: 'medium',
        timeStyle: 'short'
      })
    : null;

// Badge colors per event level; unknown levels fall back to the muted style.
export function levelClass(level: string | null | undefined): string {
  switch ((level ?? '').toLowerCase()) {
    case 'platinum':
      return 'bg-brand-primary text-white';
    case 'gold':
      return 'bg-amber-100 text-amber-900';
    case 'iron':
      return 'bg-brand-muted text-brand-ink';
    default:
      return 'bg-brand-muted text-brand-ink';
  }
}
