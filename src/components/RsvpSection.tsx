import { useState, type FormEvent } from 'react';
import { CheckCircle2, Heart, Mail, Minus, Phone, Plus, Send } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { useLanguage } from '../context/LanguageContext';
import { formatWeddingDate } from '../lib/dateUtils';
import { CardCornerFiligree, GoldDivider, SectionHeader } from './Ornaments';
import { Reveal } from '../hooks/useReveal';

interface RsvpSectionProps {
  onNotify: (msg: string, tone?: 'success' | 'info') => void;
}

export function RsvpSection({ onNotify }: RsvpSectionProps) {
  const { language, t } = useLanguage();
  const { rsvp } = weddingConfig;

  const cleanWhatsApp = rsvp.whatsappNumber.replace(/\D/g, '');
  const hasWhatsApp = cleanWhatsApp.length >= 10;
  const hasEndpoint = Boolean(rsvp.endpointUrl.trim());
  const hasPhone = Boolean(rsvp.phoneDisplay.trim());
  const hasEmail = Boolean(rsvp.email.trim());
  const hasFormChannel = hasWhatsApp || hasEndpoint;
  const hasAnyContact = hasFormChannel || hasPhone || hasEmail;

  const [name, setName] = useState('');
  const [guests, setGuests] = useState(2);
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const deadlineText = rsvp.deadlineISO
    ? formatWeddingDate(rsvp.deadlineISO, language)
    : '';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      onNotify(t.rsvp.validationName, 'info');
      return;
    }

    if (hasEndpoint) {
      setSubmitting(true);
      try {
        const res = await fetch(rsvp.endpointUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: name.trim(),
            guests: attending === 'yes' ? guests : 0,
            attending,
            contact: contact.trim(),
            message: message.trim(),
            language,
            submittedAt: new Date().toISOString(),
          }),
        });
        if (!res.ok) throw new Error('Request failed');
        setSubmitted(true);
        onNotify(t.rsvp.sentSuccess, 'success');
      } catch {
        onNotify(t.rsvp.sentError, 'info');
      } finally {
        setSubmitting(false);
      }
      return;
    }

    if (hasWhatsApp) {
      const lines = [
        t.rsvp.whatsappGreeting,
        `${t.rsvp.nameLabel}: ${name.trim()}`,
        attending === 'yes' ? t.rsvp.whatsappAttending : t.rsvp.whatsappDeclining,
      ];
      if (attending === 'yes') {
        lines.push(`${t.rsvp.whatsappGuestCount}: ${guests}`);
      }
      if (contact.trim()) {
        lines.push(`${t.rsvp.whatsappContact}: ${contact.trim()}`);
      }
      if (message.trim()) {
        lines.push(`${t.rsvp.whatsappMessage}: ${message.trim()}`);
      }

      const url = `https://wa.me/${cleanWhatsApp}?text=${encodeURIComponent(lines.join('\n'))}`;
      window.open(url, '_blank', 'noopener,noreferrer');
      setSubmitted(true);
      onNotify(t.rsvp.sentSuccess, 'success');
    }
  };

  return (
    <section
      id="rsvp"
      className="relative scroll-mt-16 px-4 py-20 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <SectionHeader
            eyebrow={t.rsvp.eyebrow}
            heading={t.rsvp.heading}
            subtitle={t.rsvp.subtitle}
          />
        </Reveal>

        <Reveal delayMs={100} className="mt-12">
          <div className="stationery-card rounded-[28px] px-6 py-10 sm:px-10 sm:py-12">
            <CardCornerFiligree />

            {!hasAnyContact ? (
              /* Graceful informational note until family provides actual RSVP contact details */
              <div className="mx-auto max-w-lg text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#c7ab7a]/55 bg-[#f8ecea] text-[#8c4656]">
                  <Heart className="h-5 w-5 fill-[#e3b8be] text-[#8c4656]" aria-hidden="true" />
                </div>
                <h3 className="font-display mt-5 text-2xl font-semibold text-[#7c3d4c] sm:text-3xl">
                  {t.rsvp.awaitingContactHeading}
                </h3>
                <GoldDivider className="my-4" />
                <p className="text-sm leading-relaxed text-[#6b5954] sm:text-base">
                  {t.rsvp.awaitingContactMessage}
                </p>
              </div>
            ) : (
              <div>
                {deadlineText && (
                  <p className="mb-6 text-center text-xs font-medium uppercase tracking-[0.2em] text-[#8e6f3b]">
                    {t.rsvp.replyByLabel}: {deadlineText}
                  </p>
                )}

                {hasFormChannel && !submitted && (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label
                        htmlFor="rsvp-name"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-[#5f4e4a]"
                      >
                        {t.rsvp.nameLabel} *
                      </label>
                      <input
                        id="rsvp-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.rsvp.namePlaceholder}
                        className="w-full rounded-xl border border-[#c7ab7a]/50 bg-[#fffdfb] px-4 py-3 text-sm text-[#3c2f2d] placeholder:text-[#a2918b] focus:border-[#8c4656] focus:outline-none focus:ring-2 focus:ring-[#e3b8be]/40"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {/* Attendance radio buttons */}
                      <div>
                        <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#5f4e4a]">
                          {t.rsvp.attendanceLabel}
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => setAttending('yes')}
                            aria-pressed={attending === 'yes'}
                            className={`rounded-xl border px-3 py-2.5 text-xs font-medium transition-all ${
                              attending === 'yes'
                                ? 'border-[#8c4656] bg-[#8c4656] text-[#fffdfb]'
                                : 'border-[#c7ab7a]/45 bg-[#fffdfb] text-[#5f4e4a] hover:bg-[#f8ecea]'
                            }`}
                          >
                            {t.rsvp.attendingYes}
                          </button>
                          <button
                            type="button"
                            onClick={() => setAttending('no')}
                            aria-pressed={attending === 'no'}
                            className={`rounded-xl border px-3 py-2.5 text-xs font-medium transition-all ${
                              attending === 'no'
                                ? 'border-[#8c4656] bg-[#8c4656] text-[#fffdfb]'
                                : 'border-[#c7ab7a]/45 bg-[#fffdfb] text-[#5f4e4a] hover:bg-[#f8ecea]'
                            }`}
                          >
                            {t.rsvp.attendingNo}
                          </button>
                        </div>
                      </div>

                      {/* Guest count stepper */}
                      {attending === 'yes' && (
                        <div>
                          <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#5f4e4a]">
                            {t.rsvp.guestsLabel}
                          </p>
                          <div className="flex h-[42px] items-center justify-between rounded-xl border border-[#c7ab7a]/50 bg-[#fffdfb] px-2">
                            <button
                              type="button"
                              onClick={() => setGuests((g) => Math.max(1, g - 1))}
                              aria-label={t.rsvp.decreaseGuests}
                              className="flex h-8 w-8 items-center justify-center rounded-lg text-[#7c3d4c] hover:bg-[#f8ecea]"
                            >
                              <Minus className="h-4 w-4" />
                            </button>
                            <span className="font-display text-xl font-semibold text-[#7c3d4c]">
                              {guests}
                            </span>
                            <button
                              type="button"
                              onClick={() => setGuests((g) => Math.min(20, g + 1))}
                              aria-label={t.rsvp.increaseGuests}
                              className="flex h-8 w-8 items-center justify-center rounded-lg text-[#7c3d4c] hover:bg-[#f8ecea]"
                            >
                              <Plus className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="rsvp-contact"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-[#5f4e4a]"
                      >
                        {t.rsvp.contactLabel}
                      </label>
                      <input
                        id="rsvp-contact"
                        type="text"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder={t.rsvp.contactPlaceholder}
                        className="w-full rounded-xl border border-[#c7ab7a]/50 bg-[#fffdfb] px-4 py-3 text-sm text-[#3c2f2d] placeholder:text-[#a2918b] focus:border-[#8c4656] focus:outline-none focus:ring-2 focus:ring-[#e3b8be]/40"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="rsvp-message"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-[#5f4e4a]"
                      >
                        {t.rsvp.messageLabel}
                      </label>
                      <textarea
                        id="rsvp-message"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={t.rsvp.messagePlaceholder}
                        className="w-full resize-none rounded-xl border border-[#c7ab7a]/50 bg-[#fffdfb] px-4 py-3 text-sm text-[#3c2f2d] placeholder:text-[#a2918b] focus:border-[#8c4656] focus:outline-none focus:ring-2 focus:ring-[#e3b8be]/40"
                      />
                    </div>

                    <div className="pt-2 text-center">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="btn-primary inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-medium disabled:opacity-65"
                      >
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {hasEndpoint ? t.rsvp.submitEndpoint : t.rsvp.submitWhatsApp}
                        </span>
                      </button>
                    </div>
                  </form>
                )}

                {submitted && (
                  <div className="py-6 text-center">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-[#8c4656]" aria-hidden="true" />
                    <p className="font-display mt-3 text-2xl font-semibold text-[#7c3d4c]">
                      {t.rsvp.sentSuccess}
                    </p>
                  </div>
                )}

                {/* Direct Contact Actions */}
                {(hasPhone || hasEmail || rsvp.contactName) && (
                  <div
                    className={`flex flex-wrap items-center justify-center gap-3 ${
                      hasFormChannel ? 'mt-8 border-t border-[#c7ab7a]/25 pt-6' : ''
                    }`}
                  >
                    {rsvp.contactName && (
                      <p className="w-full text-center text-xs font-medium text-[#7f6d68]">
                        {t.rsvp.contactPersonLabel}:{' '}
                        <span className="font-semibold text-[#5f4e4a]">{rsvp.contactName}</span>
                      </p>
                    )}
                    {hasPhone && (
                      <a
                        href={`tel:${rsvp.phoneDisplay.replace(/\s+/g, '')}`}
                        className="btn-outline inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium"
                      >
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        <span>{rsvp.phoneDisplay}</span>
                      </a>
                    )}
                    {hasEmail && (
                      <a
                        href={`mailto:${rsvp.email}`}
                        className="btn-outline inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>{t.rsvp.emailHost}</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
