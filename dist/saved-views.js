// A view stores presentation state only. Imported files cannot add data or code.
import {edges} from './data.js';
import {stepChoice} from './map-limits.js';
import {validateResearch} from './research-paths.js';
const relationshipIds=new Set(edges.map(edge=>edge.id)),relationshipsById=new Map(edges.map(edge=>[edge.id,edge]));
export const workspaceFormat = 'columbus-network-views';
export const workspaceVersion = 1;
export const maximumViews = 12;

const finite = value => typeof value === 'number' && Number.isFinite(value) && Math.abs(value) <= 1e7;
function readCamera(camera){
  if(!camera||!finite(camera.x)||!finite(camera.y)||!finite(camera.z)||camera.z<.02||camera.z>4)throw Error('This file contains an invalid map zoom.');
  return {x:camera.x,y:camera.y,z:camera.z};
}
function readPositions(rows,entityIds){
  if(!Array.isArray(rows)||rows.length>entityIds.size||rows.some(row=>!Array.isArray(row)||row.length!==3||!entityIds.has(row[0])||!finite(row[1])||!finite(row[2])))throw Error('This file contains invalid entity positions.');
  if(new Set(rows.map(row=>row[0])).size!==rows.length)throw Error('This file repeats an entity position.');
  return rows.map(row=>[...row]);
}
function readProjectPlace(place,project,entityIds){
  const size=place.dimensions;
  if(!project||place.project!==project||typeof place.fitted!=='boolean'||!finite(place.offset)||place.offset<0||!finite(place.scroll)||place.scroll<0||
    !size||![size.width,size.height].every(n=>finite(n)&&n>0))throw Error('This view contains an invalid return to a research project.');
  return {project,offset:place.offset,scroll:place.scroll,fitted:place.fitted,camera:readCamera(place.camera),
    dimensions:{width:size.width,height:size.height},positions:readPositions(place.positions,entityIds)};
}
function readDesk(value){
  if(!value||!['','record','filters','path','research','settings'].includes(value.active)
    ||value.side!==undefined&&!['left','right'].includes(value.side)
    ||value.collapsed!==undefined&&typeof value.collapsed!=='boolean'
    ||!['connections','evidence'].includes(value.section)||typeof value.floating!=='boolean'
    ||![value.width,value.height,value.top].every(finite)||value.left!==null&&!finite(value.left)){
    throw Error('This view contains invalid panel settings.');
  }
  return {active:value.active,section:value.section,floating:value.floating,...(value.collapsed!==undefined?{collapsed:value.collapsed}:{}),side:value.side??'left',
    width:Math.max(250,Math.min(680,value.width)),height:Math.max(180,Math.min(2400,value.height)),
    left:value.left,top:value.top};
}
export function validateView(value, entityIds, allowReturnMap=true) {
  if (!value || typeof value !== 'object' || typeof value.query !== 'string' || value.query.length > 30000 || (value.query && !value.query.startsWith('?'))) throw Error('This file does not contain a valid explorer view.');
  const query = new URLSearchParams(value.query);
  for (const key of ['pins', 'starts', 'seeded', 'expanded', 'explored', 'anchor', 'center']) for (const id of (query.get(key) || '').split(',').filter(Boolean)) if (!entityIds.has(id)) throw Error('This view references an entity that is unavailable in this edition.');
  const positions=readPositions(value.positions,entityIds);
  const projectPlace=value.projectPlace?readProjectPlace(value.projectPlace,query.get('project'),entityIds):null;
  if(value.overviewIds&&(!Array.isArray(value.overviewIds)||value.overviewIds.length>entityIds.size||value.overviewIds.some(id=>!entityIds.has(id))||new Set(value.overviewIds).size!==value.overviewIds.length))throw Error('This file contains invalid overview entities.');
  const camera=readCamera(value.camera);
  let pinFrame=null;
  if(value.pinFrame){
    const size=value.pinFrame.dimensions;
    if(!size||![size.width,size.height].every(n=>finite(n)&&n>0))throw Error('The pin overview has an invalid return view.');
    pinFrame={camera:readCamera(value.pinFrame.camera),dimensions:{width:size.width,height:size.height}};
  }
  const size = value.dimensions || {};
  const dimensions = {width: finite(size.width) && size.width > 0 ? size.width : 800, height: finite(size.height) && size.height > 0 ? size.height : 570};
  const details = value.details || {};
  const desk=value.desk?readDesk(value.desk):null;
  let pathFinder=null;
  if(value.pathFinder){
    const {from,to,directed,submitted}=value.pathFinder;
    if(![from,to].every(name=>typeof name==='string'&&name.length<=240)||typeof directed!=='boolean'||typeof submitted!=='boolean')throw Error('This view contains invalid path finder fields.');
    pathFinder={from,to,directed,submitted};
    if(value.pathFinder.maxDepth!=null){
      const depth=value.pathFinder.maxDepth;
      if(stepChoice(depth)!==depth)throw Error('This view contains an invalid path length.');
      pathFinder.maxDepth=depth;
    }
  }
  let returnMap=null;
  if(value.returnMap){
    if(!allowReturnMap||query.get('view')==='network')throw Error('This view contains an invalid return map.');
    returnMap=validateView(value.returnMap,entityIds,false);
    if((new URLSearchParams(returnMap.query).get('view')||'network')!=='network')throw Error('The return destination must be a map.');
  }
  const interaction=value.interaction||{};
  for(const [key,allowed]of [['entities',entityIds],['connections',relationshipIds],['bucketIds',entityIds]])if(interaction[key]&&(!Array.isArray(interaction[key])||interaction[key].some(id=>!allowed.has(id))||interaction[key].length>allowed.size))throw Error('This view contains an invalid map selection.');
  if(interaction.walk!==undefined){
    if(!Array.isArray(interaction.walk)||interaction.walk.length>Math.max(30,entityIds.size))throw Error('This view contains an invalid exploration path.');
    interaction.walk.forEach((step,i)=>{if(!step||!entityIds.has(step.id)||typeof step.via!=='string')throw Error('This view contains an invalid exploration step.');if(step.via){const edge=relationshipsById.get(step.via),from=interaction.walk[i-1]?.id;if(!edge||!from||!((edge.source===from&&edge.target===step.id)||(edge.target===from&&edge.source===step.id)))throw Error('This exploration step does not follow its recorded relationship.');}});
  }
  if(interaction.showDirect!==undefined&&typeof interaction.showDirect!=='boolean')throw Error('This view contains an invalid connection display mode.');
  if(interaction.orbitIds!==undefined&&(!Array.isArray(interaction.orbitIds)||interaction.orbitIds.length>entityIds.size||interaction.orbitIds.some(id=>!entityIds.has(id))||new Set(interaction.orbitIds).size!==interaction.orbitIds.length))throw Error('This view contains invalid placed entities.');
  if(interaction.flyout!==undefined){const f=interaction.flyout;if(!f||typeof f.manual!=='boolean'||![f.left,f.top,f.width].every(finite)||f.height!==null&&!finite(f.height))throw Error('This view contains invalid entity-window geometry.');}
  const mapInteraction={...(interaction.orbitIds?{orbitIds:[...interaction.orbitIds]}:{}),...(interaction.flyout?{flyout:{manual:interaction.flyout.manual,left:interaction.flyout.left,top:interaction.flyout.top,width:Math.max(250,Math.min(620,interaction.flyout.width)),height:interaction.flyout.height===null?null:Math.max(200,Math.min(1200,interaction.flyout.height))}}:{}),...(interaction.walk?{walk:interaction.walk.map(step=>({id:step.id,via:step.via})),showDirect:interaction.showDirect===true}:{}),entities:[...(interaction.entities||[])],connections:[...(interaction.connections||[])],bucketIds:interaction.bucketIds?[...interaction.bucketIds]:null};
  return {query:value.query,...(projectPlace?{projectPlace}:{}),...(pinFrame?{pinFrame}:{}),...(desk?{desk}:{}),...(pathFinder?{pathFinder}:{}),...(returnMap?{returnMap}:{}),...(value.interaction?{interaction:mapInteraction}:{}), ...(['bubble-cloud-v1','bubble-cloud-v2','stable-network-v1'].includes(value.mapLayout)?{mapLayout:value.mapLayout}:{}),...(value.overviewIds?{overviewIds:[...value.overviewIds]}:{}), positions, camera, dimensions, scale:finite(value.scale)&&value.scale>=.3&&value.scale<=1?value.scale:1, details: {open: details.open !== false, docked: details.docked === true, width: finite(details.width) ? Math.max(240, Math.min(900, details.width)) : 380,...(finite(details.height)?{height:Math.max(180,Math.min(1200,details.height))}:{})},...(value.research?{research:validateResearch(value.research,entityIds,relationshipIds)}:{})};
}

export function recordDeskForView(view){
  if(view.desk)return view.desk;
  if(!view.positions.length)return null;
  // Before independently positioned desks, saved Details always docked on the right.
  const {open,docked,width,height}=view.details;
  return {active:open?'record':'',floating:!docked,side:'right',width,height};
}

export function parseWorkspace(value, entityIds) {
  if (!value || value.format !== workspaceFormat || value.version !== workspaceVersion || !Array.isArray(value.views) || !value.views.length || value.views.length > maximumViews) throw Error('Choose an explorer views file exported by this website (up to 12 views).');
  const views = value.views.map((view, index) => {
    if (!view || typeof view.name !== 'string' || !view.name.trim() || view.name.length > 80) throw Error('Each view needs a name of 1–80 characters.');
    return {id: 'view-' + (index + 1), name: view.name.trim(), snapshot: validateView(view.snapshot, entityIds)};
  });
  const active = Number.isInteger(value.active) && value.active >= 0 && value.active < views.length ? value.active : 0;
  const primary = Number.isInteger(value.primary) && value.primary >= 0 && value.primary < views.length ? value.primary : active;
  const secondary = value.layout === 'split' && Number.isInteger(value.secondary) && value.secondary >= 0 && value.secondary < views.length && value.secondary !== primary ? value.secondary : null;
  return {views, activeId: views[secondary===null||![primary,secondary].includes(active)?primary:active].id, primaryId:views[primary].id, secondaryId: secondary === null ? null : views[secondary].id, layout: secondary === null ? 'single' : 'split'};
}

export function workspaceFile(views, activeId, secondaryId, releaseId, primaryId=activeId) {
  return {format: workspaceFormat, version: workspaceVersion, release: releaseId, active: Math.max(0, views.findIndex(view => view.id === activeId)), primary:Math.max(0,views.findIndex(view=>view.id===primaryId)), secondary: views.findIndex(view => view.id === secondaryId), layout: secondaryId ? 'split' : 'single', views: views.map(view => ({name: view.name, snapshot: view.snapshot}))};
}
