import { motion } from 'framer-motion';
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
          {/* Subtle atmospheric sky glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-sky-200/45 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-cyan-100/50 blur-3xl"
          />

          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
              className="max-w-3xl"
            >
              <p className="font-display text-xs font-semibold tracking-[0.24em] text-sky-700 uppercase">
                LET&apos;S WORK TOGETHER
              </p>
              <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Have a project, an idea, or an opportunity? Let&apos;s make it happen.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Whether you&apos;re hiring for cloud &amp; IT infrastructure roles, exploring a digital product idea, or collaborating on applied research, I&apos;d love to connect directly.
              </p>
            </motion.div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {COLLABORATION_CATEGORIES.map((item, idx) => {
                const Icon = ICONS[idx % ICONS.length];
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.05 }}
                    onClick={() => handleStartConversation(item.subject)}
                    className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-sky-100 bg-white/85 p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-md hover:shadow-sky-500/10"
                  >
                    <div>
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600 transition-colors group-hover:bg-sky-600 group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="font-display mt-4 text-base font-bold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                        {item.description}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-sky-700">
                      <span>Select topic</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </motion.button>
                );
              })}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                id="collaborate-start-conversation-btn"
                onClick={() => handleStartConversation('General Inquiry — Let’s Connect')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-sky-600 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(2,132,199,0.45)] transition-all hover:-translate-y-0.5 hover:bg-sky-700"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <span className="text-xs font-medium text-slate-500">
                Personal direct response · Based in Kathmandu, Nepal (NPT, UTC+5:45)
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
