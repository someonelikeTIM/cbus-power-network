# Data dictionary

## Water peaks, campaign materials and shipment events

The [Flock lease packet](https://cbuspower.org/downloads/2026-12-29-public-records/packet-flock-records.json) separates the spending ceiling, cleared payments, grant receipt and invoice credit. The credit reduces what the city owed. The timeline excludes it from cash transfers. The Clerk’s register covers the December 9, 2024 meeting and gives no signup times.

The [water table](https://cbuspower.org/downloads/2026-12-29-public-records/columbus-water-peaks.csv) reports volumes in millions of gallons and rates in millions of gallons per day. Each measure has its own date and a common coverage period for that row. No field assigns usage to a customer.

The [campaign item table](https://cbuspower.org/downloads/2026-12-29-public-records/woodward-in-kind.csv) uses fair market values from Form 31-J-1. The nine rows support one in-kind relationship. Adding the relationship to the items would count them twice. The in-kind event is outside the cash group.

The [shipment table](https://cbuspower.org/downloads/2026-12-29-public-records/lordstown-shipments.csv) separates December 23 and December 28 events. The paired total counts each container once. The [gate table](https://cbuspower.org/downloads/2026-12-29-public-records/lordstown-gate-events.csv) gives each pair’s date, local times as displayed, equipment-file match and terminal codes. Blank onward fields or a gate event alone cannot establish a destination.

## Campaign filing ledgers

`dist/finance/2026/index.json` lists candidate coverage, committees, reports, source files, checksums and reconciliation figures. Each on-demand `.json.gz` transaction file contains `columns` and `rows`. Amounts use integer US cents. Records retain reported dates, names, accounting categories, memo flags, form codes, public employer/occupation, references and source locators. Postal addresses and contact fields are excluded.

Federal record IDs contain the filing and original transaction ID. Ohio bulk files lack transaction IDs; their IDs use the report key, a hash of the reduced public row and an occurrence suffix. Identical values survive as separate rows. IDs identify records in the captured edition, not unique people. Superseded federal filing versions are excluded from totals.

Name-summary files group identical reported names and money types within each report, with counts and report references. Matching names do not establish one donor identity. Different spellings are not automatically merged. Matching a name to a map entity requires separate identity evidence.

Reconciliation compares itemized rows and reported summaries in cents. Federal summary remainders stay unattributed, including unitemized contributions and other amounts without named rows. Ohio loan schedules supplement the bulk files. Memo rows, carried loan/debt balances and form-to-form accounting subtotals are not additional fundraising. Ohio in-kind support is separate from monetary contributions. Federal totals follow the filing's accounting basis and may include in-kind entries.

Shared tickets use one ledger. Authorized nominee committees remain separate from principal committees. Transfers can appear in two committees' ledgers. Adding map donation amounts to the filing ledger would also count the same records twice. Missing reports and blank fields remain unknown. Report-year filters select reports, not a new transaction-date accounting period.

The dataset is a static collection with schema version 1.0.0. Versioned downloads contain entities, relationships, sources, events and research leads in JSON and CSV, plus schemas and a SHA-256 manifest. Original curated data uses CC BY 4.0; third-party materials are excluded. See [license and attribution](https://github.com/someonelikeTIM/cbus-power-network/blob/main/DATA-LICENSE.md).

## Tables and joins

| Table | Key | Connections to other tables |
| --- | --- | --- |
| entities | id | sourceIds; documented externalIdentifiers |
| relationships | id | source and target entity IDs; sourceIds; evidenceEntries |
| sources | id | Preferred citation URL; publicationDate; contentCheck; archiveCapture |
| events | id | edgeIds; primaryEdgeId; actorIds; sourceIds |
| leads | id | entityIds; sourceIds; resultingRecordIds |

IDs persist when names or graph positions change. Coordinates are presentation only. CSV object/array fields contain JSON; formula-like strings are escaped to reduce spreadsheet execution risk.

## Relationships and evidence

type describes the connection category. status describes its evidence, including reported, allegation, finding, authorized and registered. evidence and context state the support and its limits. evidenceEntries identify a source, locator and role: support, qualify, contradict or supersede. publicationState separates accepted records from proposals.

`claimReview.reviewedAt` is the recorded date of a check that the cited material supports the claim. The `reviewer` field identifies who performed that check when known. Many older records have an empty date and identity. The source author and publisher are part of the citation. A source’s `contentCheck` describes when and how its page or file was examined. The method specifies whether a hash covers original response bytes or rendered text.

## Amounts and dates

amount is a number with unit and an amountLabel for display. amountIsUpperBound and amountIsLowerBound preserve bounds. amountIncludedIn references a containing amount. modifiesRelationshipId links an added contract authorization to its base. A filtered packet uses externalRelationshipReferences if that base is absent.

reportedAggregate identifies a reported combined amount. contributionCount can be unknown. contributionBreakdown rows supply reported dates/amounts making up the single aggregate; they are not additional transactions to total again. Committee identifiers remain separate from proof of contribution receipts.

Event date precision is day, month, year, period or unknown. date.role identifies what occurred or was observed. validity records supported relationship terms; uncertain terms stay unknown. Archive capture, source check and publication dates are separate.

## Filtered downloads

Current-view exports include filters, viewURL and matching records. tagSelection lists active tags, matching entity/relationship IDs and separate connectorRelationshipIds for contextual links. Connected mixed-tag searches span up to two recorded links. Matching relationships and context connectors are disjoint. Presentation-only dotted path guides are absent from factual relationship exports.

Research leads are open questions. Filtered packets contain a complete lead only when all its entities are present; relatedLeadIds can refer back to the full edition. Source documents themselves are not included.

## Election results

Candidate entities can include `electionResult`: race ID, election date, unofficial/certified status, standing in the retrieved return, votes, shared selection candidate IDs, write-in classification, geographic scope, original source ID, source snapshot time, check date and locator. A null vote count means the candidate is not separately reported in that snapshot. Governor/lieutenant-governor members share one ticket count; do not sum their duplicated entity references. `officeAssumed: false` records that this result establishes no new term. New result relationships use `voteCount`, never a monetary `amount`. The election timeline keeps election dates separate from report/check dates. Earlier candidacy, source and finance records remain dated.

## Political party affiliation

`party` is a documented party label, separate from the ballot's partisan/nonpartisan rules. `partyAffiliation` holds the party, source IDs, source locator, period, check date and scope qualification for supplemental affiliation records. These fields do not establish present officeholding or transfer an affiliation to an employer, donor or connected organization. Historical source periods remain visible. Libertarian, other-party and unlisted roster labels retain their meanings; red/blue coloring recognizes only documented Republican/Democratic affiliations.

Result status is specific to a race and jurisdiction: an official county-office result does not certify a statewide or full-district contest. `previousSnapshot` retains the earlier source, date and vote count on updated county candidates. An official result can have an unknown exact `certificationDate`; the report-generation timestamp is distinct. `officeAssumed` remains false until a new term is independently supported.
