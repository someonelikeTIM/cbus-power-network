import {lordstownConnections} from './lordstown.js';
import {lordstownShipments, longBeachGateEvents} from './lordstown-shipments.js';
import {contractConnections} from './lordstown-contracts.js';

export const investigations = [
  {
    id: 'lordstown-contracts',
    title: 'Lordstown’s mayor signed a $65,000 review order. Why did she sit out the Foxconn vote?',
    href: './investigations/lordstown-contracts.html',
    publishedOn: '2026-12-22',
    summary: 'Eight weeks separated the signature and the vote. Jackie Woodward told us why she abstained. We also checked who contributed to her 2023 campaign.',
    records: contractConnections.map(record=>record.id),
    searchAliases: ['Jackie Woodward', 'Jaclyn Woodward', 'Committee to Elect Jackie Woodward', 'Woodward campaign finance', 'in-kind contributions', '2023 Lordstown mayoral campaign', 'Shane Brown', 'Main Lite Electric', 'Hunt, Guillot & Associates', 'Hallock Young', 'Appalachian Regional Commission', 'Eastgate', 'water grant', '38-2025', '2025-7', '2025-9'],
    terms: 'Lordstown Ohio Foxconn site plan abstention recusal conflict of interest SoftBank Shimizu Crescent Dune Verdantas eight traffic signals water main connector engineering review bidding agreement contractor'
  },
  {
    id: 'lordstown',
    title: 'SoftBank ordered a halt to a Lordstown data center pilot. Two ships had already sailed.',
    href: './investigations/lordstown.html',
    publishedOn: '2026-12-22',
    summary: 'A ship carrying backup batteries reached California the day SoftBank confirmed the stop order. Sixteen containers now show a gate exit and an empty return in the same minute. Did they reach Ohio?',
    records: lordstownConnections.map(record => record.id),
    searchAliases: ['Lordstown', 'SkyVault', 'SoftBank', 'Foxconn', 'Crescent Dune', 'Jackie Woodward', 'Jaclyn Woodward', 'Hallock Young',
      'Chris Kogelnik', 'Phil McAuley', 'Great Way Trading', 'Four Season Logistics', 'Shenzhen Hanki', 'SZQI', 'FSGT', 'Y309', 'Capitol Counsel', 'John D. Raffaelli', 'Michael J. Lamoureux', 'SkyVault ownership', 'ITS Long Beach', 'International Transportation Service', 'GTQU', 'gate exits', 'permit update', 'CIMU', 'FOHU', ...longBeachGateEvents.map(item=>item.container), ...lordstownShipments.flatMap(item=>[item.bill, item.masterBill]).filter(Boolean)],
    terms: 'Ohio Trumbull County modular data center pilot shipments 42 MW permit showroom recusal abstention conflict of interest 1260H Chinese military companies China CIMC CSCEC CIMU GTQU FOHU ZIM Coral ONE Friendship Qiangshi Maher Terminal Long Beach Verdantas truck logistics plan arrival notice authorization document unloading Pier G terminal'
  },
  {
    id: 'flock-emergency',
    title: 'Why did Columbus declare an emergency to lease Flock cameras?',
    href: './investigations/flock-emergency.html',
    publishedOn: '2026-11-20',
    summary: 'City Council waived bidding for a two-year lease on 38 license plate readers. Two payments totaling $135,937 cleared against the $228,000 order.',
    homepageAnchor: 'featured-investigation',
    records: ['e179', 'e181', 'adopt-3181-2024', 'flock-speaker-record', 'city-appy141972452', 'city-appy142077686', 'flock-invoice-credit', 'flock-grant-receipt'],
    terms: 'speaker slips 26-1693 written testimony public comment speaking deadline public scrutiny December 2024 grant deadline bid waiver license plate readers ALPR police council vote payment PO483191 ordinance 3181-2024'
  },
  {
    id: 'columbus-after-flock',
    title: 'Columbus said no to Flock. What did it say yes to?',
    href: './investigations/columbus-after-flock.html',
    publishedOn: '2026-12-16',
    summary: 'Council approved a five-year Axon package while privacy rules were still being drafted. We traced the vote, $26 million in city payments and campaign contributions from Flock’s lobbyist.',
    records: ['e171', 'e179', 'e180', 'e184', 'axon-five-year', 'axon-fusus-acquisition', 'police-fusus', 'axon-flock-investment-2020-03', 'flock-invoice-credit', 'flock-grant-receipt'],
    searchAliases: ['Axon', 'Fusus', 'Axon Enterprise', 'Axon Fusus', '3360-2026'],
    terms: 'Axon Fusus 26-1886 PO483191 G332410 invoice credit reimbursement public safety private cameras data sharing 3360-2026 Flock nonrenewal contracts campaign money Louis Capobianco Emmanuel Remy Tiara Ross Shannon Hardin Ginther lobbyist surveillance plate readers Insight Public Sector police records privacy impact report'
  },
  {
    id: 'hartman-farm',
    title: 'How Google got its tax break at Hartman Farm',
    href: './investigations/hartman-farm.html',
    publishedOn: '2026-11-23',
    summary: 'Council approved the exemption in a 6–1 vote. Columbus has since released water totals for the entire system while withholding the campus bills.',
    category: 'land-use analysis',
    records: ['hartman-farm-abatement', 'hartman-google-magellan', 'hartman-water-records', 'columbus-peak-records', 'columbus-rate-records'],
    searchAliases: ['Hartman Farm water', 'Columbus water demand', '26-1700', '26-1699', 'peak water use', 'Magellan Enterprises water', 'daily pumpage'],
    relatedRecords: {e198: 'Separate Google agreement in Columbus'},
    terms: 'Magellan Enterprises Google Hartman Farm South High Street Columbus data center property tax abatement ordinance 0520-2021 housing mixed use storefronts Department of Development Hamilton Local Schools Emmanuel Remy Elizabeth Brown Shayla Favor water bills peak demand meter readings production rates water surcharge 3162-2026'
  }
];
