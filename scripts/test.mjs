import {execFileSync} from 'node:child_process';

const checks = [
  'check',
  'check-release',
  'check-civic-enrichment',
  'check-cmc-enrichment',
  'check-cmc-funding',
  'check-donation-enrichment',
  'check-epstein-enrichment',
  'check-redflex-enrichment',
  'check-campaigns-2026',
  'check-election-results',
  'check-campaign-ledgers',
  'check-data-refresh',
  'check-exploration',
  'check-exploration-paths',
  'check-connection-distance',
  'check-map-limits',
  'check-party-colors',
  'check-navigation',
  'check-exploration-desk',
  'check-explorer-ui',
  'check-tags-path-focus',
  'check-correction-workflow',
  'check-workspaces',
  'check-semantic',
  'check-focused-explorer',
  'check-map-actions',
  'check-map-refinements',
  'check-map-reader',
  'check-lordstown',
  'check-story-reader',
  'check-december-records',
  'check-discovery',
  'check-readable-exploration',
  'check-public-files',
];

for (const name of checks) {
  execFileSync(process.execPath, [`scripts/${name}.mjs`], {stdio: 'inherit'});
}
