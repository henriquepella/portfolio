import { SectionHeader } from "@/components/shared/section-header";
import { skillCategories } from "@/content/skills";
import { getDictionary } from "@/content/translations";
import type { Locale } from "@/types/content";

/**
 * Technologies by area, with the owner's own level next to each group.
 * Words, not bars: "basic" is information, "62%" is decoration.
 */
export function TechStack({
  locale,
  id = "skills",
  title,
  description,
}: {
  locale: Locale;
  id?: string;
  title?: string;
  description?: string;
}) {
  const dict = getDictionary(locale);

  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <SectionHeader
        id={`${id}-title`}
        title={title ?? dict.home.stack.title}
        description={description ?? dict.home.stack.description}
      />
      <dl className="mt-12 border-t border-border md:mt-16">
        {skillCategories.map((category) => (
          <div
            key={category.id}
            className="grid grid-cols-1 gap-x-6 gap-y-3 border-b border-border py-6 md:grid-cols-12"
          >
            <dt className="text-lead font-medium md:col-span-3">
              {dict.stack.categories[category.id]}
            </dt>
            <dd className="space-y-3 md:col-span-9">
              {category.groups.map((group) => (
                <div
                  key={group.items.join()}
                  className="grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-9"
                >
                  <p className="text-label text-faint sm:col-span-2 sm:pt-0.5">
                    {group.level ? dict.stack.levels[group.level] : null}
                  </p>
                  <ul className="flex flex-wrap gap-x-5 gap-y-1 font-mono text-tech sm:col-span-7">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
