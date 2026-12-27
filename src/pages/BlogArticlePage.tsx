import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogPosts';
import { SITE_CONFIG } from '../data/portfolioData';

export function BlogArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    if (post) {
      document.title = `${post.title} — ${SITE_CONFIG.fullName}`;
    } else {
      document.title = `Article Not Found — ${SITE_CONFIG.fullName}`;
    }
    return () => {
      document.title =
        'Bishant Prasad Bidari — Cloud Infrastructure, Digital Innovation & Technology Leadership';
    };
  }, [post]);

  if (!post) {
    return (
      <main className="mx-auto max-w-3xl px-4 pt-36 pb-24 text-center sm:px-6">
        <p className="font-display text-xs font-semibold tracking-[0.22em] text-sky-400 uppercase">
          404 · ARTICLE NOT FOUND
        </p>
        <h1 className="font-display mt-3 text-3xl font-extrabold text-slate-50">
          That article could not be found.
        </h1>
        <p className="mt-3 text-sm text-slate-400">
          Explore all cloud, infrastructure, technology management, and research notes on the homepage.
        </p>
        <Link
          to="/#blog"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-sky-300"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Blog &amp; Insights</span>
        </Link>
      </main>
    );
  }

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <main className="cloudscape-section-soft min-h-screen pt-28 pb-24 sm:pt-32">
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/#blog"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 transition-colors hover:text-sky-300"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to All Insights</span>
        </Link>

        <header className="mt-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-sky-400/15 px-3 py-1 text-xs font-semibold text-sky-300">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
              <Calendar className="h-3.5 w-3.5" />
              {post.publishedDate}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
              <Clock className="h-3.5 w-3.5" />
              {post.readTime}
            </span>
          </div>

          <h1 className="font-display mt-4 text-3xl font-extrabold leading-tight tracking-tight text-slate-50 sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            {post.summary}
          </p>

          <div className="mt-6 flex items-center gap-3 border-y border-slate-800 py-4">
            <img
              src={SITE_CONFIG.portraits.hero}
              alt={SITE_CONFIG.fullName}
              className="h-10 w-10 rounded-full object-cover object-top ring-1 ring-slate-700"
            />
            <div>
              <p className="font-display text-sm font-bold text-slate-100">
                {SITE_CONFIG.fullName}
              </p>
              <p className="text-xs text-slate-400">
                Cloud Infrastructure · Digital Innovation · Kathmandu, Nepal
              </p>
            </div>
          </div>
        </header>

        {/* Article Sections */}
        <div className="glass-panel mt-8 space-y-8 rounded-3xl p-6 sm:p-10">
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-xl font-bold text-slate-50 sm:text-2xl">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3.5 text-sm leading-relaxed text-slate-300 sm:text-[15.5px]">
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {section.codeSnippet && (
                <div className="mt-5 overflow-hidden rounded-2xl border border-slate-700/80 bg-[#030710] text-slate-100">
                  <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2 text-[11px] font-medium text-slate-400">
                    <span>{section.codeSnippet.caption}</span>
                    <span className="uppercase">{section.codeSnippet.language}</span>
                  </div>
                  <pre className="overflow-x-auto p-4 text-xs leading-relaxed text-sky-200">
                    <code>{section.codeSnippet.code}</code>
                  </pre>
                </div>
              )}

              {section.bullets && (
                <ul className="mt-4 space-y-2.5">
                  {section.bullets.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300 sm:text-[15px]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <div className="flex flex-wrap gap-2 border-t border-slate-800 pt-6">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-sky-400/12 px-3 py-1 text-xs font-medium text-sky-300"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Related Articles */}
        <div className="mt-12">
          <h2 className="font-display text-lg font-bold text-slate-100">Continue Reading</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {relatedPosts.map((related) => (
              <Link
                key={related.slug}
                to={`/blog/${related.slug}`}
                className="glass-panel group rounded-2xl p-5 transition-all hover:-translate-y-0.5 hover:border-sky-400/50"
              >
                <span className="text-[11px] font-semibold text-sky-400">{related.category}</span>
                <h3 className="font-display mt-1.5 text-sm font-bold text-slate-100 group-hover:text-sky-300">
                  {related.title}
                </h3>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-sky-300">
                  <span>Read Article</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </article>
    </main>
  );
}
