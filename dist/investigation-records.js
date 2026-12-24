import { investigationDocuments } from './investigation-sources.js';
import { investigationEntities, investigationConnections } from './investigation-facts.js';

export const investigationSources = investigationDocuments.map(({checkedAt, sha256, method, ...source}) => ({
  ...source,
  reviewed: checkedAt.slice(0, 10)
}));

export const investigationEvidence = Object.fromEntries(investigationDocuments.map(document => [
  document.id,
  {
    originalUrl: document.url,
    checkedAt: document.checkedAt,
    contentVerified: true,
    sha256: document.sha256,
    contentCheckMethod: document.method || (document.sha256
      ? 'Checked the cited document and matched the retrieved bytes to its SHA-256 digest.'
      : 'Checked the named entry in the public register or agency page.'),
    contentChecks: [document.note],
    contentCheckNote: 'See each connection for the page, schedule, vote, invoice or other record locator.'
  }
]));

const claimReview = {
  status: 'reviewed',
  reviewedAt: '2026-12-17',
  reviewer: {type: 'unknown', identity: null},
  note: 'Checked the public record, transaction stage and named parties against the cited sources.'
};

const lordstownReview = {
  ...claimReview, reviewedAt: '2026-12-22',
  note: 'Checked the cited records, parties, reported dates and limits of the evidence for the Lordstown investigation.'
};
const gateReview = {
  ...lordstownReview, reviewedAt:'2026-12-23',
  note:'Matched the two Long Beach bills to the December 22 records, checked the eight changed histories and distinguished terminal events from inland delivery.'
};
const recheckedFreight=new Set(['one-shipping','long-beach-port','skyvault-freight','ls-discharge','ls-long-beach-exits']);
const reviewOf = record => recheckedFreight.has(record.id) ? gateReview :
  record.sourceIds.every(id=>id.startsWith('ls-')) ? lordstownReview : claimReview;

function eventDetails(day, month, moneyKind) {
  const event = {};
  if (moneyKind) event.moneyKind = moneyKind;
  if (day) {
    event.date = {precision: 'day', start: day, end: day, role: 'Record date', note: ''};
  } else if (month) {
    const [year, number] = month.split('-').map(Number);
    const end = new Date(Date.UTC(year, number, 0)).toISOString().slice(0, 10);
    event.date = {precision: 'month', start: month + '-01', end, role: 'Investment month', note: 'The company gave the month only.'};
  }
  return event;
}

function connectionRecord({citations, eventDay, eventMonth, moneyKind, ...fact}) {
  const entries = citations || fact.sourceIds.map(sourceId => ({sourceId, locator: fact.locator}));
  const record = {
    ...fact,
    directional: true,
    publicationState: 'accepted',
    claimReview: reviewOf(fact),
    evidenceEntries: entries.map(entry => ({
      role: 'support',
      excerpt: null,
      note: null,
      ...entry
    }))
  };
  if (eventDay || eventMonth || moneyKind) {
    record.timeline = eventDetails(eventDay, eventMonth, moneyKind);
  }
  return record;
}

// Keep partial editions valid if a source fails verification or an endpoint is absent.
export function investigationRelease(verified, existingIds) {
  const supported = record => record.sourceIds.every(id => verified.has(id));
  const nodes = investigationEntities.filter(supported).map(node => ({...node, claimReview: reviewOf(node)}));
  const endpoints = new Set([...existingIds, ...nodes.map(node => node.id)]);
  const available = investigationConnections.filter(record =>
    supported(record) && endpoints.has(record.source) && endpoints.has(record.target)
  );
  const byId = new Map(available.map(record => [record.id, record]));
  const included = record => !record.amountIncludedIn ||
    (byId.has(record.amountIncludedIn) && included(byId.get(record.amountIncludedIn)));
  return {nodes, edges: available.filter(included).map(connectionRecord)};
}
