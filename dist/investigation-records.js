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
  ...lordstownReview, reviewedAt:'2026-12-29',
  note:'Compared 47 IDs across five bills. Matched the 16 Long Beach event pairs to the daily equipment file and checked the four additional release panels. No Ohio receipt verified.'
};
const recheckedFreight=new Set(['one-shipping','long-beach-port','skyvault-freight','ls-discharge','ls-long-beach-exits','ls-dec28-exits','ls-terminal','ls-gate','ls-shipper-owned']);
const campaignReview = {
  ...claimReview, reviewedAt:'2026-12-29',
  note:'Checked the committee designation, both report covers and all nine in-kind entries. No monetary contributions or outstanding loans appear in the reports.'
};
const waterReview = {
  ...claimReview, reviewedAt:'2026-12-29',
  note:'Compared the utility’s responses with the requests and the two system reports. Daily volume and maximum rate refer to different measures. No campus share was supplied.'
};
const fundingReview = {
  ...lordstownReview, reviewedAt:'2026-12-24',
  note:'Checked the dates, speakers, meeting roles and vote against council and board minutes. The grant figures are estimates. The scope of the mayor’s abstention remains unresolved.'
};
const checkedFunding=new Set([
  'hallock-connector','ls-grant-scope','ls-connector-scope',
  'ls-review-condition','ls-review-paused','ls-awaiting-signatures','ls-review-progress',
  'ls-grant-discussion','ls-funding-draft','ls-water-drafts','ls-grant-decision','hallock-grant'
]);
const ownershipReview={
  ...lordstownReview, reviewedAt:'2026-12-24',
  note:'Compared the registration forms, checked report quarters, income and foreign-entity fields, and read the Lordstown impairment note. Filing dates are distinct from transfer dates. No freight receipt follows from a corporate disclosure.'
};
const checkedOwnership=new Set([
  'capitol-counsel','john-d-raffaelli','michael-j-lamoureux','ls-federal-retainer','ls-federal-representative',
  'ls-federal-registrant','ls-skyvault-third','ls-skyvault-full','ls-factory-impairment'
]);
const responseReview={
  ...lordstownReview, reviewedAt:'2026-12-24',
  note:'Checked the dated planning vote separately from the mayor’s subsequent explanation. The scope of the interest and its effect on any other decision remain unverified.'
};
const checkedResponse=new Set(['jackie-woodward','ls-abstention','ls-funding-question','ls-review-signed','ls-first-signature']);
const invoiceReview = {
  ...claimReview, reviewedAt:'2026-12-29',
  note:'Matched the second invoice credit to the released order balance. Checked receipts and payments separately against the Auditor’s project records.'
};
const participationReview = {
  ...claimReview, reviewedAt:'2026-12-29',
  note:'Checked the Clerk’s 11 entries and one written submission. The records do not establish whether anyone missed the signup deadline.'
};
const reviewOf = record => record.id==='flock-speaker-record' ? participationReview :
  ['flock-invoice-credit','flock-grant-receipt'].includes(record.id) ? invoiceReview :
  record.sourceIds.some(id=>id.startsWith('ls-woodward-')) ? campaignReview :
  record.sourceIds.some(id=>['inv-water-2025','inv-water-2026','inv-water-model-response','inv-water-campus-response'].includes(id)) ? waterReview :
  checkedResponse.has(record.id) ? responseReview :
  checkedOwnership.has(record.id) ? ownershipReview :
  checkedFunding.has(record.id) ? fundingReview :
  recheckedFreight.has(record.id) ? gateReview :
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
