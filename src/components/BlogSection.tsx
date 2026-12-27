import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BLOG_POSTS } from '../data/blogPosts';

const CATEGORIES = [
  'All',
  'Cloud & AWS',
  'Infrastructure & Networking',
  'Linux & DevOps',
  'Technology Management',
  'Research & Innovation',
] as const;

export function BlogSection() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All');

  const posts =
    selectedCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  return (
    <section id="blog" className="cloudscape-section-soft relative scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.26em] text-[#D1B26F] uppercase">
              BLOG &amp; INSIGHTS
            </p>
            <h2 className="font-editorial mt-3 text-4xl font-semibold tracking-tight text-[#F5F5F5] sm:text-5xl">
              Field Notes Across Cloud, Infrastructure, Management &amp; Research.
            </h2>
            <div className="gold-rule mt-4 w-16" />
            <p className="mt-4 text-sm leading-relaxed text-[#A8A8B0] sm:text-base">
              Concise technical tutorials, AWS learning notes, networking checklists, and reflections on building practical systems.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`cursor-pointer rounded-full px-3.5 py-2 text-xs font-medium transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#D1B26F] text-[#1C1C1E]'
                    : 'border border-[#4A4A4F] bg-[#2E2E32]/70 text-[#C4C4CA] hover:border-[#D1B26F]/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Articles Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <motion.article
              key={post.slug}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="glass-panel group flex flex-col justify-between rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#D1B26F]/55"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-semibold tracking-wider text-[#D1B26F] uppercase">
                    {post.category}
                  </span>
                  <span className="text-[#A8A8B0]">{post.readTime}</span>
                </div>

                <h3 className="font-display mt-4 text-lg font-semibold leading-snug text-[#F5F5F5] transition-colors group-hover:text-[#D1B26F]">
                  <Link to={`/blog/${post.slug}`} className="focus:outline-none">
                    {post.title}
                  </Link>
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#C4C4CA]">
                  {post.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-[#4A4A4F]/45 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#1C1C1E]/90 px-2.5 py-0.5 text-[11px] text-[#A8A8B0]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-[#A8A8B0]">{post.publishedDate}</span>
                  <Link
                    to={`/blog/${post.slug}`}
                    id={`read-article-${post.slug}`}
                    className="text-xs font-semibold text-[#D1B26F] transition-colors hover:text-[#DFC58A]"
                  >
                    Read Article →
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
