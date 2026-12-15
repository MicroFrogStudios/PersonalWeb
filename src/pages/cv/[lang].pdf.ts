import type { APIRoute } from 'astro';
import PDFDocument from 'pdfkit';
import { experience, skills } from '../../data/experience';
import { site } from '../../data/site';
import { translate } from '../../i18n/translations';
import type { Locale } from '../../i18n/routing';

const labels = {
  en: { title: 'Software Developer', experience: 'Professional Experience', education: 'Education', skills: 'Skills', languages: 'Languages' },
  es: { title: 'Desarrollador de software', experience: 'Experiencia profesional', education: 'Formación', skills: 'Habilidades', languages: 'Idiomas' },
};

export function getStaticPaths() {
  return [{ params: { lang: 'en' } }, { params: { lang: 'es' } }];
}

export const GET: APIRoute = async ({ params }) => {
  const locale: Locale = params.lang === 'es' ? 'es' : 'en';
  const cv = experience[locale];
  const text = translate(locale);
  const heading = labels[locale];
  const document = new PDFDocument({
    size: 'A4',
    margins: { top: 48, bottom: 48, left: 54, right: 54 },
    info: { Title: `${text.helloAgain} - CV`, Author: text.helloAgain },
  });
  const chunks: Buffer[] = [];
  const output = new Promise<Buffer>((resolve, reject) => {
    document.on('data', (chunk: Buffer) => chunks.push(chunk));
    document.on('end', () => resolve(Buffer.concat(chunks)));
    document.on('error', reject);
  });

  const ensureSpace = (height: number) => {
    if (document.y + height > document.page.height - document.page.margins.bottom) document.addPage();
  };
  const section = (title: string) => {
    ensureSpace(70);
    document.moveDown(0.7).font('Helvetica-Bold').fontSize(12).text(title);
    document.moveDown(0.3);
  };

  document.font('Helvetica-Bold').fontSize(19).text(text.helloAgain);
  document.font('Helvetica').fontSize(11).text(heading.title);
  document.moveDown(0.3).fontSize(10).text([site.email, site.github].filter(Boolean).join(' | '));

  section(heading.experience);
  for (const job of cv.jobs) {
    ensureSpace(70);
    document.font('Helvetica-Bold').fontSize(10.5).text(`${job.title} | ${job.organization}`);
    document.font('Helvetica').fontSize(10).text(job.dates);
    for (const detail of job.details) {
      document.text(`- ${detail}`, { indent: 10, lineGap: 1 });
    }
    document.text(`${cv.technologiesLabel}: ${job.technologies.trim()}`);
    document.moveDown(0.55);
  }

  section(heading.education);
  for (const entry of cv.education) {
    ensureSpace(55);
    document.font('Helvetica-Bold').fontSize(10.5).text(entry.title);
    document.font('Helvetica').fontSize(10).text(`${entry.organization} | ${entry.dates}`);
    if (entry.description) document.text(entry.description);
    document.moveDown(0.5);
  }

  section(heading.skills);
  document.font('Helvetica').fontSize(10).text(skills);
  section(heading.languages);
  document.font('Helvetica').fontSize(10).text(cv.languages);
  document.end();

  return new Response(new Uint8Array(await output), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="manuel-fernandez-de-heredia-cv-${locale}.pdf"`,
    },
  });
};