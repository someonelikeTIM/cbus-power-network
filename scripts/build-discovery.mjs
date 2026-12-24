import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {starterProjects} from '../dist/starter-projects.js';
import {investigations} from '../dist/investigations.js';
import {siteHeader,navigationAssets} from './site-navigation.mjs';
import {buildInvestigationIndex} from './investigation-index.mjs';
import {refreshFigures} from './investigation-figures.mjs';

const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const jsonLd=data=>'<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org',...data}).replaceAll('<','\\u003c')+'</script>';
const meta=(name,value)=>`<meta property="${name}" content="${esc(value)}">`;
const guidePath=project=>'guides/'+project.id+'.html';
const anchor=(url,label)=>`<a href="${esc(url)}">${esc(label)}</a>`;

export async function buildDiscovery(config,data){
  const absolute=path=>new URL(path,config.siteURL).href;
  const publisher={'@type':'Organization',name:'CBUS Power',url:absolute('')};
  const projects=[...starterProjects(data.entities,data.relationships,data.sources).values()];
  const byId=new Map(data.sources.map(source=>[source.id,source]));
  const pages=['','records.html','docs/METHODOLOGY.html','docs/DATA-DICTIONARY.html'];
  const links=ids=>ids.map(id=>{
    const s=byId.get(id);
    if(!s||!/^https?:/.test(s.url))throw Error('Missing public citation '+id);
    return anchor(s.url,s.title);
  }).join(' ');
  const writePage=async(path,title,description,schema,body)=>{
    const prefix=path.includes('/')?'../':'./';
    await writeFile('dist/'+path,`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)} | CBUS Power</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${absolute(path)}">
  ${meta('og:type',schema['@type']==='Article'?'article':'website')}
  ${meta('og:site_name','CBUS Power')}
  ${meta('og:title',title)}
  ${meta('og:description',description)}
  ${meta('og:url',absolute(path))}
  <meta name="twitter:card" content="summary">
  ${jsonLd({name:title,description,url:absolute(path),inLanguage:'en-US',publisher,...schema})}
  <link rel="icon" href="${prefix}favicon.svg?v=spyglass" type="image/svg+xml">
  <link rel="stylesheet" href="${prefix}styles.css">
  <link rel="stylesheet" href="${prefix}investigations/report.css">
  ${navigationAssets(prefix)}
</head>
<body>
  <a class="skip-link" href="#story">Skip to the records</a>
  ${siteHeader(prefix,data.sources.length)}
  <main id="story" class="report">
    <p class="report-cites">${prefix==='../'?anchor('../records.html','All guides and data'):anchor('./?map=explore&intro=city&startOnly=1','Explore the network map')}</p>
${body}
  </main>
</body>
</html>
`);
  };

  // Use the existing public claims, narrower qualifications and citations.
  // Private drafts and inferred relationships are never used to create pages.
  await mkdir('dist/guides',{recursive:true});
  for(const project of projects){
    const path=guidePath(project);
    pages.push(path);
    const map='../?project='+encodeURIComponent(project.id);
    const sections=project.steps.map(step=>{
      const references=(step.references||[]).map(ref=>anchor(ref.url,ref.label)).join(' ');
      const reports=investigations.filter(report=>step.records.some(edge=>report.records.includes(edge.id)));
      const text=step.text.split('\n\n').map(line=>'<p>'+esc(line)+'</p>').join('\n        ');
      return `      <section aria-labelledby="${esc(step.id)}">
        <h2 id="${esc(step.id)}">${esc(step.title)}</h2>
        ${text}
        <p class="report-cites">${[links(step.citations),references].filter(Boolean).join(' ')}</p>${reports.map(report=>'\n        <p>'+anchor('../'+report.href.slice(2),report.title)+'</p>').join('')}
        ${anchor(map+'&step='+encodeURIComponent(step.id),'See this finding on the map →')}
      </section>`;
    }).join('\n');
    await writePage(path,project.title,project.teaser,{'@type':'Article',headline:project.title,mainEntityOfPage:absolute(path)},
      `    <article>
      <p class="report-date">Public records guide · Columbus and Ohio</p>
      <h1>${esc(project.title)}</h1>
      <p class="report-lede">${esc(project.finding)}</p>
      <p class="report-cites">${links(project.sources)}</p>
      <nav class="story-nav" aria-label="In this guide">${project.steps.map(s=>anchor('#'+s.id,s.title)).join(' ')}</nav>
${sections}
      <footer>${anchor(map,'Explore the interactive map')}${anchor('../records.html','More guides and data')}</footer>
    </article>`);
  }
  const base='downloads/'+data.release.releaseId+'/';
  const files=[['dataset.json','Full dataset','application/json'],['entities.csv','Entities','text/csv'],['relationships.csv','Connections','text/csv'],['sources.csv','Sources','text/csv']];
  const description='Explore Columbus and Ohio campaign money, contracts, lobbying and tax incentives. Read the evidence and download sourced public records in JSON and CSV.';
  await writePage('records.html','Columbus, Ohio public records and research guides',description,{
    '@type':'Dataset',creator:publisher,version:data.release.releaseId,identifier:absolute(base+'manifest.json'),
    license:'https://creativecommons.org/licenses/by/4.0/',
    distribution:files.map(([file,name,encodingFormat])=>({'@type':'DataDownload',name,encodingFormat,contentUrl:absolute(base+file)}))
  },`    <p class="report-date">CBUS Power · Research library</p>
    <h1>Columbus, Ohio public records and research guides</h1>
    <p class="report-lede">${description}</p>
    <section><h2>Investigations</h2>
      ${investigations.map(story=>'<p>'+anchor(story.href,story.title)+'</p><p>'+esc(story.summary)+'</p>').join('\n      ')}
    </section>
    <section><h2>Research guides</h2>
      ${projects.map(project=>'<p>'+anchor(guidePath(project),project.title)+'</p><p>'+esc(project.teaser)+'</p>').join('\n      ')}
    </section>
    <section><h2>Download the records</h2>
      <p>Edition ${esc(data.release.releaseId)} includes ${data.entities.length} entities, ${data.relationships.length} connections and ${data.sources.length} sources. Each connection has its own status and supporting evidence. A connection alone does not establish wrongdoing.</p>
      <p class="report-cites">${files.map(([file,name])=>anchor('./'+base+file,name+' ('+file.split('.').pop().toUpperCase()+')')).join(' ')} ${anchor('./'+base+'manifest.json','Checksums and file list')}</p>
      <p>Original curated data is available under ${anchor('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')}. Third-party documents retain their own terms.</p>
      <footer>${anchor('./docs/METHODOLOGY.html','How to read the records')}${anchor('./docs/DATA-DICTIONARY.html','Data dictionary')}${anchor('./','Search the network')}</footer>
    </section>`);

  const home=(await readFile('dist/index.html','utf8')).replace(/<header class="masthead(?: site-header)?">[\s\S]*?<\/header>/,()=>siteHeader('./',data.sources.length,'home'));
  const cards=projects.map(p=>`              <a href="./${guidePath(p)}" class="project-card"><strong>${esc(p.title)}</strong><span class="project-teaser">${esc(p.teaser)}</span></a>`).join('\n');
  const slots=/<div id="starter-projects" class="start-cards">[\s\S]*?<\/div>/;
  if(!slots.test(home))throw Error('Missing guided map cards');
  await writeFile('dist/index.html',home.replace(slots,()=>`<div id="starter-projects" class="start-cards">
${cards}
            </div>`));

  // Refresh structured article dates from the visible publication history.
  const storyIndex=[];
  for(const story of investigations){
    const path=story.href.slice(2);
    pages.push(path);
    let html=(await readFile('dist/'+path,'utf8')).replace(/  <!-- discovery -->[\s\S]*?<!-- end discovery -->\n/,'');
    html=refreshFigures(html,story.id);
    // Preserve the article's secondary link below the shared navigation.
    const legacy=html.match(/<header class="report-masthead">[\s\S]*?<\/header>/)?.[0];
    if(legacy){
      const action=legacy.match(/<a href="[^"]+">[^<]+<\/a>/)?.[0];
      if(action)html=html.replace(/<p class="report-date">.+?<\/p>/,date=>'<div class="story-meta">'+date+action+'</div>');
    }
    if(!html.includes('href="../site-navigation.css"'))html=html.replace('</head>',()=>('  '+navigationAssets('../')+'\n</head>'));
    html=html.replace(/<header class="(?:report-masthead|masthead site-header)">[\s\S]*?<\/header>/,
      ()=>siteHeader('../',data.sources.length,'investigations'));
    // One public intake link per investigation, including stories added later.
    const params=new URLSearchParams({template:'story-contribution.yml',title:'[Story] '+story.title,story:absolute(path)});
    const issue='https://github.com/'+config.repositoryOwner+'/'+config.repositoryName+'/issues/new?'+params;
    const contribution=`      <!-- story contribution -->
      <aside class="story-contribution" aria-label="Reader contributions">
        <a href="${esc(issue)}" target="_blank" rel="noopener noreferrer" aria-describedby="contribution-notice">Contribute to this story <span aria-hidden="true">↗</span></a>
        <p id="contribution-notice">Share a lead, a public record, a correction or a question. This opens a public GitHub form in a new tab. Sign in to submit. Leave out confidential material and private contact details.</p>
      </aside>
      <!-- end story contribution -->`;
    html=html.replace(/^[ \t]*<!-- story contribution -->[\s\S]*?<!-- end story contribution -->\n/m,'');
    if(!/^[ \t]*<footer\b/m.test(html))throw Error('Missing investigation footer in '+path);
    html=html.replace(/^[ \t]*<footer\b/m,footer=>contribution+'\n'+footer);
    const modified=html.match(/Updated\s+<time datetime="(\d{4}-\d{2}-\d{2})"/)?.[1];
    storyIndex.push({...story,modified});
    const image=html.match(/property="og:image" content="([^"]+)"/)?.[1];
    const tags=[meta('og:site_name','CBUS Power'),meta('og:url',absolute(path)),meta('og:description',story.summary),
      meta('article:published_time',story.publishedOn),'<meta name="twitter:card" content="'+(image?'summary_large_image':'summary')+'">'];
    if(!html.includes('property="og:type"'))tags.push(meta('og:type','article'),meta('og:title',story.title));
    if(modified)tags.push(meta('article:modified_time',modified));
    tags.push(jsonLd({'@type':'Article',headline:story.title,description:story.summary,url:absolute(path),mainEntityOfPage:absolute(path),
      publisher,inLanguage:'en-US',datePublished:story.publishedOn,dateModified:modified,image}));
    await writeFile('dist/'+path,html.replace('</head>',()=>`  <!-- discovery -->
  ${tags.join('\n  ')}
  <!-- end discovery -->
</head>`));
  }
  pages.push('investigations/');
  await buildInvestigationIndex({stories:storyIndex,sourceCount:data.sources.length,absolute,esc,jsonLd,publisher});
  for(const [file,summary] of [
    ['METHODOLOGY','How CBUS Power checks Columbus and Ohio public records, reports campaign money and distinguishes evidence, allegations and open questions.'],
    ['DATA-DICTIONARY','Definitions for CBUS Power public records, including Ohio campaign filing ledgers, entities, relationships, citations and downloadable data.']
  ]){
    const path='docs/'+file+'.html';
    const page=await readFile('dist/'+path,'utf8');
    await writeFile('dist/'+path,page.replace('</head>',`<link rel="canonical" href="${absolute(path)}"><meta name="description" content="${esc(summary)}"></head>`));
  }
  await writeFile('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(path=>'  <url><loc>'+esc(absolute(path))+'</loc></url>').join('\n')}
</urlset>
`);
  await writeFile('dist/robots.txt','User-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: *\nAllow: /\n\nSitemap: '+absolute('sitemap.xml')+'\n');
}
