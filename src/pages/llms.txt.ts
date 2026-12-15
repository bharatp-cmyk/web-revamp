// llms.txt: a plain summary for AI assistants, built from the site's own content.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import site from '../data/site.json';
import home from '../data/home.json';
export const GET: APIRoute = async ({ site: s }) => {
  const u = (p: string) => new URL(import.meta.env.BASE_URL + p.replace(/^\//, ''), s).href;
  const sols = (await getCollection('solutions')).sort((a, b) => a.data.order - b.data.order);
  const cases = await getCollection('case-studies', ({ data }) => !data.draft);
  const txt = [`# ${site.name}`, '', `> ${home.hero.title} ${home.hero.subtitle} ${site.description}`, '',
    '## Ways to work with us', ...home.models.items.map((m) => `- ${m.name}: ${m.text}`), '',
    '## Solutions', ...sols.map((x) => `- [${x.data.title}](${u(`/solutions/${x.id}/`)}): ${x.data.whatWeConnect}. Proof: ${x.data.proof}`), '',
    '## Case studies', ...cases.map((c) => `- [${c.data.title}](${u(`/case-studies/${c.id}/`)})`), '',
    '## Offices', ...site.offices.map((o) => `- ${o.city}: ${o.address}`), ''].join('\n');
  return new Response(txt, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
