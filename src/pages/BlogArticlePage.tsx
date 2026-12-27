import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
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
        <p className="text-xs font-medium tracking-[0.24em] text-[#D1B26F] uppercase">
          404 · ARTICLE NOT FOUND
        </p>
        <h1 className="font-editorial mt-3 text-4xl font-semibold text-[#F5F5F5]">
          That article could not be found.
        </h1>
        <p className="mt-3 text-sm text-[#A8A8B0]">
          Explore all cloud, infrastructure, technology management, and research notes on the homepage.
        </p>
        <Link
          to="/#blog"
          className="mt-7 inline-block rounded-full bg-[#D1B26F] px-6 py-3 text-xs font-semibold tracking-wider text-[#1C1C1E] uppercase hover:bg-[#DFC58A]"
        >
          ← Back to Blog &amp; Insights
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
          className="inline-block text-xs font-semibold tracking-wider text-[#D1B26F] uppercase transition-colors hover:text-[#DFC58A]"
        >
          ← Back to All Insights
        </Link>

        <header className="mt-6">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="font-semibold tracking-wider text-[#D1B26F] uppercase">
              {post.category}
            </span>
            <span className="text-[#4A4A4F]">·</span>
            <span className="text-[#A8A8B0]">{post.publishedDate}</span>
            <span className="text-[#4A4A4F]">·</span>
            <span className="text-[#A8A8B0]">{post.readTime}</span>
          </div>

          <h1 className="font-editorial mt-4 text-4xl font-semibold leading-tight tracking-tight text-[#F5F5F5] sm:text-5xl">
            {post.title}
          </h1>
          <div className="gold-rule mt-5 w-16" />
          <p className="mt-5 text-base leading-relaxed text-[#C4C4CA] sm:text-lg">
            {post.summary}
          </p>

          <div className="mt-6 flex items-center gap-3 border-y border-[#4A4A4F]/50 py-4">
            <img
              src={SITE_CONFIG.portraits.hero}
              alt={SITE_CONFIG.fullName}
              className="h-10 w-10 rounded-full object-cover object-top ring-1 ring-[#D1B26F]/50"
            />
            <div>
              <p className="font-display text-sm font-semibold text-[#F5F5F5]">
                {SITE_CONFIG.fullName}
              </p>
              <p className="text-xs text-[#A8A8B0]">
                Cloud Infrastructure · Digital Innovation · Kathmandu, Nepal
              </p>
            </div>
          </div>
        </header>

        {/* Article Sections */}
        <div className="glass-panel mt-8 space-y-8 rounded-2xl p-6 sm:p-10">
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-editorial text-2xl font-semibold text-[#F5F5F5] sm:text-3xl">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3.5 text-sm leading-relaxed text-[#C4C4CA] sm:text-[15.5px]">
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {section.codeSnippet && (
                <div className="mt-5 overflow-hidden rounded-xl border border-[#4A4A4F]/70 bg-[#151517] text-[#F5F5F5]">
                  <div className="flex items-center justify-between border-b border-[#2E2E32] px-4 py-2 text-[11px] font-medium text-[#A8A8B0]">
                    <span>{section.codeSnippet.caption}</span>
                    <span className="text-[#D1B26F] uppercase">{section.codeSnippet.language}</span>
                  </div>
                  <pre className="overflow-x-auto p-4 text-xs leading-relaxed text-[#DFC58A]">
                    <code>{section.codeSnippet.code}</code>
                  </pre>
                </div>
              )}

              {section.bullets && (
                <ul className="mt-4 space-y-2.5">
                  {section.bullets.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#C4C4CA] sm:text-[15px]"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#D1B26F]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <div className="flex flex-wrap gap-2 border-t border-[#4A4A4F]/45 pt-6">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#4A4A4F]/70 bg-[#1C1C1E] px-3 py-1 text-xs text-[#D1B26F]"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Related Articles */}
        <div className="mt-12">
          <h2 className="font-editorial text-2xl font-semibold text-[#F5F5F5]">Continue Reading</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {relatedPosts.map((related) => (
              <Link
                key={related.slug}
                to={`/blog/${related.slug}`}
                className="glass-panel group rounded-xl p-5 transition-colors hover:border-[#D1B26F]/60"
              >
                <span className="text-[11px] font-semibold tracking-wider text-[#D1B26F] uppercase">
                  {related.category}
                </span>
                <h3 className="font-display mt-1.5 text-sm font-semibold text-[#F5F5F5] group-hover:text-[#D1B26F]">
                  {related.title}
                </h3>
                <span className="mt-3 inline-block text-xs font-semibold text-[#D1B26F]">
                  Read Article →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </article>
    </main>
  );
}
