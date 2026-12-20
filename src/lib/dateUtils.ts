import { weddingConfig, type Language, type WeddingEvent } from '../config/weddingConfig';
import type { TranslationDictionary } from '../i18n/translations';

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;

export function parseISODateParts(isoDate: string): { year: number; month: number; day: number } {
  const [y, m, d] = isoDate.split('-').map(Number);
  return { year: y, month: m, day: d };
}

/**
 * Formats an ISO date (YYYY-MM-DD) accurately in English or Marathi without
 * shifting across user timezones.
 */
export function formatWeddingDate(
  isoDate: string,
  lang: Language,
  options: { includeWeekday?: boolean; upper?: boolean } = {}
): string {
  if (!isoDate) return '';
  const { year, month, day } = parseISODateParts(isoDate);
  const utcDate = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
  const locale = lang === 'mr' ? 'mr-IN' : 'en-GB';

  const fmt = new Intl.DateTimeFormat(locale, {
    timeZone: 'UTC',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    ...(options.includeWeekday ? { weekday: 'long' } : {}),
  });

  const formatted = fmt.format(utcDate);
  return options.upper ? formatted.toUpperCase() : formatted;
}

export function formatWeekday(isoDate: string, lang: Language): string {
  if (!isoDate) return '';
  const { year, month, day } = parseISODateParts(isoDate);
  const utcDate = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
  return new Intl.DateTimeFormat(lang === 'mr' ? 'mr-IN' : 'en-US', {
    timeZone: 'UTC',
    weekday: 'long',
  }).format(utcDate);
}

export function formatMonthShort(isoDate: string, lang: Language): string {
  if (!isoDate) return '';
  const { year, month, day } = parseISODateParts(isoDate);
  const utcDate = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
  return new Intl.DateTimeFormat(lang === 'mr' ? 'mr-IN' : 'en-US', {
    timeZone: 'UTC',
    month: 'long',
  }).format(utcDate);
}

export function formatDayNumber(isoDate: string, lang: Language, padded = true): string {
  if (!isoDate) return '';
  const { day } = parseISODateParts(isoDate);
  if (lang === 'mr') {
    return new Intl.NumberFormat('mr-IN', { minimumIntegerDigits: padded ? 2 : 1 }).format(day);
  }
  return padded ? String(day).padStart(2, '0') : String(day);
}

export function formatYear(isoDate: string, lang: Language): string {
  if (!isoDate) return '';
  const { year } = parseISODateParts(isoDate);
  if (lang === 'mr') {
    return new Intl.NumberFormat('mr-IN', { useGrouping: false }).format(year);
  }
  return String(year);
}

/** Formats "HH:mm" (24h) into readable 12h time */
export function formatTime24(time24: string, lang: Language): string {
  if (!time24 || !/^\d{1,2}:\d{2}$/.test(time24.trim())) return '';
  const [h, m] = time24.trim().split(':').map(Number);
  const utc = new Date(Date.UTC(2027, 0, 1, h, m));
  return new Intl.DateTimeFormat(lang === 'mr' ? 'mr-IN' : 'en-US', {
    timeZone: 'UTC',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(utc);
}

export interface CountdownState {
  status: 'upcoming' | 'today' | 'passed';
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

/**
 * Computes exact countdown relative to Asia/Kolkata (+05:30).
 * Uses ceremonyStartTime24 if confirmed; otherwise targets start of 2 Feb 2027 IST.
 */
export function getCountdownState(nowMs: number = Date.now()): CountdownState {
  const { weddingDateISO, ceremonyStartTime24 } = weddingConfig.brand;
  const hasStartTime = Boolean(
    ceremonyStartTime24 && /^\d{1,2}:\d{2}$/.test(ceremonyStartTime24.trim())
  );
  const startTime = hasStartTime ? `${ceremonyStartTime24.trim().padStart(5, '0')}:00` : '00:00:00';

  const targetMs = new Date(`${weddingDateISO}T${startTime}+05:30`).getTime();
  const weddingDayStartMs = new Date(`${weddingDateISO}T00:00:00+05:30`).getTime();
  const weddingDayEndMs = new Date(`${weddingDateISO}T23:59:59+05:30`).getTime();

  if (nowMs >= weddingDayStartMs && nowMs <= weddingDayEndMs) {
    if (hasStartTime && nowMs < targetMs) {
      const diff = targetMs - nowMs;
      return {
        status: 'upcoming',
        days: 0,
        hours: Math.floor(diff / 3_600_000),
        minutes: Math.floor((diff % 3_600_000) / 60_000),
        seconds: Math.floor((diff % 60_000) / 1_000),
      };
    }
    return { status: 'today', days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  if (nowMs > weddingDayEndMs) {
    const elapsedMs = nowMs - weddingDayEndMs;
    const elapsedDays = Math.floor(elapsedMs / 86_400_000) + 1;
    return {
      status: 'passed',
      days: elapsedDays,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  const diff = Math.max(0, targetMs - nowMs);
  return {
    status: 'upcoming',
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff % 86_400_000) / 3_600_000),
    minutes: Math.floor((diff % 3_600_000) / 60_000),
    seconds: Math.floor((diff % 60_000) / 1_000),
  };
}

function nextISODate(isoDate: string): string {
  const { year, month, day } = parseISODateParts(isoDate);
  const dt = new Date(Date.UTC(year, month - 1, day + 1));
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const d = String(dt.getUTCDate()).padStart(2, '0');
  return `${y}${m}${d}`;
}

function compactDate(isoDate: string): string {
  return isoDate.replaceAll('-', '');
}

function istToUtcIcs(isoDate: string, time24: string): string {
  const [h, m] = time24.trim().split(':').map(Number);
  const { year, month, day } = parseISODateParts(isoDate);
  const utcMs = Date.UTC(year, month - 1, day, h, m, 0) - IST_OFFSET_MS;
  const d = new Date(utcMs);
  return `${d.getUTCFullYear()}${String(d.getUTCMonth() + 1).padStart(2, '0')}${String(
    d.getUTCDate()
  ).padStart(2, '0')}T${String(d.getUTCHours()).padStart(2, '0')}${String(
    d.getUTCMinutes()
  ).padStart(2, '0')}00Z`;
}

function escapeIcsText(value: string): string {
  return value
    .replaceAll('\\', '\\\\')
    .replaceAll(';', '\\;')
    .replaceAll(',', '\\,')
    .replaceAll('\n', '\\n');
}

function addHoursToTime24(time24: string, hoursToAdd: number): string {
  const [h, m] = time24.trim().split(':').map(Number);
  const totalMin = (h * 60 + m + hoursToAdd * 60) % (24 * 60);
  const nh = Math.floor(totalMin / 60);
  const nm = totalMin % 60;
  return `${String(nh).padStart(2, '0')}:${String(nm).padStart(2, '0')}`;
}

export interface CalendarPayload {
  uid: string;
  title: string;
  description: string;
  location: string;
  dateISO: string;
  startTime24?: string;
  endTime24?: string;
}

export function buildMainWeddingCalendarPayload(
  lang: Language,
  t: TranslationDictionary
): CalendarPayload {
  const venueParts = [
    weddingConfig.venue.name,
    weddingConfig.venue.addressLine,
    `${weddingConfig.brand.city[lang]}, ${weddingConfig.brand.state[lang]}, ${weddingConfig.brand.country[lang]}`,
  ].filter(Boolean);

  const hasTiming = Boolean(weddingConfig.brand.ceremonyStartTime24);
  const descriptionLines = [t.calendar.eventDescription];
  if (!hasTiming || !weddingConfig.venue.name) {
    descriptionLines.push(t.calendar.allDayNote);
  }
  if (weddingConfig.brand.muhurat[lang]) {
    descriptionLines.push(`${t.invitation.muhuratLabel}: ${weddingConfig.brand.muhurat[lang]}`);
  }

  return {
    uid: `omkar-weds-neha-${weddingConfig.brand.weddingDateISO}@shubhvivah`,
    title: t.calendar.eventTitle,
    description: descriptionLines.join('\n'),
    location: venueParts.join(', '),
    dateISO: weddingConfig.brand.weddingDateISO,
    startTime24: weddingConfig.brand.ceremonyStartTime24 || undefined,
    endTime24: weddingConfig.brand.ceremonyEndTime24 || undefined,
  };
}

export function buildEventCalendarPayload(
  event: WeddingEvent,
  lang: Language
): CalendarPayload {
  const location = [event.venueName, event.address, event.city[lang]].filter(Boolean).join(', ');
  const prefix = lang === 'mr' ? 'ओंकार आणि नेहा' : 'Omkar Weds Neha';
  return {
    uid: `omkar-weds-neha-${event.id}-${event.date}@shubhvivah`,
    title: `${event.title[lang]} — ${prefix}`,
    description: event.description[lang] || `${event.title[lang]} — ${prefix}`,
    location,
    dateISO: event.date,
    startTime24: event.startTime || undefined,
    endTime24: event.endTime || undefined,
  };
}

/** Generates a valid RFC 5545 .ics file (all-day if no time is confirmed yet) */
export function generateIcsContent(payload: CalendarPayload): string {
  const nowStamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Omkar Weds Neha//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${payload.uid}`,
    `DTSTAMP:${nowStamp}`,
  ];

  if (payload.startTime24 && /^\d{1,2}:\d{2}$/.test(payload.startTime24.trim())) {
    const startIcs = istToUtcIcs(payload.dateISO, payload.startTime24);
    const endTime =
      payload.endTime24 && /^\d{1,2}:\d{2}$/.test(payload.endTime24.trim())
        ? payload.endTime24
        : addHoursToTime24(payload.startTime24, 3);
    const endIcs = istToUtcIcs(payload.dateISO, endTime);
    lines.push(`DTSTART:${startIcs}`, `DTEND:${endIcs}`);
  } else {
    lines.push(
      `DTSTART;VALUE=DATE:${compactDate(payload.dateISO)}`,
      `DTEND;VALUE=DATE:${nextISODate(payload.dateISO)}`
    );
  }

  lines.push(
    `SUMMARY:${escapeIcsText(payload.title)}`,
    `DESCRIPTION:${escapeIcsText(payload.description)}`,
    `LOCATION:${escapeIcsText(payload.location)}`,
    'END:VEVENT',
    'END:VCALENDAR'
  );

  return lines.join('\r\n');
}

export function downloadIcsFile(payload: CalendarPayload, filename = 'omkar-weds-neha.ics'): void {
  const ics = generateIcsContent(payload);
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Builds a Google Calendar web intent URL (all-day when no start time is set) */
export function buildGoogleCalendarUrl(payload: CalendarPayload): string {
  let dates: string;
  if (payload.startTime24 && /^\d{1,2}:\d{2}$/.test(payload.startTime24.trim())) {
    const startIcs = istToUtcIcs(payload.dateISO, payload.startTime24);
    const endTime =
      payload.endTime24 && /^\d{1,2}:\d{2}$/.test(payload.endTime24.trim())
        ? payload.endTime24
        : addHoursToTime24(payload.startTime24, 3);
    const endIcs = istToUtcIcs(payload.dateISO, endTime);
    dates = `${startIcs}/${endIcs}`;
  } else {
    dates = `${compactDate(payload.dateISO)}/${nextISODate(payload.dateISO)}`;
  }

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: payload.title,
    dates,
    details: payload.description,
    location: payload.location,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function getGoogleMapsDirectionsUrl(): string {
  const { googleMapsUrl, coordinates, name, addressLine } = weddingConfig.venue;
  if (googleMapsUrl.trim()) return googleMapsUrl.trim();
  if (coordinates) {
    return `https://www.google.com/maps/dir/?api=1&destination=${coordinates.lat},${coordinates.lng}`;
  }
  const query = [name, addressLine, weddingConfig.venue.city.en, weddingConfig.venue.state.en]
    .filter(Boolean)
    .join(', ');
  if (name || addressLine) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  }
  return '';
}

export function getGoogleMapsEmbedSrc(): string {
  const { googleMapsEmbedUrl, coordinates } = weddingConfig.venue;
  if (googleMapsEmbedUrl.trim()) return googleMapsEmbedUrl.trim();
  if (coordinates) {
    return `https://maps.google.com/maps?q=${coordinates.lat},${coordinates.lng}&z=15&output=embed`;
  }
  return '';
}

export async function shareContent(options: {
  title: string;
  text: string;
  url?: string;
}): Promise<'shared' | 'copied' | 'failed'> {
  const shareUrl = options.url ?? (typeof window !== 'undefined' ? window.location.href : '');
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title: options.title,
        text: options.text,
        url: shareUrl,
      });
      return 'shared';
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return 'shared';
      }
    }
  }

  try {
    const fullText = `${options.text}\n${shareUrl}`.trim();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(fullText);
      return 'copied';
    }
    const ta = document.createElement('textarea');
    ta.value = fullText;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok ? 'copied' : 'failed';
  } catch {
    return 'failed';
  }
}

export function formatDigit(value: number, lang: Language): string {
  if (lang === 'mr') {
    return new Intl.NumberFormat('mr-IN', { minimumIntegerDigits: 2, useGrouping: false }).format(
      value
    );
  }
  return String(value).padStart(2, '0');
}
