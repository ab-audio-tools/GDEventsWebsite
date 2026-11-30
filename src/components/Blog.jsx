import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotionSafe } from '../lib/useReducedMotionSafe';
import { useInView } from 'react-intersection-observer';
import { useRouter } from 'next/router';
import { getBlogArticles } from '../data/blogData';
import { DURATION, EASE } from '../lib/motion';

const MONTHS_IT = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'];
function formatDateIT(dateStr) {
  const d = new Date(dateStr);
  return `${d.getUTCDate()} ${MONTHS_IT[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

const CARDS_PER_PAGE = 3;

const Blog = () => {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotionSafe();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);

  const allPosts = getBlogArticles().sort((a, b) => new Date(b.date) - new Date(a.date));
  const totalPages = Math.ceil(allPosts.length / CARDS_PER_PAGE);
  const posts = allPosts.slice(page * CARDS_PER_PAGE, page * CARDS_PER_PAGE + CARDS_PER_PAGE);

  const goTo = (nextPage) => {
    setDirection(nextPage > page ? 1 : -1);
    setPage(nextPage);
  };

  const handleCardClick = (slug) => router.push(`/blog/${slug}`);

  const slideVariants = {
    enter: (dir) => ({ opacity: 0, x: prefersReducedMotion ? 0 : dir * 60 }),
    center: { opacity: 1, x: 0 },
    exit: (dir) => ({ opacity: 0, x: prefersReducedMotion ? 0 : dir * -60 }),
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

        <div className="blog-carousel">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={page}
              className="blog-grid"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              {posts.map((post, index) => (
                <motion.article
                  key={post.id}
                  className="blog-card"
                  initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0 : DURATION.normal, delay: prefersReducedMotion ? 0 : index * 0.08, ease: EASE.out }}
                  whileHover={prefersReducedMotion ? {} : { y: -6 }}
                  onClick={() => handleCardClick(post.slug)}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleCardClick(post.slug); }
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
                  <button className="blog-card-cta" type="button" tabIndex={-1} aria-hidden="true">
                    Leggi →
                  </button>
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {totalPages > 1 && (
          <div className="blog-nav">
            <button
              className="blog-nav__arrow"
              onClick={() => goTo(page - 1)}
              disabled={page === 0}
              aria-label="Articoli precedenti"
            >
              ←
            </button>

            <div className="blog-nav__dots" role="tablist">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  className={`blog-nav__dot${i === page ? ' blog-nav__dot--active' : ''}`}
                  onClick={() => goTo(i)}
                  role="tab"
                  aria-selected={i === page}
                  aria-label={`Pagina ${i + 1}`}
                />
              ))}
            </div>

            <button
              className="blog-nav__arrow"
              onClick={() => goTo(page + 1)}
              disabled={page === totalPages - 1}
              aria-label="Articoli successivi"
            >
              →
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Blog;
