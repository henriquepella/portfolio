import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/contact/contact-form";
import { CopyEmail } from "@/components/shared/copy-email";
import { ExternalLink } from "@/components/shared/external-link";
import { PageTransition } from "@/components/shared/page-transition";
import { SectionHeader } from "@/components/shared/section-header";
import { services } from "@/content/services";
import { siteConfig } from "@/content/site";
import { getDictionary, isLocale } from "@/content/translations";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMetadata({
    locale,
    path: "/contact",
    title: dict.nav.contact,
    description: dict.contact.metaDescription,
  });
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const t = dict.contact;
  const linkClass = "text-lead link";

  const channels = [
    {
      term: t.labels.email,
      node: (
        <span className="flex items-center gap-3">
          <a href={`mailto:${siteConfig.email}`} className={`${linkClass} min-w-0 break-all`}>
            {siteConfig.email}
          </a>
          <CopyEmail
            email={siteConfig.email}
            label={dict.common.copyEmail}
            copiedLabel={dict.common.emailCopied}
          />
        </span>
      ),
    },
    {
      term: t.labels.linkedin,
      node: (
        <ExternalLink href={siteConfig.links.linkedin} newTabLabel={dict.common.newTab} className={linkClass}>
          {siteConfig.fullName}
        </ExternalLink>
      ),
    },
    {
      term: t.labels.github,
      node: (
        <ExternalLink href={siteConfig.links.github} newTabLabel={dict.common.newTab} className={linkClass}>
          @{siteConfig.githubUsername}
        </ExternalLink>
      ),
    },
    {
      term: t.labels.whatsapp,
      node: (
        <ExternalLink href={siteConfig.links.whatsapp} newTabLabel={dict.common.newTab} className={linkClass}>
          {siteConfig.whatsappDisplay}
        </ExternalLink>
      ),
    },
    {
      term: t.labels.resume,
      node: (
        <a href={siteConfig.cv[locale]} download className={linkClass}>
          {dict.hero.resumeCta} <span className="text-caption text-faint">{dict.common.pdf}</span>
        </a>
      ),
    },
    { term: t.labels.location, node: <p className="text-lead">{siteConfig.location[locale]}</p> },
  ];

  return (
    <PageTransition className="container-page pt-12 pb-[var(--section-space)] md:pt-20">
      <h1 className="max-w-[13ch] text-h1">{t.title}</h1>
      <p className="mt-6 max-w-[52ch] text-lead text-muted">{t.description}</p>

      <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-14 md:mt-20 md:grid-cols-12">
        <section aria-labelledby="channels-title" className="md:col-span-5">
          <h2 id="channels-title" className="text-label text-faint">
            {t.channels}
          </h2>
          <dl className="mt-4 border-t border-border">
            {channels.map((channel) => (
              <div key={channel.term} className="border-b border-border py-5">
                <dt className="text-label text-faint">{channel.term}</dt>
                <dd className="mt-1">{channel.node}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section
          aria-labelledby="form-title"
          className="relative rounded-md border border-border bg-surface p-6 shadow-[var(--frame-shadow)] sm:p-8 md:col-span-7 md:col-start-6 lg:col-span-6 lg:col-start-7"
        >
          <h2 id="form-title" className="text-h3">
            {t.formTitle}
          </h2>
          <div className="mt-8">
            <ContactForm labels={t.form} fallbackEmail={siteConfig.email} />
          </div>
        </section>
      </div>

      <section aria-labelledby="services-title" className="mt-20 md:mt-28">
        <SectionHeader id="services-title" title={t.servicesTitle} />
        <ul className="mt-12 grid grid-cols-1 gap-x-6 md:mt-16 md:grid-cols-2">
          {services.map((service) => (
            <li key={service.id} className="border-t border-border py-6">
              <h3 className="text-lead font-medium">{service.title[locale]}</h3>
              <p className="mt-2 max-w-[52ch] text-muted">{service.description[locale]}</p>
            </li>
          ))}
        </ul>
      </section>
    </PageTransition>
  );
}
