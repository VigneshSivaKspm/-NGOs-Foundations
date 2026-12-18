import { useState } from 'react';
import { ARTICLES } from '../data/articles';
import { ArticleDetails } from '../components/ArticleDetails';
import { ArticlePreview } from '../components/ArticlePreview';
import { SectionHeading } from '../components/SectionHeading';

export function Insights() {
  const [activeArticle, setActiveArticle] = useState(null);

  return (
    <section
      id="insights"
      aria-labelledby="insights-heading"
      className="section-pad bg-[#F7F3E8] border-b border-[#D8DED2]"
    >
      <div className="container-editorial space-y-10">
        <div data-aos="fade-up">
          <SectionHeading
            headingId="insights-heading"
            eyebrow="Social Impact Insights"
            title="Ideas That Inspire Thoughtful Action."
            description="Short educational perspectives on community listening, safeguarding, inclusive design, honest impact reporting and nonprofit transparency."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {ARTICLES.map((article, idx) => (
            <ArticlePreview
              key={article.id}
              article={article}
              index={idx}
              onSelect={setActiveArticle}
            />
          ))}
        </div>
      </div>

      <ArticleDetails
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
      />
    </section>
  );
}
