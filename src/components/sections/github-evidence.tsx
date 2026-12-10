import { ExternalLink } from "@/components/shared/external-link";
import { SectionHeader } from "@/components/shared/section-header";
import { siteConfig } from "@/content/site";
import { fill, getDictionary } from "@/content/translations";
import { getGithubProfile } from "@/lib/github";
import type { Locale } from "@/types/content";

/**
 * Supporting evidence, deliberately low-key and off the home page. Real
 * numbers from the API or a plain sentence when it is unavailable: never a
 * zero placeholder, never a contribution heatmap.
 */
export async function GithubEvidence({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.about.github;
  const profile = await getGithubProfile();

  return (
    <section aria-labelledby="github-title">
      <SectionHeader id="github-title" title={t.title} description={t.description} />

      {profile ? (
        <dl className="mt-12 grid grid-cols-1 gap-x-6 border-t border-border md:mt-16 md:grid-cols-12">
          <div className="border-b border-border py-6 md:col-span-3">
            <dt className="text-label text-faint">{t.repos}</dt>
            <dd className="mt-2 text-h2 tabular-nums">{profile.publicRepos}</dd>
          </div>
          <div className="border-b border-border py-6 md:col-span-9">
            <dt className="text-label text-faint">{t.languages}</dt>
            <dd>
              <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
                {profile.languages.map((language) => (
                  <li key={language.name} className="flex items-baseline gap-2">
                    <span className="font-mono text-tech">{language.name}</span>
                    <span className="text-label text-faint tabular-nums">
                      {fill(t.repoCount, { count: language.count })}
                    </span>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      ) : (
        <p className="mt-12 max-w-[60ch] text-muted md:mt-16">{t.unavailable}</p>
      )}

      <ExternalLink
        href={siteConfig.links.github}
        newTabLabel={dict.common.newTab}
        className="mt-8 text-caption font-medium link"
      >
        {t.profile}
      </ExternalLink>
    </section>
  );
}
