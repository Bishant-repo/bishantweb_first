import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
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
            <p className="font-display text-xs font-semibold tracking-[0.24em] text-sky-400 uppercase">
              BLOG &amp; INSIGHTS
            </p>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-slate-50 sm:text-4xl">
              Field Notes Across Cloud, Infrastructure, Management &amp; Research.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-400">
              Concise technical tutorials, AWS learning notes, networking checklists, and reflections on building practical systems.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`cursor-pointer rounded-full px-3.5 py-2 text-xs font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-sky-400 text-slate-950 shadow-sm shadow-sky-400/20'
                    : 'border border-slate-700/80 bg-slate-900/80 text-slate-300 hover:border-sky-400/50'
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
              className="glass-panel group flex flex-col justify-between rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/45"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-sky-400/15 px-3 py-1 text-[11px] font-semibold text-sky-300">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="font-display mt-4 text-lg font-bold leading-snug text-slate-50 transition-colors group-hover:text-sky-300">
                  <Link to={`/blog/${post.slug}`} className="focus:outline-none">
                    {post.title}
                  </Link>
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {post.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-800/90 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-slate-800/90 px-2.5 py-0.5 text-[11px] font-medium text-slate-300"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                    <Calendar className="h-3.5 w-3.5" />
                    {post.publishedDate}
                  </span>
                  <Link
                    to={`/blog/${post.slug}`}
                    id={`read-article-${post.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-sky-300 transition-colors hover:text-sky-200"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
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
