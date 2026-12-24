// The explorer keeps its in-place view buttons. The same destinations are
// ordinary links on independently readable pages, including the archive.
const destinations = [
  ['home','Home',''],
  ['investigations','Investigations','investigations/'],
  ['network','Network map','?map=full&amp;distance=all&amp;starts='],
  ['relations','Links','?view=relations'],
  ['directory','Entities','?view=directory'],
  ['sources','Sources','?view=sources']
];

export function siteHeader(prefix, sourceCount, section = '') {
  const explorer=section==='home';
  const links=destinations.map(([key,label,path])=>{
    const active=key===section?' class="active" aria-current="page"':'';
    const count=key==='sources'?' <span '+(explorer?'id="source-total" ':'')+'class="nav-count">'+sourceCount+'</span>':'';
    if(explorer&&key!=='investigations'){
      const action=key==='home'?'data-home':'data-view="'+key+'"';
      return '<button '+action+active+'>'+label+count+'</button>';
    }
    return '<a href="'+prefix+path+'"'+active+'>'+label+count+'</a>';
  }).join('\n      ');
  return `<header class="masthead site-header">
    <a class="brand" href="${prefix}" aria-label="CBUS Power home"><img class="brand-mark" src="${prefix}favicon.svg?v=spyglass" width="34" height="34" alt=""><span>CBUS <b>Power</b></span></a>
    <a class="mobile-stories" href="${prefix}investigations/"${section==='investigations'?' aria-current="page"':''}>Investigations</a>
    <button class="site-toggle" type="button" aria-label="Site menu" aria-controls="site-destinations" aria-expanded="false"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg><span>Menu</span></button>
    <nav class="view-nav" id="site-destinations" aria-label="Main navigation">
      ${links}
    </nav>
  </header>`;
}

export function navigationAssets(prefix) {
  return `<link rel="stylesheet" href="${prefix}site-navigation.css">
  <script src="${prefix}site-navigation.js" defer></script>`;
}
