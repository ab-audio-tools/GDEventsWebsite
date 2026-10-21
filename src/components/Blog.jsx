import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useRouter } from 'next/router';
import { getBlogArticles } from '../data/blogData';
import { DURATION, EASE } from '../lib/motion';

// Formatter deterministico — produce output identico su Node.js e browser
// evitando toLocaleDateString() che può differire per dati ICU (hydration mismatch)
const MONTHS_IT = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'];
function formatDateIT(dateStr) {
  const d = new Date(dateStr);
  return `${d.getUTCDate()} ${MONTHS_IT[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

const Blog = () => {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const posts = getBlogArticles().slice(0, 3);

  const handleCardClick = (slug) => {
    router.push(`/blog/${slug}`);
  };

  return (
    <section id="blog" className="section blog-section" ref={ref}>
      <div className="shell">
      <motion.div
        className="section__head"
        initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 30 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: prefersReducedMotion ? 0 : 30 }}
        transition={{ duration: prefersReducedMotion ? 0 : DURATION.normal, ease: EASE.out }}
      >
        <p className="section__eyebrow">
          <span className="eyebrow-num">03</span> Blog
        </p>
        <h2 className="section__title">
          Guide tecniche, <em>consigli pratici</em>.
        </h2>
        <p className="section__lead">Per chi organizza eventi — dal service tecnico alla regia.</p>
      </motion.div>

      <div className="blog-grid">
        {posts.map((post, index) => (
          <motion.article
            key={post.id}
            className="blog-card"
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 40 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: prefersReducedMotion ? 0 : 40 }}
            transition={{ duration: prefersReducedMotion ? 0 : DURATION.normal, delay: prefersReducedMotion ? 0 : index * 0.1, ease: EASE.out }}
            whileHover={prefersReducedMotion ? {} : { y: -6 }}
            onClick={() => handleCardClick(post.slug)}
            /* B5: keyboard accessibility */
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleCardClick(post.slug);
              }
            }}
            style={{
              cursor: 'pointer',
              backgroundImage: post.image ? `linear-gradient(rgba(6, 12, 31, 0.92), rgba(6, 12, 31, 0.92)), url(${post.image})` : 'none',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="blog-card-meta">
              <span>{post.tag}</span>
              <span>{formatDateIT(post.date)}</span>
            </div>
            <h3>{post.title}</h3>
            <p>{post.excerpt}</p>
            {/* C5: CTA aggiornata con freccia */}
            <button
              className="blog-card-cta"
              type="button"
              tabIndex={-1}
              aria-hidden="true"
            >
              Leggi →
            </button>
          </motion.article>
        ))}
      </div>
      </div>
    </section>
  );
};

export default Blog;
