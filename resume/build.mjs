// Builds the résumé PDFs in public/cv from content.mjs.
//
//   node resume/build.mjs                  PDFs only
//   node resume/build.mjs --docx <dir>     also editable .docx files in <dir>
//                                          (needs `npm i --no-save docx`)
//
// The portfolio link uses NEXT_PUBLIC_SITE_URL when set, so after moving to
// an own domain: NEXT_PUBLIC_SITE_URL=https://example.com node resume/build.mjs
//
// ATS notes: one column, real text, no letter-spacing (it splits words when
// the text is extracted) and no ligatures.
import { chromium } from "@playwright/test";
import { writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { person, resumes } from "./content.mjs";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const site = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://portifolio-henrique-aguiar-de-souza-pellas-projects.vercel.app"
).replace(/\/$/, "");
const bare = (url) => url.replace(/^https?:\/\/(www\.)?/, "");

const esc = (s) =>
  s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

function html(locale) {
  const r = resumes[locale];
  const h = r.headings;
  const link = (href, text) => `<a href="${esc(href)}">${esc(text)}</a>`;
  const projectUrl = (slug) => `${site}/${locale}/projects/${slug}`;
  const contact = [
    esc(r.location),
    link(person.phone.href, person.phone.display),
    link(`mailto:${person.email}`, person.email),
    link(person.linkedin, bare(person.linkedin)),
    link(person.github, bare(person.github)),
    `${esc(r.portfolioLabel)}: ${link(site, bare(site))}`,
  ].join(" · ");

  return `<!DOCTYPE html>
<html lang="${locale === "pt" ? "pt-BR" : "en"}">
<head>
<meta charset="utf-8">
<title>${esc(r.docTitle)}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&display=block">
<style>
  @page { size: A4; margin: 10mm 14mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font: 9.5pt/1.3 Geist, Arial, sans-serif; color: #1f2430; font-variant-ligatures: none; }
  a { color: inherit; text-decoration: none; }
  h1 { margin: 0; font-size: 19pt; line-height: 1.15; font-weight: 600; color: #11131a; }
  .title { margin: 2pt 0 3pt; font-size: 11pt; font-weight: 500; color: #4f46e5; }
  .contact { color: #4b5160; font-size: 9.2pt; }
  .contact a { color: #3730a3; }
  h2 { margin: 7pt 0 2.5pt; padding-bottom: 1pt; border-bottom: 0.6pt solid #d6d8e1; font-size: 10.5pt; font-weight: 600; color: #4f46e5; }
  p { margin: 0; }
  .row { display: flex; justify-content: space-between; gap: 10pt; }
  .row strong { font-weight: 600; color: #11131a; }
  .row strong a { color: #11131a; }
  .when { flex: none; color: #4b5160; }
  .item { margin-top: 3pt; break-inside: avoid; }
  .stack { color: #4b5160; }
  ul { margin: 1pt 0 0; padding-left: 11pt; }
  li { margin: 0.5pt 0; }
  .skills { margin: 2pt 0 0; display: grid; grid-template-columns: max-content 1fr; gap: 1pt 8pt; }
  .skills dt { font-weight: 600; color: #11131a; }
  .skills dd { margin: 0; }
</style>
</head>
<body>
<header>
  <h1>${esc(person.name)}</h1>
  <p class="title">${esc(r.title)}</p>
  <p class="contact">${contact}</p>
</header>

<h2>${esc(h.summary)}</h2>
<p>${esc(r.summary)}</p>

<h2>${esc(h.experience)}</h2>
${r.experience
  .map(
    (e) => `<div class="item">
  <div class="row"><strong>${esc(e.role)} · ${e.slug ? link(projectUrl(e.slug), e.org) : esc(e.org)}</strong><span class="when">${e.place ? `${esc(e.place)} · ` : ""}${esc(e.period)}</span></div>
  <ul>${e.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
  <p class="stack">${esc(r.stackLabel)}: ${esc(e.stack)}</p>
</div>`,
  )
  .join("\n")}

<h2>${esc(h.projects)}</h2>
${r.projects
  .map(
    (p) => `<div class="item">
  <div class="row"><strong>${link(projectUrl(p.slug), p.name)}</strong><span class="when">${esc(p.year)}${p.inProgress ? `, ${esc(r.inProgress)}` : ""}</span></div>
  <p>${esc(p.text)}</p>
  <p class="stack">${esc(r.stackLabel)}: ${esc(p.stack)}</p>
</div>`,
  )
  .join("\n")}

<h2>${esc(h.skills)}</h2>
<dl class="skills">${r.skills.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>

<h2>${esc(h.education)}</h2>
${r.education
  .map(
    (e) => `<div class="item"><div class="row"><span><strong>${esc(e.degree)}</strong> · ${esc(e.school)}</span><span class="when">${esc(e.period)}</span></div></div>`,
  )
  .join("\n")}

<h2>${esc(h.more)}</h2>
<dl class="skills"><dt>${esc(h.languages)}</dt><dd>${esc(r.languages)}</dd><dt>${esc(h.availability)}</dt><dd>${esc(r.availability)}</dd></dl>
</body>
</html>`;
}

async function docx(locale, dir) {
  const { Document, Packer, Paragraph, TextRun, ExternalHyperlink, HeadingLevel } = await import("docx");
  const r = resumes[locale];
  const h = r.headings;
  const font = "Calibri";
  const text = (t, o = {}) => new TextRun({ text: t, font, size: 19, ...o });
  const para = (children, o = {}) => new Paragraph({ children, spacing: { after: 40 }, ...o });
  const heading = (t) =>
    new Paragraph({
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 160, after: 60 },
      children: [new TextRun({ text: t, font, size: 22, bold: true, color: "4F46E5" })],
    });
  const href = (url, t) =>
    new ExternalHyperlink({ link: url, children: [text(t, { color: "3730A3" })] });
  const sep = () => text(" · ");

  const children = [
    new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun({ text: person.name, font, size: 36, bold: true })] }),
    para([text(r.title, { size: 22, color: "4F46E5" })]),
    para([
      text(r.location), sep(),
      href(person.phone.href, person.phone.display), sep(),
      href(`mailto:${person.email}`, person.email), sep(),
      href(person.linkedin, bare(person.linkedin)), sep(),
      href(person.github, bare(person.github)), sep(),
      text(`${r.portfolioLabel}: `), href(site, bare(site)),
    ]),
    heading(h.summary),
    para([text(r.summary)]),
    heading(h.experience),
    ...r.experience.flatMap((e) => [
      para([text(`${e.role} · ${e.org}`, { bold: true }), text(`  ${e.place ? `${e.place} · ` : ""}${e.period}`)]),
      ...e.bullets.map((b) => para([text(b)], { bullet: { level: 0 } })),
      para([text(`${r.stackLabel}: ${e.stack}`, { color: "4B5160" })]),
    ]),
    heading(h.projects),
    ...r.projects.flatMap((p) => [
      para([
        new ExternalHyperlink({ link: `${site}/${locale}/projects/${p.slug}`, children: [text(p.name, { bold: true })] }),
        text(`  ${p.year}${p.inProgress ? `, ${r.inProgress}` : ""}`),
      ], { spacing: { before: 80, after: 20 } }),
      para([text(p.text)]),
      para([text(`${r.stackLabel}: ${p.stack}`, { color: "4B5160" })]),
    ]),
    heading(h.skills),
    ...r.skills.map(([k, v]) => para([text(`${k}: `, { bold: true }), text(v)])),
    heading(h.education),
    ...r.education.map((e) => para([text(e.degree, { bold: true }), text(` · ${e.school} · ${e.period}`)])),
    heading(h.languages),
    para([text(r.languages)]),
    heading(h.availability),
    para([text(r.availability)]),
  ];

  const doc = new Document({
    creator: person.name,
    title: r.docTitle,
    sections: [{ properties: { page: { margin: { top: 680, bottom: 680, left: 794, right: 794 } } }, children }],
  });
  const out = path.join(dir, `${r.file}.docx`);
  await writeFile(out, await Packer.toBuffer(doc));
  return out;
}

const docxDir = process.argv.includes("--docx") ? process.argv[process.argv.indexOf("--docx") + 1] : null;
const browser = await chromium.launch();
try {
  for (const locale of Object.keys(resumes)) {
    const page = await browser.newPage();
    await page.setContent(html(locale), { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const out = path.join(root, "public", "cv", `${resumes[locale].file}.pdf`);
    await page.pdf({ path: out, format: "A4", printBackground: true, preferCSSPageSize: true, tagged: true });
    console.log("wrote", path.relative(root, out));
    if (docxDir) {
      await mkdir(docxDir, { recursive: true });
      console.log("wrote", await docx(locale, docxDir));
    }
    await page.close();
  }
} finally {
  await browser.close();
}
