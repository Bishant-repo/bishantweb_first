import { useEffect, useState, type FormEvent } from 'react';
import { SITE_CONFIG } from '../data/portfolioData';

interface ContactSectionProps {
  preselectedSubject: string;
}

export function ContactSection({ preselectedSubject }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [formNotice, setFormNotice] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  useEffect(() => {
    if (preselectedSubject) {
      setSubject(preselectedSubject);
    }
  }, [preselectedSubject]);

  const buildDraftBody = () =>
    `Hi Bishant,\n\n${message.trim()}\n\n---\nFrom: ${name.trim()} (${email.trim()})`;

  const buildMailtoHref = () => {
    const cleanSubject = subject.trim() || 'Portfolio Inquiry';
    const body = buildDraftBody();
    return `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(cleanSubject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setFormNotice('Please complete all four fields before opening your email client.');
      return;
    }

    window.location.href = buildMailtoHref();
    setFormNotice(
      `Your default email app has been triggered with a pre-filled draft addressed to ${SITE_CONFIG.email}. If no mail client opened automatically, use the "Copy Message Draft" button below or email directly.`
    );
  };

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const copyMessageDraft = async () => {
    const text = `To: ${SITE_CONFIG.email}\nSubject: ${subject || 'Portfolio Inquiry'}\n\n${buildDraftBody()}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2400);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <section id="contact" className="cloudscape-section-soft relative scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Direct Channels (typographic editorial list, zero icon boxes) */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.26em] text-[#D1B26F] uppercase">
              CONTACT
            </p>
            <h2 className="font-editorial mt-3 text-4xl font-semibold tracking-tight text-[#F5F5F5] sm:text-5xl">
              Let&apos;s Connect Directly.
            </h2>
            <div className="gold-rule mt-4 w-16" />
            <p className="mt-4 text-sm leading-relaxed text-[#A8A8B0] sm:text-base">
              Reach out anytime for cloud &amp; infrastructure roles, technology projects, research dialogue, or professional collaborations.
            </p>

            <div className="mt-8 space-y-3">
              {/* Email */}
              <div className="glass-panel flex items-center justify-between gap-3 rounded-xl px-5 py-4">
                <a href={`mailto:${SITE_CONFIG.email}`} className="min-w-0">
                  <p className="text-[11px] font-medium tracking-wider text-[#D1B26F] uppercase">
                    Email
                  </p>
                  <p className="mt-0.5 truncate text-sm font-medium text-[#F5F5F5]">
                    {SITE_CONFIG.email}
                  </p>
                </a>
                <button
                  type="button"
                  onClick={copyAddress}
                  aria-label="Copy email address"
                  className="shrink-0 cursor-pointer rounded-full border border-[#4A4A4F] bg-[#1C1C1E] px-3 py-1.5 text-xs font-medium text-[#F5F5F5] hover:border-[#D1B26F] hover:text-[#D1B26F]"
                >
                  {copiedEmail ? 'Copied' : 'Copy'}
                </button>
              </div>

              {/* LinkedIn */}
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel flex items-center justify-between gap-3 rounded-xl px-5 py-4 transition-colors hover:border-[#D1B26F]/60"
              >
                <div>
                  <p className="text-[11px] font-medium tracking-wider text-[#D1B26F] uppercase">
                    LinkedIn
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#F5F5F5]">
                    Bishant Prasad Bidari
                  </p>
                </div>
                <span className="text-xs text-[#A8A8B0]">↗</span>
              </a>

              {/* GitHub */}
              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel flex items-center justify-between gap-3 rounded-xl px-5 py-4 transition-colors hover:border-[#D1B26F]/60"
              >
                <div>
                  <p className="text-[11px] font-medium tracking-wider text-[#D1B26F] uppercase">
                    GitHub
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#F5F5F5]">
                    github.com/Bishant-repo
                  </p>
                </div>
                <span className="text-xs text-[#A8A8B0]">↗</span>
              </a>

              {/* Location */}
              <div className="glass-panel-subtle rounded-xl px-5 py-4">
                <p className="text-[11px] font-medium tracking-wider text-[#D1B26F] uppercase">
                  Location
                </p>
                <p className="mt-0.5 text-sm font-medium text-[#F5F5F5]">{SITE_CONFIG.location}</p>
              </div>
            </div>
          </div>

          {/* Static-First Contact Composer */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="glass-panel rounded-2xl p-6 sm:p-8"
              noValidate
            >
              <div className="mb-6">
                <h3 className="font-editorial text-2xl font-semibold text-[#F5F5F5]">
                  Compose a Message
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#A8A8B0]">
                  This portfolio runs as a pure static site with zero tracking or third-party form servers. Submitting opens a pre-filled email draft directly in your email client.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#D0D0D6]">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Sharma"
                    className="mt-1.5 w-full rounded-lg border border-[#4A4A4F] bg-[#1C1C1E] px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-[#787880] focus:border-[#D1B26F] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[#D0D0D6]">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-lg border border-[#4A4A4F] bg-[#1C1C1E] px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-[#787880] focus:border-[#D1B26F] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="contact-subject" className="block text-xs font-medium text-[#D0D0D6]">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Cloud Engineering Opportunity / Project Collaboration"
                  className="mt-1.5 w-full rounded-lg border border-[#4A4A4F] bg-[#1C1C1E] px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-[#787880] focus:border-[#D1B26F] focus:outline-none"
                />
              </div>

              <div className="mt-4">
                <label htmlFor="contact-message" className="block text-xs font-medium text-[#D0D0D6]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share a bit about the role, project scope, or collaboration idea..."
                  className="mt-1.5 w-full resize-y rounded-lg border border-[#4A4A4F] bg-[#1C1C1E] px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-[#787880] focus:border-[#D1B26F] focus:outline-none"
                />
              </div>

              {formNotice && (
                <div
                  role="status"
                  className="mt-4 rounded-xl border border-[#D1B26F]/45 bg-[#D1B26F]/10 px-4 py-3 text-xs leading-relaxed text-[#DFC58A]"
                >
                  {formNotice}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  id="contact-submit-btn"
                  className="cursor-pointer rounded-full bg-[#D1B26F] px-6 py-3 text-xs font-semibold tracking-wider text-[#1C1C1E] uppercase transition-colors hover:bg-[#DFC58A]"
                >
                  Open Email Draft
                </button>

                <button
                  type="button"
                  onClick={copyMessageDraft}
                  className="cursor-pointer rounded-full border border-[#4A4A4F] bg-[#1C1C1E] px-5 py-3 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-[#D1B26F] hover:text-[#D1B26F]"
                >
                  {copiedDraft ? 'Draft Copied' : 'Copy Message Draft'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
