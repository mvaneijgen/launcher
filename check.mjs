import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const root = 'https://launcher.mvaneijgen.nl/';
const live = process.argv.includes('--live');
async function asset(path, type) {
  const local = await readFile(new URL('public/' + (path || 'index.html'), import.meta.url));
  if (live) {
    const response = await fetch(root + path, { headers: { 'User-Agent': 'WhatsApp/2.24.20.89 A' }, redirect: 'manual' });
    const mime = response.headers.get('content-type')?.split(';')[0];
    console.log(response.status, mime, root + path);
    assert.equal(response.status, 200);
    assert.ok(type.split('|').includes(mime));
    const data = Buffer.from(await response.arrayBuffer());
    assert.ok(data.equals(local), 'Different content for ' + path);
  }
  return local;
}
const html = (await asset('', 'text/html')).toString();
const head = html.split('</head>')[0];
assert.ok(head.length < 4096);
assert.match(head, /<html lang="en">/);
assert.equal(head.match(/<title>.+<\/title>/g)?.length, 1);
assert.equal(head.match(/rel="canonical"/g)?.length, 1);
assert.ok(head.includes('rel="canonical" href="' + root + '"'));
assert.ok(head.includes('rel="icon"'));
const tags = new Map();
for (const [, name, value] of head.matchAll(/<meta (?:name|property)="([^"]+)" content="([^"]+)"/g)) {
  assert.ok(!tags.has(name), 'Duplicate ' + name);
  tags.set(name, value);
}
for (const key of ['description','viewport','theme-color','og:type','og:site_name','og:locale','og:url','og:image:type','og:image:width','og:image:height']) {
  assert.ok(tags.has(key), 'Missing ' + key);
}
for (const key of ['title','description','image','image:alt']) {
  assert.ok(tags.has('og:' + key));
  assert.equal(tags.get('og:' + key), tags.get('twitter:' + key));
}
assert.equal(tags.get('robots'), 'max-image-preview:large');
assert.equal(tags.get('og:url'), root);
assert.equal(tags.get('twitter:card'), 'summary_large_image');
assert.equal(tags.get('og:image'), root + 'share-v1.jpg');
assert.equal(tags.get('og:image:type'), 'image/jpeg');
assert.equal(tags.get('og:image:width'), '1200');
assert.equal(tags.get('og:image:height'), '630');
assert.ok(html.includes('Launcher demo v1.1'));
const sitemap = (await asset('sitemap.xml','application/xml|text/xml')).toString();
assert.deepEqual(sitemap.match(/<loc>.*?<\/loc>/g), ['<loc>' + root + '</loc>']);
const robots = (await asset('robots.txt','text/plain')).toString();
assert.ok(robots.includes('Sitemap: ' + root + 'sitemap.xml'));
assert.doesNotMatch(robots, /^Disallow:/im);
const image = await asset('share-v1.jpg','image/jpeg');
assert.equal(image.readUInt16BE(), 0xffd8);
assert.ok(image.length < 300000);
console.log('Launcher demo v1.1 passed, share image ' + image.length + ' bytes');
