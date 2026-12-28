import { longDay } from '@/lib/pageDates';

/** "Updated 24 December 2026": the day this page's words last changed. */
export default function UpdatedLine({ date, className = 'page-updated' }: { date?: string; className?: string }) {
  if (!date) return null;
  return (
    <p className={className}>
      Updated <time dateTime={date}>{longDay(date)}</time>
    </p>
  );
}
