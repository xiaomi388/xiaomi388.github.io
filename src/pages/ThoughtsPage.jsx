import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { getThoughts } from '../lib/posts.js';
import { renderMarkdown } from '../lib/markdown.js';

// Thoughts — standalone reverse-chronological notes page,
// content sourced from src/content/<lang>/thoughts.md.
export default function ThoughtsPage({ lang }) {
  const thoughts = getThoughts(lang);
  const html = useMemo(() => (thoughts ? renderMarkdown(thoughts.body) : ''), [thoughts]);
  if (!thoughts) return null;

  return (
    <div className="container list page-content" lang={lang === 'zh' ? 'zh' : undefined}>
      <header className="page-header">
        <h1>
          <Link className="title-link" to={`/${lang}/thoughts`}>
            {thoughts.title}
          </Link>
        </h1>
      </header>
      <div className="post-content" dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}
