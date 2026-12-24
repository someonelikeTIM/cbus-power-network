import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import {investigations} from '../dist/investigations.js';
import {starterProjects} from '../dist/starter-projects.js';
import {nodes,edges,sources} from '../dist/data.js';
const read=path=>readFile('dist/'+path,'utf8');
const {siteURL}=JSON.parse(await readFile('public-release.config.json','utf8'));
const robots=await read('robots.txt');
assert.ok(robots.includes('Sitemap: '+siteURL+'sitemap.xml'));
assert.match(robots,/User-agent: OAI-SearchBot\nAllow: \//);
assert.doesNotMatch(robots,/^Disallow:/m);
const urls=[...(await read('sitemap.xml')).matchAll(/<loc>([^<]+)<\/loc>/g)].map(match=>match[1]);
const guides=starterProjects(nodes,edges,sources);
const expected=['','records.html','docs/METHODOLOGY.html','docs/DATA-DICTIONARY.html',
  ...[...guides.keys()].map(id=>'guides/'+id+'.html'),...investigations.map(story=>story.href.slice(2)),'investigations/'];
assert.deepEqual(urls,expected.map(path=>siteURL+path));
const titles=new Set(),linked=new Set();
const home=await read('index.html');
for(const url of urls){
  const page=await read(url.slice(siteURL.length)+(url.endsWith('/')?'index.html':''));
  assert.deepEqual([...page.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map(match=>match[1]),[url],url);
  const title=page.match(/<title>([^<]+)<\/title>/)?.[1];
  assert.ok(title&&!titles.has(title));titles.add(title);
  assert.match(page,/<meta name="description" content="[^"]+"/);
  assert.doesNotMatch(page,/noindex/i);
  const schemas=[...page.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)].map(match=>JSON.parse(match[1]));
  if(!url.includes('/docs/')){
    assert.equal(schemas.length,1);assert.equal(schemas[0].url,url);
    assert.equal(schemas[0]['@type'],url===siteURL?'WebSite':url.endsWith('records.html')?'Dataset':url.endsWith('investigations/')?'CollectionPage':'Article');
  }
  for(const [,href] of page.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)){
    const target=new URL(href.replaceAll('&amp;','&'),url);
    if(target.origin!==new URL(siteURL).origin)continue;
    linked.add(target.href);
    await access('dist'+target.pathname+(target.pathname.endsWith('/')?'index.html':''));
    if(href.startsWith('#')&&url.includes('/guides/'))assert.ok(page.includes('id="'+href.slice(1)+'"'));
  }
}
for(const url of urls.slice(1))assert.ok(linked.has(url),'No plain link to '+url);
for(const p of guides.values()){
  const file='guides/'+p.id+'.html',page=await read(file);
  assert.ok(home.includes('href="./'+file+'"'));
  for(const step of p.steps){
    assert.ok(page.includes('id="'+step.id+'"'));
    assert.ok(page.includes('?project='+p.id+'&amp;step='+step.id));
    for(const id of step.citations)assert.ok(page.includes(sources.find(source=>source.id===id).url.replaceAll('&','&amp;')));
  }
}
console.log('PASS search discovery: '+urls.length+' canonical URLs, structured metadata, crawl rules, linked guides and source citations.');
