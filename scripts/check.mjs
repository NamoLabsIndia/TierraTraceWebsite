// node scripts/check.mjs — cheap guards against the bugs that shipped before: dead links and drifting lists.
// Static only (no browser). Every internal link must hit a route in App.tsx, a "?s=section" must exist on
// the page that route renders (not just somewhere in the app), and the contact-form industries must include
// every industry the site promotes.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const abs = (f) => path.join(root, f);
const read = (f) => fs.readFileSync(f.startsWith(root) ? f : abs(f), 'utf8');
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const sources = walk(abs('src')).filter((f) => /\.tsx?$/.test(f) && !f.endsWith('types.ts')).map((f) => [path.relative(root, f), read(f)]);
const all = sources.map(([, t]) => t).join('\n');

const errors = [];
const fail = (where, msg) => errors.push(`${where}: ${msg}`);

/** Every source file a module pulls in through relative imports (so: everything a page can render). */
function closure(entry, seen = new Set()) {
  if (seen.has(entry) || !fs.existsSync(entry)) return seen;
  seen.add(entry);
  for (const m of read(entry).matchAll(/(?:from|import)\s*['"](\.[^'"]+)['"]/g)) {
    const base = path.resolve(path.dirname(entry), m[1]);
    const hit = ['.tsx', '.ts', '/index.tsx', '/index.ts'].map((e) => base + e).find((f) => fs.existsSync(f));
    if (hit) closure(hit, seen);
  }
  return seen;
}
const idsIn = (files) => [...files].map((f) => read(f)).join('\n');
const hasId = (text, id) => new RegExp(`id(?:=|: ?)\\{?['"]${id}['"]`).test(text);

// Routes from App.tsx → the page component's source closure (plus the header and footer, on every page).
const app = read('src/App.tsx');
const files = Object.fromEntries(
  [...app.matchAll(/const (\w+) = lazy\(\(\) => import\('([^']+)'\)\)|import (\w+) from '(\.[^']+)'/g)].map((m) => [m[1] ?? m[3], m[2] ?? m[4]]),
);
const shell = idsIn(new Set([...closure(abs('src/components/layout/Nav.tsx')), ...closure(abs('src/components/layout/Footer.tsx'))]));
const routes = [...app.matchAll(/<Route path="([^"]+)" element=\{<(\w+)/g)]
  .filter(([, p]) => p !== '*')
  .map(([, p, comp]) => ({
    re: new RegExp(`^${p.replace(/:[^/]+/g, '[^/]+')}$`),
    ids: files[comp] ? shell + idsIn(closure(path.resolve(abs('src'), files[comp] + '.tsx'))) : null, // null = redirect
  }));

// "/route?s=section" in JSX props, data files and markdown links ("](/docs/x)").
const LINK = /(?:\bto[=:]\s*\{?|\btarget=|\bhref=|\]\()\s*["'(`]?(\/[^"'`)\s}]*)/g;
for (const [file, text] of sources) {
  for (const m of text.matchAll(LINK)) {
    const [route, query] = m[1].split('#')[0].split('?');
    if (m[1].includes('${') || route.startsWith('//')) continue; // template links are built at runtime
    const target = routes.find((r) => r.re.test(route));
    if (!target) {
      fail(file, `link to "${m[1]}" matches no route`);
      continue;
    }
    const section = new URLSearchParams(query).get('s');
    if (section && target.ids && !hasId(target.ids, section)) fail(file, `link to "${m[1]}": that page has no element with id "${section}"`);
  }
}

// Bare section targets ("solutions") used by SmartLink in the data files: must exist somewhere.
for (const [file, text] of sources.filter(([f]) => f.includes('data')))
  for (const m of text.matchAll(/\b(?:to|href): '([a-z][a-z0-9-]*)'/g))
    if (!hasId(all, m[1])) fail(file, `section link "${m[1]}" has no element with that id`);

// Industries: every one the site promotes must be selectable in the contact form.
const approach = read('src/data/siteContent.ts').match(/APPROACH = \{[\s\S]*?\n\};/)?.[0] ?? '';
const promoted = [...approach.matchAll(/\n\s{6}title: '([^']+)'/g)].map((m) => m[1]);
const offered = [...(read('api/_lib/validate.ts').match(/INDUSTRIES = \[([\s\S]*?)\]/)?.[1] ?? '').matchAll(/'([^']+)'/g)].map((m) => m[1]);
if (promoted.length === 0) fail('src/data/siteContent.ts', 'could not read APPROACH industries (update scripts/check.mjs)');
for (const t of promoted) if (!offered.includes(t)) fail('api/_lib/validate.ts', `INDUSTRIES is missing "${t}"`);

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`check ok — ${routes.length} routes, ${promoted.length} industries`);
