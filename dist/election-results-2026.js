// Checked election snapshots. Prior ballot, finance and officeholding records remain distinct.
import {campaignRoster,campaign2026EdgeIds,campaignCase} from './campaigns-2026.js';
export const electionResultSources=[
  {
    "id": "er26-ohio-results",
    "title": "November 3, 2026 unofficial statewide and congressional returns",
    "publisher": "Ohio Secretary of State",
    "url": "https://liveresults.ohiosos.gov/Api/v1/download?filename=VSSC1622XmlFileBlob",
    "date": "2026-11-04",
    "kind": "Official unofficial election returns",
    "note": "NIST XML generated November 4 at 09:06:14 UTC; status UnofficialPartial. Statewide and full congressional-district totals are distinguished from county subtotals. Joint-ticket votes are one selection."
  },
  {
    "id": "er26-franklin-results",
    "title": "November 3, 2026 unofficial Franklin County returns",
    "publisher": "Franklin County Board of Elections",
    "url": "https://vote.franklincountyohio.gov/getmedia/7b784f15-62ce-4f9d-93ba-bed82b23e779/Franklin-County-Only-Group-Detail",
    "date": "2026-11-04",
    "kind": "Official unofficial election returns",
    "note": "PDF page 8: county commissioner and auditor totals. Generated November 4 at 12:13PM publisher local time; marked UNOFFICIAL RESULTS. County-only figures are not statewide or full OH-15 totals."
  },
  {
    "id": "er26-results-notice",
    "title": "Ohio election-results status and certification notice",
    "publisher": "Ohio Secretary of State",
    "url": "https://liveresults.ohiosos.gov/",
    "date": null,
    "kind": "Official results qualification",
    "note": "Results remain unofficial until certification; outstanding eligible ballots can be included in the canvass. Election results do not themselves establish that a new officeholder has taken office."
  },
  {
    "id": "er26-franklin-official-20261119",
    "title": "2026 official Franklin County election summary, generated November 19",
    "publisher": "Franklin County Board of Elections",
    "url": "https://vote.franklincountyohio.gov/getmedia/ffc90b30-02a8-47b3-99de-e020a0ff1220/Franklin-Only-Official-Group-Detail",
    "date": "2026-11-19",
    "kind": "Official county election results",
    "note": "Page 8 is labelled OFFICIAL RESULTS and covers the two county offices. The report was generated November 19 at 3:55PM publisher local time; this timestamp is not an independently established certification date or term-start date. County subtotals for statewide/congressional contests are not used as full-race totals."
  },
  {
    "id": "er26-ohio-certified-20261206",
    "title": "November 3, 2026 amended official Ohio canvass, certified December 6",
    "publisher": "Ohio Secretary of State",
    "url": "https://www.ohiosos.gov/assets/2026-11-03-certified-election-results.pdf",
    "date": "2026-12-06",
    "kind": "Amended certified election results",
    "note": "Signed six-page amended canvass. Pages 1-4 cover statewide and full congressional-district totals; page 5 separately certifies Auditor of State by the Assistant Secretary. Page 6 retains pending further reconciliation of Lucas County records. This dated certification is not proof of assumption of office or the end of audits/amendments."
  }
];
export const electionResults={
  "electionDate": "2026-11-03",
  "checkedOn": "2026-12-14",
  "status": "official",
  "certified": true,
  "note": "Eight statewide/full-district races use the signed December 6 amended certified canvass; its qualification about further Lucas County reconciliation remains explicit. Two county offices retain their November 19 official summary and original check dates. Each prior unofficial snapshot is retained. Full-district totals are separate from county subtotals, shared-ticket votes count once, and absent rows stay unknown. Certification does not establish assumption of office or completed audits.",
  "races": [
    {
      "raceId": "ohio-governor-election",
      "title": "Governor and Lieutenant Governor",
      "sourceId": "er26-ohio-certified-20261206",
      "sourceContestId": null,
      "scope": "Statewide",
      "sourceUpdatedAt": "2026-12-06",
      "status": "official",
      "selections": [
        {
          "candidateIds": [
            "amy-acton",
            "david-pepper"
          ],
          "votes": 2460474,
          "writeIn": false
        },
        {
          "candidateIds": [
            "timothy-grady",
            "andrea-neutzling"
          ],
          "votes": 242,
          "writeIn": true
        },
        {
          "candidateIds": [
            "heather-hill",
            "patrick-manley"
          ],
          "votes": 1198,
          "writeIn": true
        },
        {
          "candidateIds": [
            "don-kissick",
            "james-mills"
          ],
          "votes": 154560,
          "writeIn": false
        },
        {
          "candidateIds": [
            "vivek",
            "mccolley"
          ],
          "votes": 2065047,
          "writeIn": false
        },
        {
          "candidateIds": [
            "renea-turner",
            "jalen-turner"
          ],
          "votes": 77,
          "writeIn": true
        }
      ],
      "leaderId": "amy-acton",
      "checkedOn": "2026-12-14",
      "previousSnapshot": {
        "raceId": "ohio-governor-election",
        "title": "Governor and Lieutenant Governor",
        "sourceId": "er26-ohio-results",
        "sourceContestId": "_55A742EA542A09A3E0633390EE0AE290",
        "scope": "Statewide",
        "sourceUpdatedAt": "2026-11-04T09:06:14Z",
        "status": "unofficial",
        "selections": [
          {
            "candidateIds": [
              "amy-acton",
              "david-pepper"
            ],
            "votes": 2404178,
            "writeIn": false,
            "sourceSelectionId": "_BS55A742EA5F7909A3E0633390EE0AE290"
          },
          {
            "candidateIds": [
              "timothy-grady",
              "andrea-neutzling"
            ],
            "votes": 235,
            "writeIn": true,
            "sourceSelectionId": "_BS59F4F0CBC2572408E0633390EE0A0E4A"
          },
          {
            "candidateIds": [
              "heather-hill",
              "patrick-manley"
            ],
            "votes": 1186,
            "writeIn": true,
            "sourceSelectionId": "_BS576292D859D073A6E0633390EE0A943A"
          },
          {
            "candidateIds": [
              "don-kissick",
              "james-mills"
            ],
            "votes": 151874,
            "writeIn": false,
            "sourceSelectionId": "_BS59434A42701E7F04E0633390EE0A7DE4"
          },
          {
            "candidateIds": [
              "vivek",
              "mccolley"
            ],
            "votes": 2039730,
            "writeIn": false,
            "sourceSelectionId": "_BS55A742EA542B09A3E0633390EE0AE290"
          },
          {
            "candidateIds": [
              "renea-turner",
              "jalen-turner"
            ],
            "votes": 67,
            "writeIn": true,
            "sourceSelectionId": "_BS59F4F0CBC2B12408E0633390EE0A0E4A"
          }
        ],
        "leaderId": "amy-acton",
        "checkedOn": "2026-11-07"
      },
      "certified": true,
      "certificationDate": "2026-12-06",
      "amended": true,
      "locator": "PDF page 1; AMENDED CANVASS; certified December 6, 2026; full Statewide totals. Page 6 retains further Lucas County reconciliation."
    },
    {
      "raceId": "ohio-ag-election-2026",
      "title": "Attorney General",
      "sourceId": "er26-ohio-certified-20261206",
      "sourceContestId": null,
      "scope": "Statewide",
      "sourceUpdatedAt": "2026-12-06",
      "status": "official",
      "selections": [
        {
          "candidateIds": [
            "keith-faber"
          ],
          "votes": 2285707,
          "writeIn": false
        },
        {
          "candidateIds": [
            "john-kulewicz"
          ],
          "votes": 2339658,
          "writeIn": false
        }
      ],
      "leaderId": "john-kulewicz",
      "checkedOn": "2026-12-14",
      "previousSnapshot": {
        "raceId": "ohio-ag-election-2026",
        "title": "Attorney General",
        "sourceId": "er26-ohio-results",
        "sourceContestId": "_55A742EA548509A3E0633390EE0AE290",
        "scope": "Statewide",
        "sourceUpdatedAt": "2026-11-04T09:06:14Z",
        "status": "unofficial",
        "selections": [
          {
            "candidateIds": [
              "keith-faber"
            ],
            "votes": 2256710,
            "writeIn": false,
            "sourceSelectionId": "_BS55A742EA548609A3E0633390EE0AE290"
          },
          {
            "candidateIds": [
              "john-kulewicz"
            ],
            "votes": 2285117,
            "writeIn": false,
            "sourceSelectionId": "_BS55A742EA5FD309A3E0633390EE0AE290"
          }
        ],
        "leaderId": "john-kulewicz",
        "checkedOn": "2026-11-07"
      },
      "certified": true,
      "certificationDate": "2026-12-06",
      "amended": true,
      "locator": "PDF page 1; AMENDED CANVASS; certified December 6, 2026; full Statewide totals. Page 6 retains further Lucas County reconciliation."
    },
    {
      "raceId": "ohio-auditor-election-2026",
      "title": "Auditor of State",
      "sourceId": "er26-ohio-certified-20261206",
      "sourceContestId": null,
      "scope": "Statewide",
      "sourceUpdatedAt": "2026-12-06",
      "status": "official",
      "selections": [
        {
          "candidateIds": [
            "annette-blackwell"
          ],
          "votes": 2291590,
          "writeIn": false
        },
        {
          "candidateIds": [
            "larose"
          ],
          "votes": 2339850,
          "writeIn": false
        }
      ],
      "leaderId": "larose",
      "checkedOn": "2026-12-14",
      "previousSnapshot": {
        "raceId": "ohio-auditor-election-2026",
        "title": "Auditor of State",
        "sourceId": "er26-ohio-results",
        "sourceContestId": "_55A742EA54E009A3E0633390EE0AE290",
        "scope": "Statewide",
        "sourceUpdatedAt": "2026-11-04T09:06:14Z",
        "status": "unofficial",
        "selections": [
          {
            "candidateIds": [
              "annette-blackwell"
            ],
            "votes": 2237955,
            "writeIn": false,
            "sourceSelectionId": "_BS55A742EA602D09A3E0633390EE0AE290"
          },
          {
            "candidateIds": [
              "larose"
            ],
            "votes": 2310105,
            "writeIn": false,
            "sourceSelectionId": "_BS55A742EA54E109A3E0633390EE0AE290"
          }
        ],
        "leaderId": "larose",
        "checkedOn": "2026-11-07"
      },
      "certified": true,
      "certificationDate": "2026-12-06",
      "amended": true,
      "locator": "PDF page 5; AMENDED CANVASS; certified December 6, 2026; full Statewide totals. Page 6 retains further Lucas County reconciliation."
    },
    {
      "raceId": "ohio-secretary-election-2026",
      "title": "Secretary of State",
      "sourceId": "er26-ohio-certified-20261206",
      "sourceContestId": null,
      "scope": "Statewide",
      "sourceUpdatedAt": "2026-12-06",
      "status": "official",
      "selections": [
        {
          "candidateIds": [
            "tom-pruss"
          ],
          "votes": 137206,
          "writeIn": false
        },
        {
          "candidateIds": [
            "allison-russo"
          ],
          "votes": 2340984,
          "writeIn": false
        },
        {
          "candidateIds": [
            "sprague"
          ],
          "votes": 2155980,
          "writeIn": false
        }
      ],
      "leaderId": "allison-russo",
      "checkedOn": "2026-12-14",
      "previousSnapshot": {
        "raceId": "ohio-secretary-election-2026",
        "title": "Secretary of State",
        "sourceId": "er26-ohio-results",
        "sourceContestId": "_55A742EA553B09A3E0633390EE0AE290",
        "scope": "Statewide",
        "sourceUpdatedAt": "2026-11-04T09:06:14Z",
        "status": "unofficial",
        "selections": [
          {
            "candidateIds": [
              "tom-pruss"
            ],
            "votes": 134179,
            "writeIn": false,
            "sourceSelectionId": "_BS55A742EA66CE09A3E0633390EE0AE290"
          },
          {
            "candidateIds": [
              "allison-russo"
            ],
            "votes": 2287160,
            "writeIn": false,
            "sourceSelectionId": "_BS55A742EA608709A3E0633390EE0AE290"
          },
          {
            "candidateIds": [
              "sprague"
            ],
            "votes": 2129981,
            "writeIn": false,
            "sourceSelectionId": "_BS55A742EA553C09A3E0633390EE0AE290"
          }
        ],
        "leaderId": "allison-russo",
        "checkedOn": "2026-11-07"
      },
      "certified": true,
      "certificationDate": "2026-12-06",
      "amended": true,
      "locator": "PDF page 2; AMENDED CANVASS; certified December 6, 2026; full Statewide totals. Page 6 retains further Lucas County reconciliation."
    },
    {
      "raceId": "ohio-treasurer-election-2026",
      "title": "Treasurer of State",
      "sourceId": "er26-ohio-certified-20261206",
      "sourceContestId": null,
      "scope": "Statewide",
      "sourceUpdatedAt": "2026-12-06",
      "status": "official",
      "selections": [
        {
          "candidateIds": [
            "jay-edwards"
          ],
          "votes": 2261509,
          "writeIn": false
        },
        {
          "candidateIds": [
            "seth-walsh"
          ],
          "votes": 2336832,
          "writeIn": false
        }
      ],
      "leaderId": "seth-walsh",
      "checkedOn": "2026-12-14",
      "previousSnapshot": {
        "raceId": "ohio-treasurer-election-2026",
        "title": "Treasurer of State",
        "sourceId": "er26-ohio-results",
        "sourceContestId": "_55A742EA559609A3E0633390EE0AE290",
        "scope": "Statewide",
        "sourceUpdatedAt": "2026-11-04T09:06:14Z",
        "status": "unofficial",
        "selections": [
          {
            "candidateIds": [
              "jay-edwards"
            ],
            "votes": 2232758,
            "writeIn": false,
            "sourceSelectionId": "_BS55A742EA559709A3E0633390EE0AE290"
          },
          {
            "candidateIds": [
              "seth-walsh"
            ],
            "votes": 2282546,
            "writeIn": false,
            "sourceSelectionId": "_BS55A742EA60E109A3E0633390EE0AE290"
          }
        ],
        "leaderId": "seth-walsh",
        "checkedOn": "2026-11-07"
      },
      "certified": true,
      "certificationDate": "2026-12-06",
      "amended": true,
      "locator": "PDF page 2; AMENDED CANVASS; certified December 6, 2026; full Statewide totals. Page 6 retains further Lucas County reconciliation."
    },
    {
      "raceId": "ohio-senate-election-2026",
      "title": "U.S. Senator",
      "sourceId": "er26-ohio-certified-20261206",
      "sourceContestId": null,
      "scope": "Statewide",
      "sourceUpdatedAt": "2026-12-06",
      "status": "official",
      "selections": [
        {
          "candidateIds": [
            "sherrod-brown"
          ],
          "votes": 2354302,
          "writeIn": false
        },
        {
          "candidateIds": [
            "stephen-faris"
          ],
          "votes": 301,
          "writeIn": true
        },
        {
          "candidateIds": [
            "anthony-holliman"
          ],
          "votes": 41,
          "writeIn": true
        },
        {
          "candidateIds": [
            "husted"
          ],
          "votes": 2104029,
          "writeIn": false
        },
        {
          "candidateIds": [
            "greg-levy"
          ],
          "votes": 96506,
          "writeIn": false
        },
        {
          "candidateIds": [
            "william-redpath"
          ],
          "votes": 130892,
          "writeIn": false
        },
        {
          "candidateIds": [
            "timothy-telymonde"
          ],
          "votes": 30,
          "writeIn": true
        }
      ],
      "leaderId": "sherrod-brown",
      "checkedOn": "2026-12-14",
      "previousSnapshot": {
        "raceId": "ohio-senate-election-2026",
        "title": "U.S. Senator",
        "sourceId": "er26-ohio-results",
        "sourceContestId": "_55A742EA56A709A3E0633390EE0AE290",
        "scope": "Statewide",
        "sourceUpdatedAt": "2026-11-04T09:06:14Z",
        "status": "unofficial",
        "selections": [
          {
            "candidateIds": [
              "sherrod-brown"
            ],
            "votes": 2301042,
            "writeIn": false,
            "sourceSelectionId": "_BS55A742EA61EF09A3E0633390EE0AE290"
          },
          {
            "candidateIds": [
              "stephen-faris"
            ],
            "votes": 291,
            "writeIn": true,
            "sourceSelectionId": "_BS59F4DEB13FEC0F04E0633390EE0A01BC"
          },
          {
            "candidateIds": [
              "anthony-holliman"
            ],
            "votes": 36,
            "writeIn": true,
            "sourceSelectionId": "_BS59F4DEB140460F04E0633390EE0A01BC"
          },
          {
            "candidateIds": [
              "husted"
            ],
            "votes": 2077748,
            "writeIn": false,
            "sourceSelectionId": "_BS55A742EA56A809A3E0633390EE0AE290"
          },
          {
            "candidateIds": [
              "greg-levy"
            ],
            "votes": 94509,
            "writeIn": false,
            "sourceSelectionId": "_BS5993067779935D6FE0633390EE0ADD86"
          },
          {
            "candidateIds": [
              "william-redpath"
            ],
            "votes": 128272,
            "writeIn": false,
            "sourceSelectionId": "_BS55A742EA672809A3E0633390EE0AE290"
          },
          {
            "candidateIds": [
              "timothy-telymonde"
            ],
            "votes": 27,
            "writeIn": true,
            "sourceSelectionId": "_BS576274EE440573A4E0633390EE0A591D"
          }
        ],
        "leaderId": "sherrod-brown",
        "checkedOn": "2026-11-07"
      },
      "certified": true,
      "certificationDate": "2026-12-06",
      "amended": true,
      "locator": "PDF page 2; AMENDED CANVASS; certified December 6, 2026; full Statewide totals. Page 6 retains further Lucas County reconciliation."
    },
    {
      "raceId": "oh03-election-2026",
      "title": "Representative to Congress - District 03",
      "sourceId": "er26-ohio-certified-20261206",
      "sourceContestId": null,
      "scope": "Congressional District 3",
      "sourceUpdatedAt": "2026-12-06",
      "status": "official",
      "selections": [
        {
          "candidateIds": [
            "beatty"
          ],
          "votes": 240996,
          "writeIn": false
        },
        {
          "candidateIds": [
            "cleophus-dulaney"
          ],
          "votes": 70035,
          "writeIn": false
        }
      ],
      "leaderId": "beatty",
      "checkedOn": "2026-12-14",
      "previousSnapshot": {
        "raceId": "oh03-election-2026",
        "title": "Representative to Congress - District 03",
        "sourceId": "er26-ohio-results",
        "sourceContestId": "_55A742EA570C09A3E0633390EE0AE290",
        "scope": "Congressional District 3",
        "sourceUpdatedAt": "2026-11-04T09:06:14Z",
        "status": "unofficial",
        "selections": [
          {
            "candidateIds": [
              "beatty"
            ],
            "votes": 231925,
            "writeIn": false,
            "sourceSelectionId": "_BS55A742EA62A909A3E0633390EE0AE290"
          },
          {
            "candidateIds": [
              "cleophus-dulaney"
            ],
            "votes": 68407,
            "writeIn": false,
            "sourceSelectionId": "_BS55A742EA570D09A3E0633390EE0AE290"
          }
        ],
        "leaderId": "beatty",
        "checkedOn": "2026-11-07"
      },
      "certified": true,
      "certificationDate": "2026-12-06",
      "amended": true,
      "locator": "PDF page 2; AMENDED CANVASS; certified December 6, 2026; full Congressional District 3 totals. Page 6 retains further Lucas County reconciliation."
    },
    {
      "raceId": "oh15-election-2026",
      "title": "Representative to Congress - District 15",
      "sourceId": "er26-ohio-certified-20261206",
      "sourceContestId": null,
      "scope": "Congressional District 15",
      "sourceUpdatedAt": "2026-12-06",
      "status": "official",
      "selections": [
        {
          "candidateIds": [
            "brennan-barrington"
          ],
          "votes": 8382,
          "writeIn": false
        },
        {
          "candidateIds": [
            "carey"
          ],
          "votes": 131908,
          "writeIn": false
        },
        {
          "candidateIds": [
            "gary-josephson"
          ],
          "votes": 5,
          "writeIn": true
        },
        {
          "candidateIds": [
            "don-leonard"
          ],
          "votes": 153303,
          "writeIn": false
        },
        {
          "candidateIds": [
            "samuel-ronan"
          ],
          "votes": 96,
          "writeIn": true
        }
      ],
      "leaderId": "don-leonard",
      "checkedOn": "2026-12-14",
      "previousSnapshot": {
        "raceId": "oh15-election-2026",
        "title": "Representative to Congress - District 15",
        "sourceId": "er26-ohio-results",
        "sourceContestId": "_55A742EA570209A3E0633390EE0AE290",
        "scope": "Congressional District 15",
        "sourceUpdatedAt": "2026-11-04T09:06:14Z",
        "status": "unofficial",
        "selections": [
          {
            "candidateIds": [
              "brennan-barrington"
            ],
            "votes": 8135,
            "writeIn": false,
            "sourceSelectionId": "_BS55A742EA678C09A3E0633390EE0AE290"
          },
          {
            "candidateIds": [
              "carey"
            ],
            "votes": 130225,
            "writeIn": false,
            "sourceSelectionId": "_BS55A742EA570309A3E0633390EE0AE290"
          },
          {
            "candidateIds": [
              "gary-josephson"
            ],
            "votes": 4,
            "writeIn": true,
            "sourceSelectionId": "_BS5A1D285617D7D7BEE0633390EE0A2FBB"
          },
          {
            "candidateIds": [
              "don-leonard"
            ],
            "votes": 149287,
            "writeIn": false,
            "sourceSelectionId": "_BS55A742EA62C509A3E0633390EE0AE290"
          },
          {
            "candidateIds": [
              "samuel-ronan"
            ],
            "votes": 105,
            "writeIn": true,
            "sourceSelectionId": "_BS5A1D285617CED7BEE0633390EE0A2FBB"
          }
        ],
        "leaderId": "don-leonard",
        "checkedOn": "2026-11-07"
      },
      "certified": true,
      "certificationDate": "2026-12-06",
      "amended": true,
      "locator": "PDF page 4; AMENDED CANVASS; certified December 6, 2026; full Congressional District 15 totals. Page 6 retains further Lucas County reconciliation."
    },
    {
      "raceId": "franklin-commissioner-election-2026",
      "title": "Franklin County commissioner",
      "sourceId": "er26-franklin-official-20261119",
      "sourceContestId": null,
      "scope": "Franklin County",
      "sourceUpdatedAt": "2026-11-19T15:55:00",
      "status": "official",
      "locator": "PDF page 8, county commissioner/auditor; OFFICIAL RESULTS; generated November 19, 2026 at 3:55PM publisher local time",
      "selections": [
        {
          "candidateIds": [
            "crawley"
          ],
          "votes": 350856,
          "writeIn": false
        },
        {
          "candidateIds": [
            "eric-terford"
          ],
          "votes": 90096,
          "writeIn": false
        }
      ],
      "leaderId": "crawley",
      "checkedOn": "2026-11-23",
      "previousSnapshot": {
        "raceId": "franklin-commissioner-election-2026",
        "title": "Franklin County commissioner",
        "sourceId": "er26-franklin-results",
        "sourceContestId": null,
        "scope": "Franklin County",
        "sourceUpdatedAt": "2026-11-04T12:13:00",
        "status": "unofficial",
        "locator": "PDF page 8; summary generated November 4, 2026 at 12:13PM (publisher local time)",
        "selections": [
          {
            "candidateIds": [
              "crawley"
            ],
            "votes": 338919,
            "writeIn": false
          },
          {
            "candidateIds": [
              "eric-terford"
            ],
            "votes": 88274,
            "writeIn": false
          }
        ],
        "leaderId": "crawley",
        "checkedOn": "2026-11-07"
      },
      "certified": true,
      "certificationDate": null
    },
    {
      "raceId": "franklin-auditor-election-2026",
      "title": "Franklin County auditor",
      "sourceId": "er26-franklin-official-20261119",
      "sourceContestId": null,
      "scope": "Franklin County",
      "sourceUpdatedAt": "2026-11-19T15:55:00",
      "status": "official",
      "locator": "PDF page 8, county commissioner/auditor; OFFICIAL RESULTS; generated November 19, 2026 at 3:55PM publisher local time",
      "selections": [
        {
          "candidateIds": [
            "michael-stinziano"
          ],
          "votes": 379943,
          "writeIn": false
        }
      ],
      "leaderId": "michael-stinziano",
      "checkedOn": "2026-11-23",
      "previousSnapshot": {
        "raceId": "franklin-auditor-election-2026",
        "title": "Franklin County auditor",
        "sourceId": "er26-franklin-results",
        "sourceContestId": null,
        "scope": "Franklin County",
        "sourceUpdatedAt": "2026-11-04T12:13:00",
        "status": "unofficial",
        "locator": "PDF page 8; summary generated November 4, 2026 at 12:13PM (publisher local time)",
        "selections": [
          {
            "candidateIds": [
              "michael-stinziano"
            ],
            "votes": 367794,
            "writeIn": false
          }
        ],
        "leaderId": "michael-stinziano",
        "checkedOn": "2026-11-07"
      },
      "certified": true,
      "certificationDate": null
    }
  ]
};

const review=checkedOn=>({status:'reviewed',reviewedAt:checkedOn,reviewer:{type:'unknown',identity:null},note:'Automated check of the original results, jurisdiction and qualifications.'});
const number=value=>value.toLocaleString('en-US');
const dateLabel=value=>new Date(value.slice(0,10)+'T12:00:00Z').toLocaleDateString('en-US',{month:'long',day:'numeric',timeZone:'UTC'});
export function applyElectionResults(nodes,edges,verified){
 if(!verified.has('er26-results-notice'))return;
 const available=electionResults.races.filter(race=>verified.has(race.sourceId));
 for(const race of available){
  const leader=nodes.find(node=>node.id===race.leaderId),leading=race.selections.find(item=>item.candidateIds.includes(race.leaderId));
  if(!leader||!leading)continue;
  const official=race.status==='official',stateCertified=official&&race.scope!=='Franklin County',checkedOn=race.checkedOn||electionResults.checkedOn,prior=race.previousSnapshot;
  const priorVerified=prior&&verified.has(prior.sourceId);
  const sourceIds=[race.sourceId,'er26-results-notice',...(priorVerified?[prior.sourceId]:[])];
  const locator=race.locator||`XML Contest ${race.sourceContestId}; Total votes for ${race.scope}; generated ${race.sourceUpdatedAt}`;
  const qualification=stateCertified?`Amended official ${race.scope} results certified December 6, 2026; checked ${dateLabel(checkedOn)}. The signed canvass retains pending further reconciliation of Lucas County records; audits or later amendments may change this snapshot. Certification does not establish assumption of office.`:official?`Official county results generated ${race.sourceUpdatedAt.replace('T',' ')} (publisher local time); checked ${dateLabel(checkedOn)}. This status applies to the county office only. The report-generation timestamp is not an independently established certification date. A new term's start is not established by this result.`:`Unofficial returns generated ${race.sourceUpdatedAt.replace('T',' ')}; checked ${dateLabel(checkedOn)}. Certification is pending, and outstanding eligible ballots may change totals. This result does not establish a new term of office.`;
  for(const row of campaignRoster.filter(row=>row.race===race.raceId)){
   const node=nodes.find(node=>node.id===row.id);if(!node)continue;
   const selection=race.selections.find(item=>item.candidateIds.includes(row.id));
   const standing=!selection?'not-reported':selection===leading?(official?'winner':'leading'):(official?'not-elected':'trailing');
   const votes=selection?.votes??null,ticket=selection?.candidateIds.length>1;
   const standingText=standing==='winner'?(stateCertified?'winner in certified results':'winner in official county results'):standing==='not-elected'?(stateCertified?'not elected in certified results':'not elected in official county results'):standing==='leading'?'leads unofficial returns':standing==='trailing'?'trails unofficial returns':'no separate result reported';
   const voteText=selection?`${ticket?'Joint ticket':'Candidate'} received ${number(votes)} votes in ${race.scope}. ${ticket?'This is one shared ticket count, not separate votes for its members. ':''}`:'This candidate is not separately listed in the retrieved results; no zero vote total or outcome is assigned. ';
   node.role=`2026 ${row.office} · ${standingText}${selection?.writeIn?' · write-in':''}`;
   node.description=`The election was held November 3, 2026. ${voteText}${selection?.writeIn?'The results classify this selection as a write-in. ':''}${qualification} The September ballot record and earlier roles remain in their dated sources.`;
   node.electionResult={raceId:race.raceId,electionDate:electionResults.electionDate,status:official?'official':'unofficial',certified:official,standing,votes,selectionCandidateIds:selection?.candidateIds||[],writeIn:selection?.writeIn??row.writeIn,scope:race.scope,sourceId:race.sourceId,sourceUpdatedAt:race.sourceUpdatedAt,checkedOn,locator,officeAssumed:false};
   if(priorVerified){const previous=prior.selections.find(item=>item.candidateIds.includes(row.id));node.electionResult.previousSnapshot={sourceId:prior.sourceId,sourceUpdatedAt:prior.sourceUpdatedAt,checkedOn:prior.checkedOn,status:prior.status,votes:previous?.votes??null};node.electionResult.certificationDate=race.certificationDate??null;}
   if(stateCertified){node.electionResult.amended=true;node.electionResult.certificationQualification='Pending further reconciliation of Lucas County records; later audits or amendments may revise this snapshot.';}
   if(selection)node.writeIn=selection.writeIn;
   node.sourceIds=[...new Set([...node.sourceIds,...sourceIds])];node.claimReview=review(checkedOn);
  }
  const contest=nodes.find(node=>node.id===race.raceId);
  if(contest){contest.role=stateCertified?'Election held Nov 3 · certified results':official?'Election held Nov 3 · official county results':'Election held Nov 3 · unofficial returns';contest.description=`${leader.name} ${stateCertified?'won the certified count':official?'won the official county count':'leads the retrieved '+race.scope+' returns'} with ${number(leading.votes)} votes${leading.candidateIds.length>1?' for the joint ticket':''}. ${qualification}`;contest.sourceIds=[...new Set([...contest.sourceIds,...sourceIds])];contest.claimReview=review(checkedOn);}
  const id='er26-'+race.raceId;
  if(!edges.some(edge=>edge.id===id))edges.push({id,source:race.leaderId,target:race.raceId,type:'candidacy',label:stateCertified?'Won · certified results':official?'Won · official county results':'Leads unofficial returns',evidence:`${leader.name}: ${number(leading.votes)} votes${leading.candidateIds.length>1?' for the joint ticket':''} in ${race.scope}.`,voteCount:leading.votes,sourceIds,locator,period:`Election November 3, 2026; ${stateCertified?'amended certified':official?'official county':'unofficial'} snapshot ${dateLabel(race.sourceUpdatedAt)}`,caseId:'campaigns2026',electionCycle:2026,historical:false,directional:true,status:'documented',publicationState:'accepted',claimReview:review(checkedOn),context:qualification+' Votes are counts, not financial amounts.',evidenceEntries:sourceIds.map(sourceId=>({sourceId,role:sourceId===race.sourceId?'support':'qualify',locator:sourceId===race.sourceId?locator:sourceId==='er26-results-notice'?'Publisher notice: Understanding Unofficial Results':(stateCertified?'Prior November4 unofficial full-race snapshot, retained for comparison':'Prior November4 unofficial county summary, retained for comparison'),excerpt:null,note:stateCertified?'Amended certified snapshot retains further Lucas County reconciliation; assumption of office is not established.':official?'County official status is established; statewide certification and a new term of office are not established.':'Certification and assumption of office are not established.'})),timeline:{lane:'elections',moneyKind:'none',date:{precision:'day',start:'2026-11-03',end:'2026-11-03',role:'Election date',observedOn:checkedOn,observationRole:stateCertified?'Amended certified results checked':official?'Official county results checked':'Unofficial results checked',note:stateCertified?`Election November 3 is separate from December 6 amended certification and the ${dateLabel(checkedOn)} check. A new term of office is not established; Lucas County reconciliation remains qualified.`:official?`Election date is separate from the ${dateLabel(race.sourceUpdatedAt)} official report and ${dateLabel(checkedOn)} check. No term-start or exact certification date is asserted.`:`The election date is separate from the ${dateLabel(race.sourceUpdatedAt)} source snapshot, ${dateLabel(checkedOn)} check and future certification.`}}});
  campaign2026EdgeIds.add(id);if(!campaignCase.contextEdgeIds.includes(id))campaignCase.contextEdgeIds.push(id);
 }
 if(available.length){const official=available.filter(race=>race.status==='official').length;campaignCase.title='2026 Ohio election results and campaigns';campaignCase.summary='The November 3 election has been held. Eight state/full-district races have a December 6 amended certified snapshot with further Lucas County reconciliation qualified; two county races retain their November 19 official results. Certification does not establish assumption of office.';campaignCase.outcomes=[`Election held November 3. 8 state/full-district races use the December 6 amended certified canvass; 2 county races retain their November 19 official results.`,'Official county results do not establish a new term of office. Missing result rows remain unknown.',...campaignCase.outcomes.filter(text=>!text.startsWith('Election held November 3.')&&!text.startsWith('Leading vote counts are not certified')&&!text.startsWith('Official county results do not establish'))];}
}
