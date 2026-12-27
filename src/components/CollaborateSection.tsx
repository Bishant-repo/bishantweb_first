import { ArrowRight, Briefcase, Compass, FlaskConical, Laptop } from 'lucide-react';
import { COLLABORATION_CATEGORIES } from '../data/portfolioData';

interface CollaborateSectionProps {
  onSelectTopic: (subject: string) => void;
}

const ICONS = [Briefcase, Compass, Laptop, FlaskConical];

export function CollaborateSection({ onSelectTopic }: CollaborateSectionProps) {
  const handleStartConversation = (subject?: string) => {
    if (subject) {
      onSelectTopic(subject);
    }
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="collaborate" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel relative overflow-hidden rounded-[36px] p-7 sm:p-10 lg:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-sky-500/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-cyan-500/12 blur-3xl"
          />

          <div className="relative z-10">
            <div className="max-w-3xl">
              <p className="font-display text-xs font-semibold tracking-[0.24em] text-sky-400 uppercase">
                LET&apos;S WORK TOGETHER
              </p>
              <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-slate-50 sm:text-4xl">
                Have a project, an idea, or an opportunity? Let&apos;s make it happen.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                Whether you&apos;re hiring for cloud &amp; IT infrastructure roles, exploring a digital product idea, or collaborating on applied research, I&apos;d love to connect directly.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {COLLABORATION_CATEGORIES.map((item, idx) => {
                const Icon = ICONS[idx % ICONS.length];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleStartConversation(item.subject)}
                    className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-800 bg-slate-950/65 p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/50 hover:bg-[#0D1B33]"
                  >
                    <div>
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-400/15 text-sky-300 transition-colors group-hover:bg-sky-400 group-hover:text-slate-950">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="font-display mt-4 text-base font-bold text-slate-100">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-[13px]">
                        {item.description}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-sky-300">
                      <span>Select topic</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                id="collaborate-start-conversation-btn"
                onClick={() => handleStartConversation('General Inquiry — Let’s Connect')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-sky-400 px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_14px_32px_-8px_rgba(56,189,248,0.45)] transition-all hover:-translate-y-0.5 hover:bg-sky-300"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <span className="text-xs font-medium text-slate-400">
                Personal direct response · Based in Kathmandu, Nepal (NPT, UTC+5:45)
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
