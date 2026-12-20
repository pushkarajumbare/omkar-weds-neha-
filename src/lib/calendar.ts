import { weddingData } from "../data/weddingData";

/**
 * Generates an RFC 5545 .ics calendar file for Omkar Weds Neha with
 * Asia/Kolkata timezone handling and a 1-day-prior reminder VALARM.
 */
export function downloadWeddingIcs(): void {
  const startDate = new Date(weddingData.event.dateISO);
  const durationHours = weddingData.event.durationHours || 4;
  const endDate = new Date(startDate.getTime() + durationHours * 3600 * 1000);

  const toUtcStamp = (d: Date) =>
    d
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d{3}/, "");

  const escapeIcs = (str: string) =>
    str
      .replace(/\\/g, "\\\\")
      .replace(/;/g, "\\;")
      .replace(/,/g, "\\,")
      .replace(/\n/g, "\\n");

  const location = [
    weddingData.venue.name,
    weddingData.venue.addressLine1,
    weddingData.venue.addressLine2,
  ]
    .filter(Boolean)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();

  const icsLines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Omkar Weds Neha//Royal Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-TIMEZONE:Asia/Kolkata",
    "BEGIN:VEVENT",
    `UID:omkar-weds-neha-${toUtcStamp(startDate)}@royal-invite`,
    `DTSTAMP:${toUtcStamp(new Date())}`,
    `DTSTART:${toUtcStamp(startDate)}`,
    `DTEND:${toUtcStamp(endDate)}`,
    `SUMMARY:${escapeIcs(weddingData.event.calendarTitle)}`,
    `DESCRIPTION:${escapeIcs(weddingData.event.calendarDescription)}`,
    `LOCATION:${escapeIcs(location)}`,
    "BEGIN:VALARM",
    "ACTION:DISPLAY",
    `DESCRIPTION:${escapeIcs(weddingData.event.calendarTitle)}`,
    "TRIGGER:-P1D",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  const blob = new Blob([icsLines.join("\r\n")], {
    type: "text/calendar;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "omkar-weds-neha-2027.ics";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function getGoogleCalendarUrl(): string {
  const startDate = new Date(weddingData.event.dateISO);
  const durationHours = weddingData.event.durationHours || 4;
  const endDate = new Date(startDate.getTime() + durationHours * 3600 * 1000);

  const toUtcStamp = (d: Date) =>
    d
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d{3}/, "");

  const location = [
    weddingData.venue.name,
    weddingData.venue.addressLine1,
    weddingData.venue.addressLine2,
  ]
    .filter(Boolean)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: weddingData.event.calendarTitle,
    dates: `${toUtcStamp(startDate)}/${toUtcStamp(endDate)}`,
    details: weddingData.event.calendarDescription,
    location,
    ctz: "Asia/Kolkata",
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
