import {writeFile} from 'node:fs/promises';
import {siteHeader,navigationAssets} from './site-navigation.mjs';
import {freightCounts,unitGrid} from './investigation-figures.mjs';

const topics={
  'lordstown':'Lordstown · Equipment and permits',
  'lordstown-contracts':'Lordstown · Public contracts',
  'flock-emergency':'Columbus · Public safety',
  'columbus-after-flock':'Columbus · Police technology',
  'hartman-farm':'Columbus · Land and taxes'
};
const dateFormat=new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'});
export async function buildInvestigationIndex({stories,sourceCount,absolute,esc,jsonLd,publisher}){
  const url=absolute('investigations/');
  const description='Read CBUS Power investigations into public decisions in Columbus and Ohio. Follow the records behind data centers, public contracts, policing and tax breaks.';
  // Keep the primary story before its companion if both changed on the same day.
  const sorted=[...stories].sort((a,b)=>(b.modified||b.publishedOn).localeCompare(a.modified||a.publishedOn)
    || a.id.localeCompare(b.id));
  const [lead,...others]=sorted;
  const summary=story=>{
    const date=story.modified||story.publishedOn;
    return `<div class="index-copy">
          <div class="index-byline"><span>${esc(topics[story.id]||'Ohio')}</span><time datetime="${date}">${story.modified?'Updated ':''}${dateFormat.format(new Date(date+'T12:00:00Z'))}</time></div>
          <h2>${esc(story.title)}</h2><p>${esc(story.summary)}</p>
          <span class="index-read" aria-hidden="true">Read investigation <span>→</span></span>
        </div>`;
  };
  const card=(s,first=false)=>`<a href="${esc(s.href.replace('./investigations/','./'))}" class="index-story${first?' lead-story':''}">
        ${summary(s)}${first&&s.id==='lordstown'?`
        <figure class="index-chart">
          <figcaption><b>${freightCounts.total}</b> containers traced to two ports</figcaption>
          ${unitGrid()}
          <span>Each box represents one container.</span>
        </figure>`:''}
      </a>`;
  const schema={'@context':'https://schema.org','@type':'CollectionPage',url,name:'CBUS Power investigations',publisher,description,inLanguage:'en-US',
    mainEntity:{'@type':'ItemList',numberOfItems:sorted.length,itemListElement:sorted.map((s,i)=>({'@type':'ListItem',position:i+1,name:s.title,url:absolute(s.href.slice(2))}))}};
  await writeFile('dist/investigations/index.html',`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Investigations | CBUS Power</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Investigations | CBUS Power">
  <meta property="og:url" content="${url}">
  <meta property="og:description" content="${esc(description)}">
  ${jsonLd(schema)}
  <link rel="icon" href="../favicon.svg?v=spyglass" type="image/svg+xml">
  <link rel="stylesheet" href="../styles.css">
  <link rel="stylesheet" href="./figures.css">
  <link rel="stylesheet" href="./index.css">
  ${navigationAssets('../')}
</head>
<body class="investigation-index">
  <a class="skip-link" href="#stories">Skip to the stories</a>
  ${siteHeader('../',sourceCount,'investigations')}
  <main id="stories">
    <header class="index-head">
      <h1>Investigations</h1>
      <p>What Ohio officials decided, who was involved and what the public records show.</p>
    </header>
    ${card(lead,true)}
    <div class="index-grid">
      ${others.map(s=>card(s)).join('\n      ')}
    </div>
    <footer>Explore the evidence behind the stories. <a href="../records.html">Browse the data library</a> <a href="../docs/METHODOLOGY.html">How we check the records</a></footer>
  </main>
</body>
</html>\n`);
}
