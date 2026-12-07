import { COPY_SOURCES, type PageCopy } from '@/app/data/pageCopy'

/**
 * Renders a town page's hand-written body (app/data/copy/<slug>.json).
 * Reuses the .housing-* styles of the blocks it replaces, so the page keeps its
 * look. The sources line is marked data-chrome: it is the same on every page
 * and scripts/similaridade.py leaves it out of the body-text comparison.
 */
export default function PageCopyBlock({ copy, eyebrow }: { copy: PageCopy; eyebrow: string }) {
  return (
    <section className="housing page-copy" aria-label={eyebrow}>
      <div className="housing-inner">
        <p className="housing-eyebrow" data-chrome>{eyebrow}</p>
        {copy.sections.map((s, i) => (
          <div key={i} className="page-copy-section">
            <h2 className="housing-h">{s.h}</h2>
            {s.p.map((para, j) => (
              <p key={j} className="housing-p">{para}</p>
            ))}
          </div>
        ))}
        <p className="housing-src" data-chrome>Sources: {COPY_SOURCES.join('; ')}.</p>
      </div>
    </section>
  )
}
