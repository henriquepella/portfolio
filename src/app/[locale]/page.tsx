import type { Metadata } from "next";
import { AboutPreview } from "@/components/sections/about-preview";
import { ContactCta } from "@/components/sections/contact-cta";
import { Experience } from "@/components/sections/experience";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { Hero } from "@/components/sections/hero";
import { TechBento } from "@/components/sections/tech-bento";
import { PageTransition } from "@/components/shared/page-transition";
import { getDictionary, isLocale } from "@/content/translations";
import { pageMetadata } from "@/lib/metadata";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({
    locale,
    path: "",
    description: getDictionary(locale).meta.description,
  });
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <PageTransition>
      <Hero locale={locale} />
      <FeaturedProjects locale={locale} />
      <AboutPreview locale={locale} />
      <Experience locale={locale} />
      <TechBento locale={locale} />
      <ContactCta locale={locale} />
    </PageTransition>
  );
}
