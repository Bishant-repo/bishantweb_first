import { COLLABORATION_CATEGORIES } from '../data/portfolioData';

interface CollaborateSectionProps {
  onSelectTopic: (subject: string) => void;
}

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
        <div className="glass-panel relative overflow-hidden rounded-2xl p-7 sm:p-10 lg:p-14">
          <div className="relative z-10">
            <div className="max-w-3xl">
              <p className="text-xs font-medium tracking-[0.26em] text-[#D1B26F] uppercase">
                LET&apos;S WORK TOGETHER
              </p>
              <h2 className="font-editorial mt-3 text-4xl font-semibold tracking-tight text-[#F5F5F5] sm:text-5xl">
                Have a project, an idea, or an opportunity? Let&apos;s make it happen.
              </h2>
              <div className="gold-rule mt-4 w-16" />
              <p className="mt-4 text-sm leading-relaxed text-[#C4C4CA] sm:text-base">
                Whether you&apos;re hiring for cloud &amp; IT infrastructure roles, exploring a digital product idea, or collaborating on applied research, I&apos;d love to connect directly.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {COLLABORATION_CATEGORIES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleStartConversation(item.subject)}
                  className="group flex cursor-pointer flex-col justify-between rounded-xl border border-[#4A4A4F]/65 bg-[#1C1C1E]/85 p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#D1B26F]"
                >
                  <div>
                    <span className="font-editorial text-xl font-semibold text-[#D1B26F]">
                      0{idx + 1}
                    </span>
                    <h3 className="font-display mt-3 text-base font-semibold text-[#F5F5F5]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#A8A8B0] sm:text-[13px]">
                      {item.description}
                    </p>
                  </div>
                  <span className="mt-5 text-xs font-semibold text-[#D1B26F]">
                    Select topic →
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                id="collaborate-start-conversation-btn"
                onClick={() => handleStartConversation('General Inquiry — Let’s Connect')}
                className="cursor-pointer rounded-full bg-[#D1B26F] px-7 py-3.5 text-xs font-semibold tracking-wider text-[#1C1C1E] uppercase transition-colors hover:bg-[#DFC58A]"
              >
                Start a Conversation →
              </button>
              <span className="text-xs text-[#A8A8B0]">
                Personal direct response · Based in Kathmandu, Nepal (NPT, UTC+5:45)
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
