// Reads an approved submission issue (GitHub issue form or the website's contribute form) and writes a content file.
import fs from 'node:fs';
const body = process.env.ISSUE_BODY || '', labels = JSON.parse(process.env.ISSUE_LABELS || '[]');
const kind = ['corner', 'insight', 'case-study', 'testimonial'].find((k) => labels.includes(k));
if (!kind) { console.error('No type label (corner, insight, case-study, testimonial) on the issue.'); process.exit(1); }
// Issue form bodies look like: ### Label \n\n value \n\n ### Next label ...
const f = {};
for (const part of body.split(/^###\s+/m).slice(1)) {
  const [label, ...rest] = part.split('\n'); const v = rest.join('\n').trim();
  f[label.trim().toLowerCase()] = v === '_No response_' ? '' : v;
}
const get = (...keys) => keys.map((k) => f[k]).find((v) => v) || '';
const title = get('title') || process.env.ISSUE_TITLE.replace(/^\[[^\]]+\]\s*/, '');
const text = get('your text', 'text', 'quote');
const media = get('image or video link', 'media');
const today = new Date().toISOString().slice(0, 10);
const slug = (today + '-' + title).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80);
const y = (o) => Object.entries(o).map(([k, v]) => `${k}: ${typeof v === 'string' ? JSON.stringify(v) : v}`).join('\n');
const isImg = /\.(png|jpe?g|webp|gif)(\?|$)/i.test(media);
const extra = media && !isImg ? `\n\n[See the link](${media})` : '';
let dir, fm;
if (kind === 'corner') { dir = 'corner'; fm = { title, kind: get('type of post') || 'Other', author: get('your name'), team: get('team or organisation'), date: today, image: isImg ? media : '' }; }
if (kind === 'insight') { dir = 'insights'; fm = { title, category: get('category') || 'AI', author: get('your name'), date: today, summary: text.replace(/\s+/g, ' ').slice(0, 160), readMinutes: Math.max(2, Math.round(text.split(/\s+/).length / 220)) }; }
if (kind === 'case-study') { const sector = get('sector') || 'other'; dir = 'case-studies'; fm = { title, sector, industry: get('industry') || sector, function: get('function'), service: get('service'), metric: get('headline result'), metricLabel: '', summary: text.replace(/\s+/g, ' ').slice(0, 160), featured: false, date: today }; }
if (kind === 'testimonial') { dir = 'testimonials'; fm = { name: get('your name'), role: get('role and organisation'), organisation: get('organisation') || get('role and organisation'), video: media.includes('youtube') ? media.replace('watch?v=', 'embed/') : '', quote: text.replace(/\s+/g, ' ').slice(0, 400), date: today, draft: false }; }
const file = `src/content/${dir}/${slug}.md`;
fs.writeFileSync(file, `---\n${y(fm)}\n---\n\n${kind === 'testimonial' ? '' : text}${extra}\n`);
fs.appendFileSync(process.env.GITHUB_OUTPUT || '/dev/null', `file=${file}\n`);
console.log('Wrote', file);
