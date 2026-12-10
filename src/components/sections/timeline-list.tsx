import { Lightbox } from "@/components/shared/lightbox";
import { getDictionary } from "@/content/translations";
import type { Locale, TimelineItem } from "@/types/content";

/**
 * Editorial timeline: one row per entry, period on the left, what and where
 * in the middle, the kind of entry on the right. The kind column keeps
 * freelance work and education clearly apart.
 */
export function TimelineList({
  items,
  locale,
}: {
  items: TimelineItem[];
  locale: Locale;
}) {
  const dict = getDictionary(locale);

  return (
    <ol className="border-t border-border">
      {items.map((item) => (
        <li
          key={item.id}
          className="grid grid-cols-1 gap-x-6 gap-y-2 border-b border-border py-6 md:grid-cols-12"
        >
          <p className="text-caption text-muted tabular-nums md:col-span-3">
            {item.period[locale]}
          </p>
          <div className="md:col-span-6">
            <h3 className="text-lead font-medium">{item.title[locale]}</h3>
            <p className="mt-1 text-caption text-muted">{item.place[locale]}</p>
            {item.image ? (
              <Lightbox
                src={item.image.src}
                alt={item.image.alt[locale]}
                closeLabel={dict.lightbox.close}
                triggerClassName="mt-3 text-caption font-medium link"
              >
                {dict.timeline.viewDiploma}
              </Lightbox>
            ) : null}
          </div>
          <p className="text-caption md:col-span-3 md:text-right">
            {dict.timeline.kinds[item.kind]}
            {item.ongoing ? (
              <span className="block text-success">{dict.timeline.ongoing}</span>
            ) : null}
          </p>
        </li>
      ))}
    </ol>
  );
}
