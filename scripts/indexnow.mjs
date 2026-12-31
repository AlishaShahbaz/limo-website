/*
 * Tells IndexNow (Bing, Yandex and the other participating engines) that our
 * URLs changed. One POST carries the whole list.
 *
 *   node scripts/indexnow.mjs                   # every URL in the sitemap
 *   node scripts/indexnow.mjs /cities /routes   # just these
 *
 * The key file must stay reachable at https://www.bellcourtlimo.com/<key>.txt
 * or the API answers 403.
 */
const KEY = '349c984240eb3a6daf92a447a12f50b8';
const HOST = 'www.bellcourtlimo.com';
const ORIGIN = `https://${HOST}`;

async function sitemapUrls() {
  const xml = await (await fetch(`${ORIGIN}/sitemap.xml`)).text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

const args = process.argv.slice(2);
const urlList = args.length
  ? args.map((p) => (p.startsWith('http') ? p : ORIGIN + (p.startsWith('/') ? p : `/${p}`)))
  : await sitemapUrls();

if (!urlList.length) {
  console.error('No URLs to submit.');
  process.exit(1);
}

const res = await fetch('https://api.indexnow.org/IndexNow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: `${ORIGIN}/${KEY}.txt`,
    urlList,
  }),
});

const body = await res.text();
console.log(`${res.status} ${res.statusText} - ${urlList.length} URLs submitted`);
if (body.trim()) console.log(body.trim());
// 200 or 202 is success; 403 means the key file is not reachable.
process.exit(res.ok ? 0 : 1);
