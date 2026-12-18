import { AccessibleModal } from './AccessibleModal';
import { Button } from './Button';

export function ArticleDetails({ article, onClose }) {
  return (
    <AccessibleModal
      isOpen={Boolean(article)}
      onClose={onClose}
      eyebrow={article ? `${article.category} • ${article.readTime}` : ''}
      title={article?.title || ''}
    >
      {article && (
        <div className="space-y-4">
          <p className="text-[15.5px] font-medium text-[#125652] leading-relaxed">
            {article.summary}
          </p>
          <div className="space-y-3.5 pt-2 border-t border-[#D8DED2]">
            {article.body.map((paragraph, index) => (
              <p key={index} className="type-body text-[#26332D]">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="rounded-[12px] bg-[#E4EDE3]/60 border border-[#D8DED2] p-4 text-[13px] text-[#606B63]">
            Educational demonstration article created for LEO Foundation&apos;s Social Impact Insights showcase.
          </div>
          <div className="flex justify-end pt-2">
            <Button onClick={onClose} variant="primary" showArrow={false}>
              Close Article
            </Button>
          </div>
        </div>
      )}
    </AccessibleModal>
  );
}
