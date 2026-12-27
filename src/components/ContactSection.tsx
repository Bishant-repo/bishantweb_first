import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Mail, MapPin, Send } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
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
          {/* Direct Channels */}
          <div className="lg:col-span-5">
            <p className="font-display text-xs font-semibold tracking-[0.24em] text-sky-400 uppercase">
              CONTACT
            </p>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-slate-50 sm:text-4xl">
              Let&apos;s Connect Directly.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-400">
              Reach out anytime for cloud &amp; infrastructure roles, technology projects, research dialogue, or professional collaborations.
            </p>

            <div className="mt-8 space-y-3.5">
              {/* Email Card */}
              <div className="glass-panel flex items-center justify-between gap-3 rounded-2xl p-4">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex min-w-0 items-center gap-3.5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-400/15 text-sky-300">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-400">Email</p>
                    <p className="truncate text-sm font-semibold text-slate-100">
                      {SITE_CONFIG.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={copyAddress}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-sky-400/50 hover:text-sky-300"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn */}
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel flex items-center justify-between gap-3 rounded-2xl p-4 transition-all hover:border-sky-400/50"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-400/15 text-sky-300">
                    <LinkedInIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-slate-400">LinkedIn</p>
                    <p className="text-sm font-semibold text-slate-100">
                      Bishant Prasad Bidari
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-slate-500" />
              </a>

              {/* GitHub */}
              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel flex items-center justify-between gap-3 rounded-2xl p-4 transition-all hover:border-sky-400/50"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-400/15 text-sky-300">
                    <GitHubIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-slate-400">GitHub</p>
                    <p className="text-sm font-semibold text-slate-100">
                      github.com/Bishant-repo
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-slate-500" />
              </a>

              {/* Location */}
              <div className="glass-panel-subtle flex items-center gap-3.5 rounded-2xl p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-sky-400">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-slate-400">Location</p>
                  <p className="text-sm font-semibold text-slate-100">{SITE_CONFIG.location}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Static-First Contact Composer */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="glass-panel rounded-3xl p-6 sm:p-8"
              noValidate
            >
              <div className="mb-6">
                <h3 className="font-display text-xl font-bold text-slate-50">
                  Compose a Message
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  This portfolio runs as a pure static site with zero tracking or third-party form servers. Submitting opens a pre-filled email draft directly in your email client.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-300">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Sharma"
                    className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/75 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-300">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/75 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="contact-subject" className="block text-xs font-semibold text-slate-300">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Cloud Engineering Opportunity / Project Collaboration"
                  className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/75 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                />
              </div>

              <div className="mt-4">
                <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share a bit about the role, project scope, or collaboration idea..."
                  className="mt-1.5 w-full resize-y rounded-xl border border-slate-700/80 bg-slate-950/75 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                />
              </div>

              {formNotice && (
                <div
                  role="status"
                  className="mt-4 rounded-2xl border border-sky-400/35 bg-sky-400/12 px-4 py-3 text-xs leading-relaxed text-sky-200"
                >
                  {formNotice}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  id="contact-submit-btn"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-sm shadow-sky-400/25 transition-all hover:bg-sky-300"
                >
                  <Send className="h-4 w-4" />
                  <span>Open Email Draft</span>
                </button>

                <button
                  type="button"
                  onClick={copyMessageDraft}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-5 py-3 text-xs font-semibold text-slate-200 transition-colors hover:border-sky-400/50 hover:text-sky-300"
                >
                  {copiedDraft ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" />
                      <span>Draft Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy Message Draft</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
