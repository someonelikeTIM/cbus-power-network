// Each record has a stable identifier. Dollar amounts retain their recorded stage and units.
import {lordstownEntities, lordstownConnections} from './lordstown.js';
import {contractEntities, contractConnections} from './lordstown-contracts.js';
export const investigationEntities = [
  {
    id: 'columbus-water-peaks', name: 'Columbus water demand peaks', category: 'initiative',
    role: 'Citywide water production and demand',
    description: 'The most water Columbus pumped in one day in 2025 was 186.69 million gallons. Through November 22, 2026, the highest daily total was 197.36 million. In both periods the highest flow rate occurred on a different date.',
    aliases: ['Water system peak days', 'Daily pumpage', 'Maximum system demand', '26-1700'],
    sourceIds: ['inv-water-2025', 'inv-water-2026'], x: 6605, y: 3075
  },
  {
    "id": "axon",
    "name": "Axon Enterprise",
    "category": "corporation",
    "role": "Police cameras and evidence software",
    "description": "Columbus chose Axon’s cruiser and body cameras years before the Fusus vote. Axon also invested in Flock twice in 2020 and acquired Fusus in 2024.",
    "sourceIds": [
      "inv-axon-0457",
      "inv-axon-annual-2020",
      "inv-fusus-acquisition",
      "inv-axon-3360"
    ],
    "aliases": [
      "Axon Enterprise Inc.",
      "Axon Entertprise",
      "Axon Safety",
      "TASER International"
    ],
    "x": 5100,
    "y": -410
  },
  {
    "id": "fusus",
    "name": "Fusus",
    "category": "corporation",
    "role": "Real-time camera integration platform",
    "description": "Axon acquired Fusus in 2024. Columbus chose the platform to bring participating private cameras, police video and dispatch information into a single view.",
    "sourceIds": [
      "inv-fusus-acquisition",
      "inv-axon-3360"
    ],
    "aliases": [
      "Axon Fusus",
      "Fusus by Axon",
      "real time crime center",
      "RTCC"
    ],
    "x": 5315,
    "y": -410
  },
  {
    "id": "axon-fleet",
    "name": "Axon Fleet 3",
    "category": "initiative",
    "role": "Police cruiser camera systems",
    "description": "Axon’s agreement with Columbus included 460 systems capable of reading plates from police cars. These mobile systems predate the fixed Flock lease.",
    "sourceIds": [
      "inv-axon-fleet",
      "inv-axon-0457"
    ],
    "aliases": [
      "Axon Fleet",
      "mobile ALPR",
      "cruiser cameras",
      "police license plate readers"
    ],
    "x": 5530,
    "y": -410
  },
  {
    "id": "axon-justice",
    "name": "Axon Justice",
    "category": "initiative",
    "role": "Prosecutor evidence software",
    "description": "Columbus authorized a setup fee and a first subscription payment for the City Attorney’s Office.",
    "sourceIds": [
      "inv-axon-3360"
    ],
    "x": 5745,
    "y": -410
  },
  {
    "id": "axon-records",
    "name": "Axon Records",
    "category": "initiative",
    "role": "Police records management",
    "description": "Columbus included this records system in the five-year Axon package alongside Fusus and camera equipment.",
    "sourceIds": [
      "inv-axon-3360"
    ],
    "x": 5960,
    "y": -410
  },
  {
    "id": "taser-10",
    "name": "TASER 10",
    "category": "initiative",
    "role": "Police equipment and training",
    "description": "The Axon package includes a new generation of conducted energy devices and officer training.",
    "sourceIds": [
      "inv-axon-3360"
    ],
    "x": 6175,
    "y": -410
  },
  {
    "id": "columbus-public-safety",
    "name": "Columbus Department of Public Safety",
    "category": "institution",
    "role": "City department responsible for police procurement",
    "description": "Public Safety sought the Axon expansion and the earlier Flock lease. Its staff described camera removal and information sharing to Council.",
    "sourceIds": [
      "inv-axon-3360",
      "inv-council-dec14",
      "flock-contract-2024"
    ],
    "aliases": [
      "Public Safety",
      "Columbus DPS",
      "Department of Public Safety"
    ],
    "x": 6390,
    "y": -410
  },
  {
    "id": "city-attorney-office",
    "name": "Columbus City Attorney’s Office",
    "category": "institution",
    "role": "City prosecutors and legal counsel",
    "description": "The office’s proposed digital evidence system accounts for the first $137,298.33 authorized under the five-year package.",
    "sourceIds": [
      "inv-axon-3360"
    ],
    "aliases": [
      "Columbus City Attorney",
      "City Attorney"
    ],
    "x": 6605,
    "y": -410
  },
  {
    "id": "columbus-finance",
    "name": "Columbus Finance and Management",
    "category": "institution",
    "role": "Purchasing and construction management",
    "description": "The department manages city purchasing agreements and recommends firms for the city’s public safety campus.",
    "sourceIds": [
      "inv-axon-0457",
      "inv-campus-design"
    ],
    "aliases": [
      "Finance and Management",
      "Office of Construction Management",
      "Columbus Purchasing"
    ],
    "x": 6820,
    "y": -410
  },
  {
    "id": "insight-public-sector",
    "name": "Insight Public Sector",
    "category": "corporation",
    "role": "Technology reseller",
    "description": "Columbus paid Insight for the first Flock camera order. A search for payments to Flock alone misses that transaction.",
    "sourceIds": [
      "inv-insight-3173",
      "inv-after-flock"
    ],
    "aliases": [
      "Insight",
      "Insight Public Sector Inc."
    ],
    "x": 7035,
    "y": -410
  },
  {
    "id": "flock-falcon",
    "name": "Flock Falcon and Falcon Flex",
    "category": "initiative",
    "role": "Fixed and portable plate readers",
    "description": "Order PO418802 lists the equipment and installation that Columbus obtained through Insight. The order covered two lease years.",
    "sourceIds": [
      "inv-insight-3173",
      "inv-ledger-purchaseorderlinesexpanded-2023"
    ],
    "aliases": [
      "Falcon",
      "Falcon Flex",
      "PO418802"
    ],
    "x": 7250,
    "y": -410
  },
  {
    "id": "nlc",
    "name": "National League of Cities",
    "category": "institution",
    "role": "Municipal association",
    "description": "Its Capstone Challenge paired Columbus and Axon for two community events on body-worn cameras.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "aliases": [
      "NLC"
    ],
    "x": 7465,
    "y": -410
  },
  {
    "id": "capstone-cameras",
    "name": "Capstone Challenge · Body cameras",
    "category": "initiative",
    "role": "Columbus and Axon community events",
    "description": "The National League of Cities names the city staff and Axon representatives who took part in the project.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "aliases": [
      "Capstone Challenge",
      "Body Worn Camera program"
    ],
    "x": 7680,
    "y": -410
  },
  {
    "id": "614-ice-watch",
    "name": "614 ICE Watch",
    "category": "institution",
    "role": "Columbus community organization",
    "description": "Members pressed city officials to address police surveillance and the sharing of camera data.",
    "sourceIds": [
      "inv-ice-watch",
      "inv-plate-use",
      "inv-after-flock"
    ],
    "aliases": [
      "614ICEWatch",
      "ICE Watch"
    ],
    "x": 7895,
    "y": -410
  },
  {
    "id": "public-safety-committee",
    "name": "Columbus Public Safety Committee",
    "category": "institution",
    "role": "City Council committee",
    "description": "Emmanuel Remy chaired the committee during the debate over Flock and Axon. Tiara Ross served as vice chair.",
    "sourceIds": [
      "inv-safeguards",
      "inv-after-flock"
    ],
    "x": 5100,
    "y": -205
  },
  {
    "id": "surveillance-safeguards",
    "name": "Proposed surveillance safeguards",
    "category": "initiative",
    "role": "Council proposal on camera data and privacy",
    "description": "Remy described plans for a hearing on rules for collecting, sharing and using police surveillance data. The timing of those rules came up during the Axon vote.",
    "sourceIds": [
      "inv-safeguards",
      "inv-council-dec14",
      "inv-after-flock"
    ],
    "aliases": [
      "companion legislation",
      "privacy safeguards",
      "Fusus safeguards"
    ],
    "x": 5315,
    "y": -205
  },
  {
    "id": "lpr-grant-v391",
    "name": "Columbus LPR Violence Reduction Project",
    "category": "initiative",
    "role": "State grant for police plate readers",
    "description": "Ohio signed a $228,000 award on September 5, 2024. Columbus budgeted the rent and wiring under other costs. The records released so far leave the ordering deadline unresolved.",
    "sourceIds": [
      "inv-ohio-grant",
      "inv-emergency"
    ],
    "aliases": [
      "2024-ST-VCR-V391",
      "G332410",
      "V391",
      "Flock grant"
    ],
    "x": 5530,
    "y": -205
  },
  {
    "id": "police-directive-1108",
    "name": "Columbus Police Directive 11.08",
    "category": "initiative",
    "role": "Sensor review and access rules",
    "description": "The directive requires a Sensor Technology Impact Report when staff request a new system. The city’s public Axon file does not include that report.",
    "sourceIds": [
      "inv-after-flock"
    ],
    "aliases": [
      "Directive 11.08",
      "Sensor Technology Impact Report"
    ],
    "x": 5745,
    "y": -205
  },
  {
    "id": "george-speaks",
    "name": "George Speaks",
    "category": "person",
    "role": "Columbus deputy public safety director",
    "description": "Speaks answered questions about who could use police camera data and when the city would remove Flock cameras.",
    "sourceIds": [
      "inv-council-dec14",
      "inv-after-flock"
    ],
    "x": 5960,
    "y": -205
  },
  {
    "id": "kat-finneran",
    "name": "Kat Finneran",
    "category": "person",
    "role": "614 ICE Watch organizer",
    "description": "Finneran asked City Council to delay the camera integration portion of the Axon package.",
    "sourceIds": [
      "inv-ice-watch",
      "inv-council-dec14",
      "inv-after-flock"
    ],
    "x": 6175,
    "y": -205
  },
  {
    "id": "liliana-baiman",
    "name": "Liliana Baiman",
    "category": "person",
    "role": "614 ICE Watch organizer",
    "description": "Baiman described why residents concerned about immigration enforcement organized around camera access.",
    "sourceIds": [
      "inv-plate-use"
    ],
    "x": 6390,
    "y": -205
  },
  {
    "id": "vaughn-roland",
    "name": "Vaughn Roland",
    "category": "person",
    "role": "Flock government affairs representative",
    "description": "Roland spoke about oversight at a Columbus hearing and explained Flock’s position on Ohio House Bill 725.",
    "sourceIds": [
      "inv-hearing",
      "policy-flock-hb725"
    ],
    "x": 6605,
    "y": -205
  },
  {
    "id": "gary-daniels",
    "name": "Gary Daniels",
    "category": "person",
    "role": "ACLU of Ohio legislative director",
    "description": "Daniels advocated ending the city’s Flock agreement and submitted testimony on the state plate-reader bill.",
    "sourceIds": [
      "inv-hearing",
      "policy-aclu-hb725"
    ],
    "x": 6820,
    "y": -205
  },
  {
    "id": "tim-myers",
    "name": "Tim Myers",
    "category": "person",
    "role": "Columbus deputy police chief",
    "description": "Myers told Council that grants had paid for the readers and that continuing the program would require city money.",
    "sourceIds": [
      "inv-hearing"
    ],
    "x": 7035,
    "y": -205
  },
  {
    "id": "elaine-bryant",
    "name": "Elaine Bryant",
    "category": "person",
    "role": "Columbus police chief",
    "description": "Bryant discussed the department’s review of officer searches of the Flock system.",
    "sourceIds": [
      "inv-flock-pause",
      "inv-hearing"
    ],
    "x": 7250,
    "y": -205
  },
  {
    "id": "brian-steel",
    "name": "Brian Steel",
    "category": "person",
    "role": "Columbus police union president",
    "description": "Steel urged the city to keep access to plate-reading technology during the debate over the Flock pause.",
    "sourceIds": [
      "inv-flock-pause"
    ],
    "x": 7465,
    "y": -205
  },
  {
    "id": "shannon-moore",
    "name": "Shannon Moore",
    "category": "person",
    "role": "Axon community impact manager",
    "description": "The National League of Cities listed Moore on Axon’s team for the body-camera outreach project.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "x": 7680,
    "y": -205
  },
  {
    "id": "julie-williams",
    "name": "Julie Williams",
    "category": "person",
    "role": "Columbus police lieutenant",
    "description": "Williams handled the state grant application and explained delays in choosing camera sites to state grant officials.",
    "sourceIds": [
      "inv-emergency"
    ],
    "x": 7895,
    "y": -205
  },
  {
    "id": "ryan-gies",
    "name": "Ryan Gies",
    "category": "person",
    "role": "Ohio criminal justice grant official",
    "description": "Gies told police which budget category to use for rented cameras and which to use for purchases.",
    "sourceIds": [
      "inv-emergency"
    ],
    "x": 5100,
    "y": 0
  },
  {
    "id": "emmanuel-remy",
    "name": "Emmanuel Remy",
    "category": "politician",
    "role": "Columbus council member at the recorded vote",
    "description": "Remy moved the 2024 Flock lease and the 2026 Axon expansion. He also worked with Axon on body-camera outreach through the National League of Cities.",
    "sourceIds": [
      "inv-vote-642759",
      "inv-vote-649370",
      "inv-after-flock"
    ],
    "aliases": [
      "Emmanuel V. Remy"
    ],
    "party": "Not listed",
    "x": 5315,
    "y": 0
  },
  {
    "id": "christopher-wyche",
    "name": "Christopher Wyche",
    "category": "politician",
    "role": "Columbus council member at the recorded vote",
    "description": "Wyche seconded the five-year Axon package and moved approval of the lead service line management contract.",
    "sourceIds": [
      "inv-vote-642759",
      "inv-vote-649370",
      "inv-vote-647097"
    ],
    "party": "Not listed",
    "x": 5530,
    "y": 0
  },
  {
    "id": "nancy-day-achauer",
    "name": "Nancy Day-Achauer",
    "category": "politician",
    "role": "Columbus council member at the recorded vote",
    "description": "Day-Achauer voted on the Axon package and seconded the lead service line management award.",
    "sourceIds": [
      "inv-vote-642759",
      "inv-vote-649370",
      "inv-vote-647097"
    ],
    "party": "Not listed",
    "x": 5745,
    "y": 0
  },
  {
    "id": "lourdes-barroso-de-padilla",
    "name": "Lourdes Barroso de Padilla",
    "category": "politician",
    "role": "Columbus council member at the recorded vote",
    "description": "During the Axon debate, Barroso de Padilla asked where camera information would be stored and who could see it.",
    "sourceIds": [
      "inv-vote-642759",
      "inv-vote-649370",
      "inv-after-flock"
    ],
    "aliases": [
      "Lourdes Barroso De Padilla"
    ],
    "party": "Not listed",
    "x": 5960,
    "y": 0
  },
  {
    "id": "melissa-green",
    "name": "Melissa Green",
    "category": "politician",
    "role": "Columbus council member at the recorded vote",
    "description": "Green questioned Public Safety officials about sharing police information beyond the city system.",
    "sourceIds": [
      "inv-vote-642759",
      "inv-vote-649370",
      "inv-after-flock"
    ],
    "party": "Not listed",
    "x": 6175,
    "y": 0
  },
  {
    "id": "tiara-ross",
    "name": "Tiara Ross",
    "category": "politician",
    "role": "Columbus council member at the recorded vote",
    "description": "Ross served as vice chair of Council’s Public Safety Committee and voted on the Axon package. Her campaign disclosed a contribution from Flock’s city lobbyist.",
    "sourceIds": [
      "inv-vote-642759",
      "inv-vote-649370",
      "inv-after-flock"
    ],
    "party": "Not listed",
    "x": 6390,
    "y": 0
  },
  {
    "id": "elizabeth-brown",
    "name": "Elizabeth Brown",
    "category": "politician",
    "role": "Columbus council member at the recorded vote",
    "description": "Brown seconded the Hartman Farm abatement and later explained the questions she raised about its cost.",
    "sourceIds": [
      "inv-vote-573276",
      "inv-hartman-roll-call",
      "inv-hartman"
    ],
    "party": "Not listed",
    "x": 6605,
    "y": 0
  },
  {
    "id": "shayla-favor",
    "name": "Shayla Favor",
    "category": "politician",
    "role": "Columbus council member at the recorded vote",
    "description": "Favor cast the only vote against the 2021 Hartman Farm tax exemption.",
    "sourceIds": [
      "inv-vote-600012",
      "inv-vote-616397",
      "inv-hartman-roll-call",
      "inv-hartman"
    ],
    "party": "Not listed",
    "x": 6820,
    "y": 0
  },
  {
    "id": "otto-beatty-iii",
    "name": "Otto Beatty III",
    "category": "politician",
    "role": "Columbus council member at the recorded vote",
    "description": "The Council roll call lists Beatty on the vote for 1510-2025 on June 23, 2025.",
    "sourceIds": [
      "inv-vote-625032"
    ],
    "party": "Not listed",
    "x": 7035,
    "y": 0
  },
  {
    "id": "priscilla-tyson",
    "name": "Priscilla Tyson",
    "category": "politician",
    "role": "Columbus council member at the recorded vote",
    "description": "Tyson was one of six council members to approve the 2021 Hartman Farm agreement.",
    "sourceIds": [
      "inv-hartman-roll-call",
      "inv-hartman"
    ],
    "party": "Not listed",
    "x": 7250,
    "y": 0
  },
  {
    "id": "columbus-0457-2022",
    "name": "Axon camera purchasing agreement",
    "category": "case",
    "role": "Columbus City Council · 0457-2022",
    "description": "Police equipment purchasing option. Council voted on March 28, 2022. The roll call identifies the members who took part.",
    "sourceIds": [
      "inv-axon-0457",
      "inv-vote-573276"
    ],
    "aliases": [
      "0457-2022",
      "Ordinance 0457-2022"
    ],
    "x": 7465,
    "y": 0
  },
  {
    "id": "columbus-3173-2023",
    "name": "Insight plate-reader lease",
    "category": "case",
    "role": "Columbus City Council · 3173-2023",
    "description": "Reseller for the first camera lease. Council voted on November 20, 2023. The roll call identifies the members who took part.",
    "sourceIds": [
      "inv-insight-3173",
      "inv-vote-600012"
    ],
    "aliases": [
      "3173-2023",
      "Ordinance 3173-2023"
    ],
    "x": 7680,
    "y": 0
  },
  {
    "id": "columbus-3181-2024",
    "name": "Flock’s 38-reader lease",
    "category": "case",
    "role": "Columbus City Council · 3181-2024",
    "description": "Direct lease and bidding waiver. Council voted on December 9, 2024. The roll call identifies the members who took part.",
    "sourceIds": [
      "flock-contract-2024",
      "inv-vote-616397"
    ],
    "aliases": [
      "3181-2024",
      "Ordinance 3181-2024"
    ],
    "x": 7895,
    "y": 0
  },
  {
    "id": "columbus-1510-2025",
    "name": "ForceMetrics trial",
    "category": "case",
    "role": "Columbus City Council · 1510-2025",
    "description": "Free one-year software trial. Council voted on June 23, 2025. The roll call identifies the members who took part.",
    "sourceIds": [
      "forcemetrics-trial-2025",
      "inv-vote-625032"
    ],
    "aliases": [
      "1510-2025",
      "Ordinance 1510-2025"
    ],
    "x": 5100,
    "y": 205
  },
  {
    "id": "columbus-1499-2026",
    "name": "Vigilant plate reader subscriptions",
    "category": "case",
    "role": "Columbus City Council · 1499-2026",
    "description": "Commercial data subscriptions. Council voted on June 1, 2026. The roll call identifies the members who took part.",
    "sourceIds": [
      "vigilant-contract-2026",
      "inv-vote-641516"
    ],
    "aliases": [
      "1499-2026",
      "Ordinance 1499-2026"
    ],
    "x": 5315,
    "y": 205
  },
  {
    "id": "columbus-1759-2026",
    "name": "Axon equipment and support",
    "category": "case",
    "role": "Columbus City Council · 1759-2026",
    "description": "Lease, maintenance and software. Council voted on June 22, 2026. The roll call identifies the members who took part.",
    "sourceIds": [
      "inv-axon-1759",
      "inv-vote-642759"
    ],
    "aliases": [
      "1759-2026",
      "Ordinance 1759-2026"
    ],
    "x": 5530,
    "y": 205
  },
  {
    "id": "columbus-3360-2026",
    "name": "Axon and Fusus package",
    "category": "case",
    "role": "Columbus City Council · 3360-2026",
    "description": "Five-year expansion with annual appropriations. Council voted on December 14, 2026. The roll call identifies the members who took part.",
    "sourceIds": [
      "inv-axon-3360",
      "inv-vote-649370"
    ],
    "aliases": [
      "3360-2026",
      "Ordinance 3360-2026"
    ],
    "x": 5745,
    "y": 205
  },
  {
    "id": "jeffrey-carter",
    "name": "Jeffrey Carter",
    "category": "person",
    "role": "Legislative aide on the Capstone roster",
    "description": "Jeffrey Carter represented Emmanuel Remy on the team listed for the body-camera outreach project.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "x": 5960,
    "y": 205
  },
  {
    "id": "lucy-frank",
    "name": "Lucy Frank",
    "category": "person",
    "role": "Legislative aide on the Capstone roster",
    "description": "Lucy Frank represented Emmanuel Remy on the team listed for the body-camera outreach project.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "x": 6175,
    "y": 205
  },
  {
    "id": "sandra-lopez",
    "name": "Sandra López",
    "category": "person",
    "role": "Community engagement legislative advisor on the Capstone roster",
    "description": "Sandra López represented Columbus City Council on the team listed for the body-camera outreach project.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "x": 6390,
    "y": 205
  },
  {
    "id": "zaida-jenkins",
    "name": "Zaida Jenkins",
    "category": "person",
    "role": "Legislative intern on the Capstone roster",
    "description": "Zaida Jenkins represented Columbus City Council on the team listed for the body-camera outreach project.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "x": 6605,
    "y": 205
  },
  {
    "id": "regina-holloway",
    "name": "Regina Holloway",
    "category": "person",
    "role": "Global community impact vice president on the Capstone roster",
    "description": "Regina Holloway represented Axon Enterprise on the team listed for the body-camera outreach project.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "x": 6820,
    "y": 205
  },
  {
    "id": "ian-leslie",
    "name": "Ian Leslie",
    "category": "person",
    "role": "Global community impact manager on the Capstone roster",
    "description": "Ian Leslie represented Axon Enterprise on the team listed for the body-camera outreach project.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "x": 7035,
    "y": 205
  },
  {
    "id": "kayla-crawford",
    "name": "Kayla Crawford",
    "category": "person",
    "role": "Global community impact coordinator on the Capstone roster",
    "description": "Kayla Crawford represented Axon Enterprise on the team listed for the body-camera outreach project.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "x": 7250,
    "y": 205
  },
  {
    "id": "evan-bates",
    "name": "Evan Bates",
    "category": "person",
    "role": "Sales engineer on the Capstone roster",
    "description": "Evan Bates represented Axon Enterprise on the team listed for the body-camera outreach project.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "x": 7465,
    "y": 205
  },
  {
    "id": "diana-chen",
    "name": "Diana Chen",
    "category": "person",
    "role": "Chief of staff on the Capstone roster",
    "description": "Diana Chen represented Axon Enterprise on the team listed for the body-camera outreach project.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "x": 7680,
    "y": 205
  },
  {
    "id": "columbus-development",
    "name": "Columbus Department of Development",
    "category": "institution",
    "role": "City department",
    "description": "Development handled the Short North garage reimbursement agreement and sought authority to acquire the East Broad campus.",
    "sourceIds": [
      "inv-ord-2455-2025",
      "inv-ord-3431-2026"
    ],
    "x": 7895,
    "y": 205
  },
  {
    "id": "public-safety-campus",
    "name": "Columbus Public Safety Campus",
    "category": "initiative",
    "role": "Real Time Crime Center and operations campus",
    "description": "Columbus selected an architect, a construction manager and an owner’s representative. In December 2026, Council authorized a separate East Broad property acquisition.",
    "sourceIds": [
      "inv-campus-design",
      "inv-ord-2111-2025",
      "inv-ord-3431-2026"
    ],
    "aliases": [
      "Real Time Crime Center",
      "Public Safety Operations Campus",
      "safety campus",
      "RTCC"
    ],
    "x": 5100,
    "y": 410
  },
  {
    "id": "state-auto-campus",
    "name": "State Auto campus",
    "category": "initiative",
    "role": "518–540 East Broad Street",
    "description": "Council authorized up to $20 million in acquisition costs for this site, subject to bond proceeds.",
    "sourceIds": [
      "inv-ord-3431-2026"
    ],
    "aliases": [
      "East Broad Street campus",
      "State Auto"
    ],
    "x": 5315,
    "y": 410
  },
  {
    "id": "state-auto-mutual",
    "name": "State Automobile Mutual Insurance Company",
    "category": "corporation",
    "role": "Seller named in the city authorization",
    "description": "The December ordinance names this company as the owner from whom the city could acquire the East Broad site.",
    "sourceIds": [
      "inv-ord-3431-2026"
    ],
    "aliases": [
      "State Auto"
    ],
    "x": 5530,
    "y": 410
  },
  {
    "id": "aecom-technical",
    "name": "AECOM Technical Services, Inc.",
    "category": "corporation",
    "role": "Water and sewer engineering contractor",
    "description": "Columbus lists this AECOM subsidiary as vendor 010897 on the lead service line contract. The city maintains a separate campus vendor account.",
    "sourceIds": [
      "inv-aecom-subsidiaries",
      "inv-ord-2586-2026"
    ],
    "aliases": [
      "AECOM Technical Services",
      "010897"
    ],
    "x": 5745,
    "y": 410
  },
  {
    "id": "aecom-ohio",
    "name": "AECOM Services of Ohio Inc.",
    "category": "corporation",
    "role": "Campus design payee",
    "description": "The city’s ledger uses this name for vendor 034998 on the public safety campus. The legislation describes the architect as AECOM.",
    "sourceIds": [
      "inv-campus-design",
      "inv-ord-0284-2025",
      "inv-ledger-vendortransactions-2026",
      "inv-ledger-vendortransactions-2024"
    ],
    "aliases": [
      "AECOM Services of Ohio",
      "034998",
      "PO420234"
    ],
    "x": 5960,
    "y": 410
  },
  {
    "id": "pizzuti-management",
    "name": "Pizzuti Management LLC",
    "category": "corporation",
    "role": "Public safety campus payee",
    "description": "The city paid this vendor on PO551303. Pizzuti Solutions had received the earlier payments on PO526789.",
    "sourceIds": [
      "inv-ledger-vendortransactions-2026",
      "inv-ledger-purchaseorderlinesexpanded-2026"
    ],
    "aliases": [
      "PO551303"
    ],
    "x": 6175,
    "y": 410
  },
  {
    "id": "pizzuti-short-north",
    "name": "Pizzuti Short North LLC",
    "category": "corporation",
    "role": "Developer named in the TIF agreement",
    "description": "This is the party named in the reimbursement agreement for the Joseph parking garage. The city’s payment account carries the name Pizzuti Short North Holdings LLC.",
    "sourceIds": [
      "inv-ord-2455-2025",
      "inv-ledger-vendortransactions-2025"
    ],
    "x": 6390,
    "y": 410
  },
  {
    "id": "pizzuti-short-north-holdings",
    "name": "Pizzuti Short North Holdings LLC",
    "category": "corporation",
    "role": "City ledger payee",
    "description": "The city posted $6,360,532.32 to this vendor on October 15, 2025. The council authorization identifies a different legal name for the developer.",
    "sourceIds": [
      "inv-ord-2455-2025",
      "inv-ledger-vendortransactions-2025"
    ],
    "aliases": [
      "Short North Holdings",
      "SNTIFPIZ25F",
      "APPY141848548",
      "APIN111407241"
    ],
    "x": 6605,
    "y": 410
  },
  {
    "id": "joseph-garage",
    "name": "Joseph parking garage",
    "category": "initiative",
    "role": "Short North public parking agreement",
    "description": "The city described 313 spaces for public use over 25 years. Its 2025 amendment authorized a payoff using tax increment financing revenue.",
    "sourceIds": [
      "inv-garage-2012",
      "inv-ord-2455-2025"
    ],
    "aliases": [
      "Joseph garage",
      "Short North garage",
      "Le Méridien Joseph",
      "SNTIFPIZ25F"
    ],
    "x": 6820,
    "y": 410
  },
  {
    "id": "ac-humko-tif",
    "name": "AC Humko II TIF",
    "category": "initiative",
    "role": "Tax increment financing fund",
    "description": "The city charged part of the Joseph garage reimbursement to the AC Humko II fund. The accounting ledger identifies its share of the single payment.",
    "sourceIds": [
      "inv-ord-2455-2025",
      "inv-ledger-expenseledgertransactions-2025"
    ],
    "x": 7035,
    "y": 410
  },
  {
    "id": "short-north-tif",
    "name": "Short North TIF",
    "category": "initiative",
    "role": "Tax increment financing fund",
    "description": "The city charged part of the Joseph garage reimbursement to the Short North fund. The accounting ledger identifies its share of the single payment.",
    "sourceIds": [
      "inv-ord-2455-2025",
      "inv-ledger-expenseledgertransactions-2025"
    ],
    "x": 7250,
    "y": 410
  },
  {
    "id": "lead-lines",
    "name": "Lead service line replacements",
    "category": "initiative",
    "role": "Columbus Water & Power program",
    "description": "The city received six proposals for program management. AECOM Technical Services won the recommendation for the first $10 million phase.",
    "sourceIds": [
      "inv-ord-2586-2026",
      "inv-aecom-utilization"
    ],
    "aliases": [
      "Lead pipes",
      "Lead service lines",
      "690236-110004",
      "OWDA 12209",
      "CIP 690236-110004"
    ],
    "x": 7465,
    "y": 410
  },
  {
    "id": "owda",
    "name": "Ohio Water Development Authority",
    "category": "institution",
    "role": "Water infrastructure lender",
    "description": "The authority lends money to local governments for drinking water and wastewater projects, including Columbus’s lead line program.",
    "sourceIds": [
      "inv-owda-october"
    ],
    "aliases": [
      "OWDA"
    ],
    "x": 7680,
    "y": 410
  },
  {
    "id": "kristen-atha",
    "name": "Kristen Atha",
    "category": "person",
    "role": "Columbus utilities director and incoming COTA CEO",
    "description": "Atha worked in AECOM’s water business before becoming Columbus utilities director in 2022. COTA’s board chose her to succeed Monica Téllez-Fowler on January 2, 2027.",
    "sourceIds": [
      "inv-atha-bio",
      "inv-cota-atha"
    ],
    "x": 7895,
    "y": 410
  },
  {
    "id": "sean-mentel",
    "name": "Sean Mentel",
    "category": "person",
    "role": "COTA board chair",
    "description": "Columbus appointed Mentel to the transit board. Trustees elected him chair in May 2025 and again in May 2026.",
    "sourceIds": [
      "inv-cota-board",
      "inv-cota-mentel",
      "inv-cota-election-2026"
    ],
    "x": 5100,
    "y": 615
  },
  {
    "id": "stephen-sayre",
    "name": "Stephen Sayre",
    "category": "person",
    "role": "COTA trustee and deputy chief of staff",
    "description": "Council appointed Sayre to represent Columbus on the transit board in his role in the mayor’s office.",
    "sourceIds": [
      "inv-cota-board",
      "inv-ord-a0088-2025"
    ],
    "x": 5315,
    "y": 615
  },
  {
    "id": "lori-elmore",
    "name": "Lori Elmore",
    "category": "person",
    "role": "COTA trustee at the January 2025 meeting",
    "description": "Elmore seconded the consent motion that included additional authority for West Broad transit design work.",
    "sourceIds": [
      "inv-cota-west-broad"
    ],
    "x": 5530,
    "y": 615
  },
  {
    "id": "kmcy",
    "name": "Kooperman Mentel Crossley & Yaross",
    "category": "corporation",
    "role": "Columbus law firm",
    "description": "COTA’s roster identifies Sean Mentel as a partner. Campaign schedules list the firm as an employer of contributors.",
    "sourceIds": [
      "inv-cota-board"
    ],
    "aliases": [
      "KMCY",
      "Kooperman Mentel Crossley and Yaross"
    ],
    "x": 5745,
    "y": 615
  },
  {
    "id": "west-broad-transit",
    "name": "West Broad Street rapid transit",
    "category": "initiative",
    "role": "LinkUS high-capacity transit corridor",
    "description": "COTA’s January 2025 minutes record authority for additional design and construction support by AECOM. A September 2026 agenda listed another proposed increase.",
    "sourceIds": [
      "inv-cota-west-broad",
      "inv-cota-september"
    ],
    "aliases": [
      "West Broad BRT",
      "West Broad Street High-Capacity Transit Corridor",
      "2025-05",
      "2026-120"
    ],
    "x": 5960,
    "y": 615
  },
  {
    "id": "columbus-3369-2022",
    "name": "Jermain Drive water lines",
    "category": "case",
    "role": "Columbus City Council · 3369-2022",
    "description": "Council approved this measure on January 9, 2023. It was part of the consent agenda.",
    "sourceIds": [
      "inv-ord-3369-2022",
      "inv-vote-585749"
    ],
    "aliases": [
      "3369-2022",
      "Ordinance 3369-2022"
    ],
    "x": 6175,
    "y": 615
  },
  {
    "id": "columbus-0093-2023",
    "name": "Water distribution controls",
    "category": "case",
    "role": "Columbus City Council · 0093-2023",
    "description": "Council approved this measure on January 30, 2023. It was part of the consent agenda.",
    "sourceIds": [
      "inv-ord-0093-2023",
      "inv-vote-586090"
    ],
    "aliases": [
      "0093-2023",
      "Ordinance 0093-2023"
    ],
    "x": 6390,
    "y": 615
  },
  {
    "id": "columbus-a0111-2023",
    "name": "Mentel’s COTA reappointment",
    "category": "case",
    "role": "Columbus City Council · A0111-2023",
    "description": "Council approved this measure on April 17, 2023. It was part of the consent agenda.",
    "sourceIds": [
      "inv-ord-a0111-2023",
      "inv-vote-590196"
    ],
    "aliases": [
      "A0111-2023",
      "Ordinance A0111-2023"
    ],
    "x": 6605,
    "y": 615
  },
  {
    "id": "columbus-1176-2023",
    "name": "Construction management II",
    "category": "case",
    "role": "Columbus City Council · 1176-2023",
    "description": "Council approved this measure on May 22, 2023. It was part of the consent agenda.",
    "sourceIds": [
      "inv-ord-1176-2023",
      "inv-vote-591931"
    ],
    "aliases": [
      "1176-2023",
      "Ordinance 1176-2023"
    ],
    "x": 6820,
    "y": 615
  },
  {
    "id": "columbus-1774-2023",
    "name": "Wilson Avenue water lines",
    "category": "case",
    "role": "Columbus City Council · 1774-2023",
    "description": "Council approved this measure on June 26, 2023. It was part of the consent agenda.",
    "sourceIds": [
      "inv-ord-1774-2023",
      "inv-vote-593654"
    ],
    "aliases": [
      "1774-2023",
      "Ordinance 1774-2023"
    ],
    "x": 7035,
    "y": 615
  },
  {
    "id": "columbus-2669-2023",
    "name": "Public safety campus design",
    "category": "case",
    "role": "Columbus City Council · 2669-2023",
    "description": "Council approved this measure on October 16, 2023. The city recorded a separate vote.",
    "sourceIds": [
      "inv-campus-design",
      "inv-vote-598064"
    ],
    "aliases": [
      "2669-2023",
      "Ordinance 2669-2023"
    ],
    "x": 7250,
    "y": 615
  },
  {
    "id": "columbus-1066-2024",
    "name": "Water controls upgrade",
    "category": "case",
    "role": "Columbus City Council · 1066-2024",
    "description": "Council approved this measure on May 13, 2024. The city recorded a separate vote.",
    "sourceIds": [
      "inv-ord-1066-2024",
      "inv-vote-607253"
    ],
    "aliases": [
      "1066-2024",
      "Ordinance 1066-2024"
    ],
    "x": 7465,
    "y": 615
  },
  {
    "id": "columbus-1550-2024",
    "name": "Campus construction management",
    "category": "case",
    "role": "Columbus City Council · 1550-2024",
    "description": "Council approved this measure on June 24, 2024. It was part of the consent agenda.",
    "sourceIds": [
      "inv-ord-1550-2024",
      "inv-vote-609283"
    ],
    "aliases": [
      "1550-2024",
      "Ordinance 1550-2024"
    ],
    "x": 7680,
    "y": 615
  },
  {
    "id": "columbus-3112-2024",
    "name": "Sanitary pump station 13",
    "category": "case",
    "role": "Columbus City Council · 3112-2024",
    "description": "Council approved this measure on December 16, 2024. It was part of the consent agenda.",
    "sourceIds": [
      "inv-ord-3112-2024",
      "inv-vote-616671"
    ],
    "aliases": [
      "3112-2024",
      "Ordinance 3112-2024"
    ],
    "x": 7895,
    "y": 615
  },
  {
    "id": "columbus-0284-2025",
    "name": "Public safety campus redesign",
    "category": "case",
    "role": "Columbus City Council · 0284-2025",
    "description": "Council approved this measure on March 3, 2025. The city recorded a separate vote.",
    "sourceIds": [
      "inv-ord-0284-2025",
      "inv-vote-619578"
    ],
    "aliases": [
      "0284-2025",
      "Ordinance 0284-2025"
    ],
    "x": 5100,
    "y": 820
  },
  {
    "id": "columbus-0432-2025",
    "name": "Beechwood Road water lines",
    "category": "case",
    "role": "Columbus City Council · 0432-2025",
    "description": "Council approved this measure on March 24, 2025. It was part of the consent agenda.",
    "sourceIds": [
      "inv-ord-0432-2025",
      "inv-vote-620772"
    ],
    "aliases": [
      "0432-2025",
      "Ordinance 0432-2025"
    ],
    "x": 5315,
    "y": 820
  },
  {
    "id": "columbus-a0088-2025",
    "name": "Sayre’s COTA appointment",
    "category": "case",
    "role": "Columbus City Council · A0088-2025",
    "description": "Council approved this measure on April 28, 2025. It was part of the consent agenda.",
    "sourceIds": [
      "inv-ord-a0088-2025",
      "inv-vote-622521"
    ],
    "aliases": [
      "A0088-2025",
      "Ordinance A0088-2025"
    ],
    "x": 5530,
    "y": 820
  },
  {
    "id": "columbus-1139-2025",
    "name": "Three Creeks relief tunnel",
    "category": "case",
    "role": "Columbus City Council · 1139-2025",
    "description": "Council approved this measure on June 2, 2025. The city recorded a separate vote.",
    "sourceIds": [
      "inv-ord-1139-2025",
      "inv-vote-624145"
    ],
    "aliases": [
      "1139-2025",
      "Ordinance 1139-2025"
    ],
    "x": 5745,
    "y": 820
  },
  {
    "id": "columbus-2111-2025",
    "name": "Campus owner representation",
    "category": "case",
    "role": "Columbus City Council · 2111-2025",
    "description": "Council approved this measure on July 28, 2025. The city recorded a separate vote.",
    "sourceIds": [
      "inv-ord-2111-2025",
      "inv-vote-626892"
    ],
    "aliases": [
      "2111-2025",
      "Ordinance 2111-2025"
    ],
    "x": 5960,
    "y": 820
  },
  {
    "id": "columbus-2455-2025",
    "name": "Joseph garage reimbursement",
    "category": "case",
    "role": "Columbus City Council · 2455-2025",
    "description": "Council approved this measure on September 29, 2025. It was part of the consent agenda.",
    "sourceIds": [
      "inv-ord-2455-2025",
      "inv-vote-628880"
    ],
    "aliases": [
      "2455-2025",
      "Ordinance 2455-2025"
    ],
    "x": 6175,
    "y": 820
  },
  {
    "id": "columbus-1669-2026",
    "name": "Water distribution SCADA modification",
    "category": "case",
    "role": "Columbus City Council · 1669-2026",
    "description": "Council approved this measure on June 29, 2026. It was part of the consent agenda.",
    "sourceIds": [
      "inv-ord-1669-2026",
      "inv-vote-643065"
    ],
    "aliases": [
      "1669-2026",
      "Ordinance 1669-2026"
    ],
    "x": 6390,
    "y": 820
  },
  {
    "id": "columbus-2586-2026",
    "name": "Lead service line management",
    "category": "case",
    "role": "Columbus City Council · 2586-2026",
    "description": "Council approved this measure on October 26, 2026. The city recorded a separate vote.",
    "sourceIds": [
      "inv-ord-2586-2026",
      "inv-vote-647097"
    ],
    "aliases": [
      "2586-2026",
      "Ordinance 2586-2026"
    ],
    "x": 6605,
    "y": 820
  },
  {
    "id": "columbus-3071-2026",
    "name": "Remote terminal unit replacement",
    "category": "case",
    "role": "Columbus City Council · 3071-2026",
    "description": "Council approved this measure on November 23, 2026. The city recorded a separate vote.",
    "sourceIds": [
      "inv-ord-3071-2026",
      "inv-vote-648413"
    ],
    "aliases": [
      "3071-2026",
      "Ordinance 3071-2026"
    ],
    "x": 6820,
    "y": 820
  },
  {
    "id": "columbus-3431-2026",
    "name": "State Auto campus acquisition",
    "category": "case",
    "role": "Columbus City Council · 3431-2026",
    "description": "Council approved this measure on December 14, 2026. The city recorded a separate vote.",
    "sourceIds": [
      "inv-ord-3431-2026",
      "inv-vote-649390"
    ],
    "aliases": [
      "3431-2026",
      "Ordinance 3431-2026"
    ],
    "x": 7035,
    "y": 820
  },
  {
    "id": "hazen-sawyer",
    "name": "Hazen and Sawyer",
    "category": "corporation",
    "role": "Proposed lead line subcontractor",
    "description": "Hazen and Sawyer appears in the city’s utilization schedule for data integration and permitting.",
    "sourceIds": [
      "inv-aecom-utilization"
    ],
    "x": 7250,
    "y": 820
  },
  {
    "id": "stantec",
    "name": "Stantec",
    "category": "corporation",
    "role": "Proposed lead line subcontractor",
    "description": "Stantec appears in the city’s utilization schedule for gis and staffing support.",
    "sourceIds": [
      "inv-aecom-utilization"
    ],
    "x": 7465,
    "y": 820
  },
  {
    "id": "gpd-group",
    "name": "GPD Group",
    "category": "corporation",
    "role": "Proposed lead line subcontractor",
    "description": "GPD Group appears in the city’s utilization schedule for data and contract documents.",
    "sourceIds": [
      "inv-aecom-utilization"
    ],
    "x": 7680,
    "y": 820
  },
  {
    "id": "coldwater-consulting",
    "name": "Coldwater Consulting LLC",
    "category": "corporation",
    "role": "Proposed lead line subcontractor",
    "description": "Coldwater Consulting LLC appears in the city’s utilization schedule for environmental support.",
    "sourceIds": [
      "inv-aecom-utilization"
    ],
    "x": 7895,
    "y": 820
  },
  {
    "id": "murphyepson",
    "name": "MurphyEpson",
    "category": "corporation",
    "role": "Proposed lead line subcontractor",
    "description": "MurphyEpson appears in the city’s utilization schedule for public outreach.",
    "sourceIds": [
      "inv-aecom-utilization"
    ],
    "x": 5100,
    "y": 1025
  },
  {
    "id": "dhdc-engineering",
    "name": "DHDC Engineering Consulting Services",
    "category": "corporation",
    "role": "Proposed lead line subcontractor",
    "description": "DHDC Engineering Consulting Services appears in the city’s utilization schedule for subsurface investigation.",
    "sourceIds": [
      "inv-aecom-utilization"
    ],
    "x": 5315,
    "y": 1025
  },
  {
    "id": "architects-design-group",
    "name": "Architects Design Group",
    "category": "corporation",
    "role": "Respondent in a city selection",
    "description": "Architects Design Group submitted a response for public safety campus design. The award file lists the competing firms.",
    "sourceIds": [
      "inv-campus-design"
    ],
    "x": 5530,
    "y": 1025
  },
  {
    "id": "dlz",
    "name": "DLZ",
    "category": "corporation",
    "role": "Respondent in a city selection",
    "description": "DLZ submitted a response for public safety campus design. The award file lists the competing firms.",
    "sourceIds": [
      "inv-campus-design"
    ],
    "x": 5745,
    "y": 1025
  },
  {
    "id": "schooley-caldwell",
    "name": "Schooley Caldwell Associates",
    "category": "corporation",
    "role": "Respondent in a city selection",
    "description": "Schooley Caldwell Associates submitted a response for public safety campus design. The award file lists the competing firms.",
    "sourceIds": [
      "inv-campus-design"
    ],
    "x": 5960,
    "y": 1025
  },
  {
    "id": "bowen-associates",
    "name": "Bowen & Associates",
    "category": "corporation",
    "role": "Respondent in a city selection",
    "description": "Bowen & Associates submitted a response for public safety campus design. The award file lists the competing firms.",
    "sourceIds": [
      "inv-campus-design"
    ],
    "x": 6175,
    "y": 1025
  },
  {
    "id": "barton-smoot-team",
    "name": "Barton-Mallow / Smoot",
    "category": "corporation",
    "role": "Respondent in a city selection",
    "description": "Barton-Mallow / Smoot submitted a response for campus construction management. The award file lists the competing firms.",
    "sourceIds": [
      "inv-ord-1550-2024"
    ],
    "x": 6390,
    "y": 1025
  },
  {
    "id": "gilbane-building",
    "name": "Gilbane Building Co.",
    "category": "corporation",
    "role": "Respondent in a city selection",
    "description": "Gilbane Building Co. submitted a response for campus construction management. The award file lists the competing firms.",
    "sourceIds": [
      "inv-ord-1550-2024"
    ],
    "x": 6605,
    "y": 1025
  },
  {
    "id": "elford",
    "name": "Elford, Inc.",
    "category": "corporation",
    "role": "Respondent in a city selection",
    "description": "Elford, Inc. submitted a response for campus construction management. The award file lists the competing firms.",
    "sourceIds": [
      "inv-ord-1550-2024"
    ],
    "x": 6820,
    "y": 1025
  },
  {
    "id": "athenian-group",
    "name": "Athenian Group LLC",
    "category": "corporation",
    "role": "Respondent in a city selection",
    "description": "Athenian Group LLC submitted a response for campus owner representation. The award file lists the competing firms.",
    "sourceIds": [
      "inv-ord-2111-2025"
    ],
    "x": 7035,
    "y": 1025
  },
  {
    "id": "ljr-core-build",
    "name": "LJR Core Build Group LLC",
    "category": "corporation",
    "role": "Respondent in a city selection",
    "description": "LJR Core Build Group LLC submitted a response for campus owner representation. The award file lists the competing firms.",
    "sourceIds": [
      "inv-ord-2111-2025"
    ],
    "x": 7250,
    "y": 1025
  },
  {
    "id": "jll-americas",
    "name": "Jones Lang LaSalle Americas",
    "category": "corporation",
    "role": "Respondent in a city selection",
    "description": "Jones Lang LaSalle Americas submitted a response for campus owner representation. The award file lists the competing firms.",
    "sourceIds": [
      "inv-ord-2111-2025"
    ],
    "x": 7465,
    "y": 1025
  },
  {
    "id": "concord-addis",
    "name": "Concord Addis, LLC",
    "category": "corporation",
    "role": "Respondent in a city selection",
    "description": "Concord Addis, LLC submitted a response for campus owner representation. The award file lists the competing firms.",
    "sourceIds": [
      "inv-ord-2111-2025"
    ],
    "x": 7680,
    "y": 1025
  },
  {
    "id": "greer-construction",
    "name": "Greer Construction Co.",
    "category": "corporation",
    "role": "Respondent in a city selection",
    "description": "Greer Construction Co. submitted a response for campus owner representation. The award file lists the competing firms.",
    "sourceIds": [
      "inv-ord-2111-2025"
    ],
    "x": 7895,
    "y": 1025
  },
  {
    "id": "cdm-smith",
    "name": "CDM Smith, Inc.",
    "category": "corporation",
    "role": "Respondent in a city selection",
    "description": "CDM Smith, Inc. submitted a response for lead service line management. The award file lists the competing firms.",
    "sourceIds": [
      "inv-ord-2586-2026"
    ],
    "x": 5100,
    "y": 1230
  },
  {
    "id": "black-veatch",
    "name": "Black & Veatch Corporation",
    "category": "corporation",
    "role": "Respondent in a city selection",
    "description": "Black & Veatch Corporation submitted a response for lead service line management. The award file lists the competing firms.",
    "sourceIds": [
      "inv-ord-2586-2026"
    ],
    "x": 5315,
    "y": 1230
  },
  {
    "id": "jacobs-engineering",
    "name": "Jacobs Engineering Group Inc.",
    "category": "corporation",
    "role": "Respondent in a city selection",
    "description": "Jacobs Engineering Group Inc. submitted a response for lead service line management. The award file lists the competing firms.",
    "sourceIds": [
      "inv-ord-2586-2026"
    ],
    "x": 5530,
    "y": 1230
  },
  {
    "id": "arcadis-us",
    "name": "Arcadis US, Inc.",
    "category": "corporation",
    "role": "Respondent in a city selection",
    "description": "Arcadis US, Inc. submitted a response for lead service line management. The award file lists the competing firms.",
    "sourceIds": [
      "inv-ord-2586-2026"
    ],
    "x": 5745,
    "y": 1230
  },
  {
    "id": "geg-genuine",
    "name": "GEG / Genuine LTD.",
    "category": "corporation",
    "role": "Respondent in a city selection",
    "description": "GEG / Genuine LTD. submitted a response for lead service line management. The award file lists the competing firms.",
    "sourceIds": [
      "inv-ord-2586-2026"
    ],
    "x": 5960,
    "y": 1230
  },
  {
    "id": "remington-road",
    "name": "Remington Road Group",
    "category": "corporation",
    "role": "Municipal lobbying and consulting firm",
    "description": "The Columbus register names this firm for Flock’s agent Louis Capobianco. Municipal campaign records also list the firm as a paid consultant.",
    "sourceIds": [
      "inv-city-agents-2026"
    ],
    "x": 6175,
    "y": 1230
  },
  {
    "id": "northway-advisors",
    "name": "Northway Advisors, LLC",
    "category": "corporation",
    "role": "Municipal lobbying firm",
    "description": "The city register lists Brad McLean of Northway Advisors for Motorola on public safety budget matters.",
    "sourceIds": [
      "inv-city-agents-2026"
    ],
    "x": 6390,
    "y": 1230
  },
  {
    "id": "strategic-impact",
    "name": "Strategic Impact Consulting, LLC",
    "category": "corporation",
    "role": "Government affairs firm",
    "description": "Axon’s client record lists this firm for David Koren. His agent entry was non-active when checked.",
    "sourceIds": [
      "inv-city-agents-2026"
    ],
    "x": 6605,
    "y": 1230
  },
  {
    "id": "mccue-advisors",
    "name": "McCue Advisors LLC",
    "category": "corporation",
    "role": "Municipal lobbying firm",
    "description": "George McCue listed this firm in his city registration for Pizzuti Solutions. The reported topic concerned municipal court work.",
    "sourceIds": [
      "inv-city-agents-2026"
    ],
    "x": 6820,
    "y": 1230
  },
  {
    "id": "ice-miller",
    "name": "Ice Miller LLP",
    "category": "corporation",
    "role": "Law and government affairs firm",
    "description": "COTA’s municipal lobbying record identifies Michael Coleman of Ice Miller for LinkUS.",
    "sourceIds": [
      "inv-city-agents-2026"
    ],
    "x": 7035,
    "y": 1230
  },
  {
    "id": "aht",
    "name": "AHT",
    "category": "corporation",
    "role": "Employer on a lobbying registration",
    "description": "The city lists AHT as Ian Labitue’s employer in the COTA client entry.",
    "sourceIds": [
      "inv-city-agents-2026"
    ],
    "x": 7250,
    "y": 1230
  },
  {
    "id": "david-koren",
    "name": "David Koren",
    "category": "person",
    "role": "Columbus legislative agent",
    "description": "David Koren appears in the city’s lobbying register for Axon Enterprise. The city lists public safety and technology equipment. The client was active and the agent entry was non-active when checked.",
    "sourceIds": [
      "inv-city-agents-2026"
    ],
    "x": 7465,
    "y": 1230
  },
  {
    "id": "brad-mclean",
    "name": "Brad McLean",
    "category": "person",
    "role": "Columbus legislative agent",
    "description": "Brad McLean appears in the city’s lobbying register for Motorola Solutions / Vigilant. The city lists activities related to the public safety budget.",
    "sourceIds": [
      "inv-city-agents-2026"
    ],
    "x": 7680,
    "y": 1230
  },
  {
    "id": "michael-coleman",
    "name": "Michael Coleman",
    "category": "person",
    "role": "Columbus legislative agent",
    "description": "Michael Coleman appears in the city’s lobbying register for COTA. The listed topic is LinkUS. The client was active and this agent entry was non-active when checked.",
    "sourceIds": [
      "inv-city-agents-2026"
    ],
    "x": 7895,
    "y": 1230
  },
  {
    "id": "ian-labitue",
    "name": "Ian Labitue",
    "category": "person",
    "role": "Columbus legislative agent",
    "description": "Ian Labitue appears in the city’s lobbying register for COTA. The agent entry was active. The lookup displayed no specific topic.",
    "sourceIds": [
      "inv-city-agents-2026"
    ],
    "x": 5100,
    "y": 1435
  },
  {
    "id": "patrick-harris",
    "name": "Patrick Harris",
    "category": "person",
    "role": "Columbus legislative agent",
    "description": "Patrick Harris appears in the city’s lobbying register for COTA. The registration names COTA as both employer and client.",
    "sourceIds": [
      "inv-city-agents-2026"
    ],
    "x": 5315,
    "y": 1435
  },
  {
    "id": "remy-fund",
    "name": "Emmanuel Remy for Columbus",
    "category": "institution",
    "role": "Columbus campaign committee",
    "description": "Emmanuel Remy for Columbus reported campaign receipts in municipal filings. Each contribution belongs to the campaign account.",
    "sourceIds": [
      "inv-filing-6680",
      "inv-filing-6833",
      "inv-filing-6834"
    ],
    "x": 5530,
    "y": 1435
  },
  {
    "id": "ross-fund",
    "name": "Tiara Ross for the People",
    "category": "institution",
    "role": "Columbus campaign committee",
    "description": "Tiara Ross for the People reported campaign receipts in municipal filings. Each contribution belongs to the campaign account.",
    "sourceIds": [
      "inv-filing-6370"
    ],
    "x": 5745,
    "y": 1435
  },
  {
    "id": "dorans-fund",
    "name": "Friends of Rob Dorans",
    "category": "institution",
    "role": "Columbus campaign committee",
    "description": "Friends of Rob Dorans reported campaign receipts in municipal filings. Each contribution belongs to the campaign account.",
    "sourceIds": [
      "inv-filing-4566",
      "inv-filing-4964",
      "inv-filing-6448"
    ],
    "x": 5960,
    "y": 1435
  },
  {
    "id": "day-achauer-fund",
    "name": "Nancy Day-Achauer for Columbus",
    "category": "institution",
    "role": "Columbus campaign committee",
    "description": "Nancy Day-Achauer for Columbus reported campaign receipts in municipal filings. Each contribution belongs to the campaign account.",
    "sourceIds": [
      "inv-filing-4814",
      "inv-filing-5554",
      "inv-filing-6713"
    ],
    "x": 6175,
    "y": 1435
  },
  {
    "id": "favor-fund",
    "name": "Friends of Favor",
    "category": "institution",
    "role": "Columbus campaign committee",
    "description": "Friends of Favor reported campaign receipts in municipal filings. Each contribution belongs to the campaign account.",
    "sourceIds": [
      "inv-filing-5301"
    ],
    "x": 6390,
    "y": 1435
  },
  {
    "id": "bankston-fund",
    "name": "Friends for Bankston",
    "category": "institution",
    "role": "Columbus campaign committee",
    "description": "Friends for Bankston reported campaign receipts in municipal filings. Each contribution belongs to the campaign account.",
    "sourceIds": [
      "inv-filing-5513",
      "inv-filing-6570"
    ],
    "x": 6605,
    "y": 1435
  },
  {
    "id": "aecom-pac",
    "name": "AECOM PAC",
    "category": "institution",
    "role": "Political committee or reported donor",
    "description": "The Federal Election Commission identifies AECOM as the connected organization for committee C00374447.",
    "sourceIds": [
      "inv-filing-5007",
      "inv-filing-5136",
      "inv-filing-5271",
      "inv-aecom-pac"
    ],
    "aliases": [
      "C00374447"
    ],
    "x": 6820,
    "y": 1435
  },
  {
    "id": "dlz-pac",
    "name": "DLZ Infrastructure Advocacy Ohio PAC",
    "category": "institution",
    "role": "Political committee or reported donor",
    "description": "The city filings use variations of the PAC’s name and the same committee identifier, CP1884.",
    "sourceIds": [
      "inv-filing-4807",
      "inv-filing-5007",
      "inv-filing-5271"
    ],
    "aliases": [
      "CP1884",
      "DLZ Corp Infrastructure Ohio PAC"
    ],
    "x": 7035,
    "y": 1435
  },
  {
    "id": "pizzuti-pac-1263",
    "name": "Pizzuti PAC · OH1263 entry",
    "category": "institution",
    "role": "Political committee or reported donor",
    "description": "Hardin’s October 2023 receipt lists OH1263. Other Pizzuti PAC entries show OH1260. The filing numbers differ, so this receipt stands separately.",
    "sourceIds": [
      "inv-filing-5280"
    ],
    "aliases": [
      "OH1263"
    ],
    "x": 7250,
    "y": 1435
  },
  {
    "id": "fop-education-fund",
    "name": "FOP Political Education Fund",
    "category": "institution",
    "role": "Political committee or reported donor",
    "description": "Remy’s campaign listed this name on a March 2026 contribution. The May schedule used a different name.",
    "sourceIds": [
      "inv-filing-6680"
    ],
    "x": 7465,
    "y": 1435
  },
  {
    "id": "fop-pce",
    "name": "FOP PCE",
    "category": "institution",
    "role": "Political committee or reported donor",
    "description": "Remy’s campaign reported a contribution under this name in May 2026. The March entry uses the name FOP Political Education Fund.",
    "sourceIds": [
      "inv-filing-6833"
    ],
    "x": 7680,
    "y": 1435
  },
  {
    "id": "moving-central-ohio",
    "name": "Moving Central Ohio Forward",
    "category": "institution",
    "role": "Political committee or reported donor",
    "description": "The campaign for the COTA levy transferred funds to Opportunity City PAC in 2025.",
    "sourceIds": [
      "inv-filing-6503"
    ],
    "aliases": [
      "BI1890",
      "COTA levy campaign"
    ],
    "x": 7895,
    "y": 1435
  },
  {
    "id": "opportunity-city-pac",
    "name": "Opportunity City PAC",
    "category": "institution",
    "role": "Political committee or reported donor",
    "description": "Columbus’s bond campaign reported contributions from engineering, construction and transit interests. It also reported consulting expenses.",
    "sourceIds": [
      "inv-filing-6504",
      "inv-filing-6358",
      "inv-filing-6444"
    ],
    "aliases": [
      "Opportunity City",
      "city bond campaign"
    ],
    "x": 5100,
    "y": 1640
  },
  {
    "id": "wsp-usa",
    "name": "WSP USA Inc.",
    "category": "corporation",
    "role": "Bond campaign contributor",
    "description": "Opportunity City PAC reported a $20,000 receipt from WSP USA in October 2025.",
    "sourceIds": [
      "inv-filing-6444"
    ],
    "x": 5315,
    "y": 1640
  },
  {
    "id": "aecom-technology",
    "name": "AECOM Technology Corporation",
    "category": "corporation",
    "role": "Company name on a bond campaign filing",
    "description": "Opportunity City PAC named this contributor in its November 2025 report. The committee recorded the receipt separately from candidate campaigns backed by AECOM PAC.",
    "sourceIds": [
      "inv-filing-6503"
    ],
    "x": 5530,
    "y": 1640
  },
  {
    "id": "brian-kooperman",
    "name": "Brian Kooperman",
    "category": "person",
    "role": "Contributor to Friends for Ginther",
    "description": "The mayor’s campaign listed Brian Kooperman and the contributor’s employer on a fundraising schedule for June 5, 2025.",
    "sourceIds": [
      "inv-filing-6092"
    ],
    "x": 5745,
    "y": 1640
  },
  {
    "id": "matthew-roberts",
    "name": "Matthew Roberts",
    "category": "person",
    "role": "Contributor to Friends for Ginther",
    "description": "The mayor’s campaign listed Matthew Roberts and the contributor’s employer on a fundraising schedule for June 5, 2025.",
    "sourceIds": [
      "inv-filing-6092"
    ],
    "x": 5960,
    "y": 1640
  },
  {
    "id": "ryan-crossley",
    "name": "Ryan Crossley",
    "category": "person",
    "role": "Contributor to Friends for Ginther",
    "description": "The mayor’s campaign listed Ryan Crossley and the contributor’s employer on a fundraising schedule for June 5, 2025.",
    "sourceIds": [
      "inv-filing-6092"
    ],
    "x": 6175,
    "y": 1640
  },
  {
    "id": "todd-yaross",
    "name": "Todd Yaross",
    "category": "person",
    "role": "Contributor to Friends for Ginther",
    "description": "The mayor’s campaign listed Todd Yaross and the contributor’s employer on a fundraising schedule for June 5, 2025.",
    "sourceIds": [
      "inv-filing-6092"
    ],
    "x": 6390,
    "y": 1640
  },
  {
    "id": "ginther-june-event",
    "name": "June 5, 2025 mayoral fundraiser",
    "category": "initiative",
    "role": "Friends for Ginther event",
    "description": "Campaign schedules connect multiple receipts to this event, including checks recorded on later dates. A receipt tied to an event does not establish attendance.",
    "sourceIds": [
      "inv-filing-6092",
      "inv-filing-6378"
    ],
    "aliases": [
      "June 5 fundraiser",
      "Citizens Trust fundraiser"
    ],
    "x": 6605,
    "y": 1640
  },
  {
    "id": "save-grove-city",
    "name": "Save Grove City",
    "category": "institution",
    "role": "Grove City Issue 28 opposition campaign",
    "description": "The committee reported $145,575 in monetary contributions through October 14. Its largest vendor was RedRock Strategies.",
    "sourceIds": [
      "inv-grove-receipts"
    ],
    "x": 6820,
    "y": 1640
  },
  {
    "id": "protect-grove-city",
    "name": "Friends of Protect Grove City",
    "category": "institution",
    "role": "Grove City Issue 28 support campaign",
    "description": "The committee reported $3,549 in cash contributions and $1,537.56 in goods or services.",
    "sourceIds": [
      "inv-protect-grove"
    ],
    "x": 7035,
    "y": 1640
  },
  {
    "id": "trenton-community-alliance",
    "name": "Trenton Community Alliance",
    "category": "institution",
    "role": "Trenton Issue 17 opposition campaign",
    "description": "The committee reported $115,000 in receipts. Four payments to RedRock Strategies accounted for all $50,070.40 of its pre-general spending.",
    "sourceIds": [
      "inv-trenton-receipts"
    ],
    "x": 7250,
    "y": 1640
  },
  {
    "id": "opportunity-bay",
    "name": "Opportunity on the Bay",
    "category": "institution",
    "role": "Oregon Issue 25 opposition campaign",
    "description": "Vantage contributed $250,000 in cash. The amended report also lists donated services and shared office space.",
    "sourceIds": [
      "inv-oregon-amended"
    ],
    "x": 7465,
    "y": 1640
  },
  {
    "id": "building-future-ohio",
    "name": "Building Our Future Ohio",
    "category": "institution",
    "role": "Oregon Issue 25 opposition campaign",
    "description": "Four organizations contributed $85,000. The committee reported $40,000 in advertising costs paid to Thread Marketing.",
    "sourceIds": [
      "inv-oregon-building"
    ],
    "x": 7680,
    "y": 1640
  },
  {
    "id": "agc-ohio",
    "name": "Associated General Contractors of Ohio",
    "category": "institution",
    "role": "Statewide construction association",
    "description": "The statewide association reported contributions in three Ohio campaigns. Its amended Trenton form reports $5,000 and matches the recipient’s schedule.",
    "sourceIds": [
      "inv-grove-receipts",
      "inv-trenton-receipts",
      "inv-agc-amendment",
      "inv-oregon-building"
    ],
    "aliases": [
      "AGC Ohio",
      "AGC of Ohio",
      "AGC"
    ],
    "x": 7895,
    "y": 1640
  },
  {
    "id": "general-contractors-ohio",
    "name": "General Contractors of Ohio",
    "category": "institution",
    "role": "Contributor name on a Franklin County filing",
    "description": "Save Grove City listed $50,000 under this name and a separate $15,000 under Associated General Contractors of Ohio.",
    "sourceIds": [
      "inv-grove-receipts"
    ],
    "x": 5100,
    "y": 1845
  },
  {
    "id": "ohio-contractors-association",
    "name": "Ohio Contractors Association",
    "category": "institution",
    "role": "Construction association",
    "description": "Save Grove City reported $30,000 from this association in its pre-general filing.",
    "sourceIds": [
      "inv-grove-receipts"
    ],
    "x": 5315,
    "y": 1845
  },
  {
    "id": "modern-infrastructure",
    "name": "Modern Infrastructure Alliance Action Fund",
    "category": "institution",
    "role": "Ballot campaign donor",
    "description": "The Trenton committee reported a $10,000 contribution from the fund on September 29.",
    "sourceIds": [
      "inv-trenton-receipts"
    ],
    "x": 5530,
    "y": 1845
  },
  {
    "id": "agc-nwo",
    "name": "Associated General Contractors of NWO, Inc.",
    "category": "institution",
    "role": "Northwest Ohio contributor",
    "description": "Building Our Future Ohio reported $25,000 from this regional group and $15,000 separately from the statewide association.",
    "sourceIds": [
      "inv-oregon-building"
    ],
    "x": 5745,
    "y": 1845
  },
  {
    "id": "midwest-carpenters",
    "name": "Central Midwest Regional Council of Carpenters",
    "category": "institution",
    "role": "Regional building trades council",
    "description": "Building Our Future Ohio credited the council with a $20,000 contribution.",
    "sourceIds": [
      "inv-oregon-building"
    ],
    "x": 5960,
    "y": 1845
  },
  {
    "id": "labor-management-cooperation",
    "name": "Labor Management Cooperation Committee Inc.",
    "category": "institution",
    "role": "Ballot campaign donor",
    "description": "Building Our Future Ohio reported a $25,000 contribution from this committee.",
    "sourceIds": [
      "inv-oregon-building"
    ],
    "x": 6175,
    "y": 1845
  },
  {
    "id": "redrock-strategies",
    "name": "RedRock Strategies",
    "category": "corporation",
    "role": "Mail, advertising and consulting",
    "description": "Two committees in Grove City and Trenton paid the same vendor a combined $100,150.40 across seven pre-general expenditures.",
    "sourceIds": [
      "inv-trenton-receipts",
      "inv-grove-receipts"
    ],
    "aliases": [
      "RedRock",
      "Red Rock Strategies"
    ],
    "x": 6390,
    "y": 1845
  },
  {
    "id": "cygnal",
    "name": "Cygnal",
    "category": "corporation",
    "role": "Political survey vendor",
    "description": "Cygnal appears in Save Grove City’s 2026 pre-general spending schedule for political survey vendor.",
    "sourceIds": [
      "inv-grove-receipts"
    ],
    "x": 6605,
    "y": 1845
  },
  {
    "id": "burges",
    "name": "Burges & Burges Strategists",
    "category": "corporation",
    "role": "Campaign consulting",
    "description": "Burges & Burges Strategists appears in Save Grove City’s 2026 pre-general spending schedule for campaign consulting.",
    "sourceIds": [
      "inv-grove-receipts"
    ],
    "x": 6820,
    "y": 1845
  },
  {
    "id": "patriot-signage",
    "name": "Patriot Signage",
    "category": "corporation",
    "role": "Campaign signage",
    "description": "Patriot Signage appears in Save Grove City’s 2026 pre-general spending schedule for campaign signage.",
    "sourceIds": [
      "inv-grove-receipts"
    ],
    "x": 7035,
    "y": 1845
  },
  {
    "id": "wright-graphic",
    "name": "Wright Graphic Design",
    "category": "corporation",
    "role": "Banner vendor",
    "description": "Wright Graphic Design appears in Save Grove City’s 2026 pre-general spending schedule for banner vendor.",
    "sourceIds": [
      "inv-grove-receipts"
    ],
    "x": 7250,
    "y": 1845
  },
  {
    "id": "vista-print",
    "name": "Vista Print",
    "category": "corporation",
    "role": "Yard sign vendor",
    "description": "Vista Print appears in Friends of Protect Grove City’s 2026 pre-general spending schedule for yard sign vendor.",
    "sourceIds": [
      "inv-protect-grove"
    ],
    "x": 7465,
    "y": 1845
  },
  {
    "id": "staples",
    "name": "Staples",
    "category": "corporation",
    "role": "Campaign banner vendor",
    "description": "Staples appears in Friends of Protect Grove City’s 2026 pre-general spending schedule for campaign banner vendor.",
    "sourceIds": [
      "inv-protect-grove"
    ],
    "x": 7680,
    "y": 1845
  },
  {
    "id": "link-public-affairs",
    "name": "Link Public Affairs",
    "category": "corporation",
    "role": "Campaign advertising vendor",
    "description": "Link Public Affairs appears in Opportunity on the Bay’s 2026 pre-general spending schedule for campaign advertising vendor.",
    "sourceIds": [
      "inv-oregon-amended"
    ],
    "x": 7895,
    "y": 1845
  },
  {
    "id": "thread-marketing",
    "name": "Thread Marketing",
    "category": "corporation",
    "role": "Digital and connected-TV advertising",
    "description": "Thread Marketing appears in Building Our Future Ohio’s 2026 pre-general spending schedule for digital and connected-tv advertising.",
    "sourceIds": [
      "inv-oregon-building"
    ],
    "x": 5100,
    "y": 2050
  },
  {
    "id": "vantage-management",
    "name": "Vantage Data Centers Management Company, LLC",
    "category": "corporation",
    "role": "Data center company and campaign donor",
    "description": "Vantage supplied the $250,000 cash contribution and $5,606.46 in services reported by Opportunity on the Bay.",
    "sourceIds": [
      "inv-oregon-amended"
    ],
    "x": 5315,
    "y": 2050
  },
  {
    "id": "david-langdon",
    "name": "David Langdon",
    "category": "person",
    "role": "Ballot committee treasurer",
    "description": "Langdon appears as treasurer for Save Grove City and Trenton Community Alliance. Both committees reported payments to RedRock Strategies.",
    "sourceIds": [
      "inv-trenton-treasurer",
      "inv-grove-treasurer",
      "inv-grove-receipts"
    ],
    "x": 5530,
    "y": 2050
  },
  {
    "id": "andrea-ashley",
    "name": "Andrea Ashley",
    "category": "person",
    "role": "Signer of AGC of Ohio’s amendment",
    "description": "Ashley signed the amended donor form that reported a $5,000 contribution to Trenton Community Alliance.",
    "sourceIds": [
      "inv-agc-amendment"
    ],
    "x": 5745,
    "y": 2050
  },
  {
    "id": "grove-28",
    "name": "Grove City Issue 28",
    "category": "case",
    "role": "Ohio data center ballot measure",
    "description": "Committees in Grove City, Ohio reported contributions and spending around the November 2026 vote on data center restrictions.",
    "sourceIds": [
      "inv-grove-receipts",
      "inv-protect-grove"
    ],
    "aliases": [
      "Grove City data centers",
      "Grove City Ohio",
      "Issue 28"
    ],
    "x": 5960,
    "y": 2050
  },
  {
    "id": "trenton-17",
    "name": "Trenton Issue 17",
    "category": "case",
    "role": "Ohio data center ballot measure",
    "description": "Committees in Trenton, Ohio reported contributions and spending around the November 2026 vote on data center restrictions.",
    "sourceIds": [
      "inv-trenton-receipts",
      "inv-agc-amendment"
    ],
    "aliases": [
      "Trenton data centers",
      "Trenton Ohio",
      "Issue 17"
    ],
    "x": 6175,
    "y": 2050
  },
  {
    "id": "oregon-25",
    "name": "Oregon Issue 25",
    "category": "case",
    "role": "Ohio data center ballot measure",
    "description": "Committees in Oregon, Ohio reported contributions and spending around the November 2026 vote on data center restrictions.",
    "sourceIds": [
      "inv-oregon-amended",
      "inv-oregon-building"
    ],
    "aliases": [
      "Oregon data centers",
      "Oregon Ohio",
      "Issue 25"
    ],
    "x": 6390,
    "y": 2050
  },
  {
    "id": "hartman-farm",
    "name": "Hartman Farm data center",
    "category": "initiative",
    "role": "Google campus in south Columbus",
    "description": "Magellan Enterprises owns the site. Council approved a 15-year exemption on qualifying improvements. Franklin County records a paid tax bill for the land and other taxable value.",
    "sourceIds": [
      "inv-hartman-incentive",
      "inv-hartman-tax-bill",
      "inv-hartman"
    ],
    "aliases": [
      "Hartman Farm",
      "South High Street data center",
      "Google Columbus",
      "Rathmell Road"
    ],
    "x": 6605,
    "y": 2050
  },
  {
    "id": "hamilton-local",
    "name": "Hamilton Local School District",
    "category": "institution",
    "role": "School district serving Hartman Farm",
    "description": "The board required a compensation agreement as a condition of the tax exemption.",
    "sourceIds": [
      "inv-hartman-schools",
      "inv-hartman-incentive"
    ],
    "aliases": [
      "Hamilton Local Schools"
    ],
    "x": 6820,
    "y": 2050
  },
  {
    "id": "far-south-area",
    "name": "Far South Area Commission",
    "category": "institution",
    "role": "Neighborhood advisory commission",
    "description": "The commission voted 7–4 against rezoning land that had been planned for housing and shops.",
    "sourceIds": [
      "inv-hartman-rezoning",
      "inv-hartman"
    ],
    "x": 7035,
    "y": 2050
  },
  {
    "id": "columbus-0520-2021",
    "name": "Hartman Farm tax exemption",
    "category": "case",
    "role": "Columbus City Council · 0520-2021",
    "description": "Council voted 6–1 to approve a 100% exemption on qualifying new improvements for 15 years.",
    "sourceIds": [
      "inv-hartman-roll-call",
      "inv-hartman-incentive"
    ],
    "aliases": [
      "0520-2021",
      "Ordinance 0520-2021"
    ],
    "x": 7250,
    "y": 2050
  },
  {
    "id": "fund-2237",
    "name": "Neighborhood Economic Development Fund",
    "category": "initiative",
    "role": "Columbus Fund 2237",
    "description": "Columbus directs revenue from its New Albany agreements to this fund. Council also uses it for economic development grants.",
    "sourceIds": [
      "inv-fund-2237",
      "inv-one-columbus-2026"
    ],
    "aliases": [
      "Fund 2237",
      "New Albany revenue sharing"
    ],
    "x": 7465,
    "y": 2050
  },
  {
    "id": "home-road-water",
    "name": "Home Road water plant",
    "category": "initiative",
    "role": "Columbus’s fourth water treatment plant",
    "description": "State borrowing helps finance the plant. The city pledged water-service revenue to repay its loans.",
    "sourceIds": [
      "inv-home-road-work",
      "inv-jacobs-water",
      "inv-home-road-debt"
    ],
    "aliases": [
      "Fourth water plant",
      "Home Road Water Plant",
      "PO489509"
    ],
    "x": 7680,
    "y": 2050
  },
  {
    "id": "kokosing-industrial",
    "name": "Kokosing Industrial",
    "category": "corporation",
    "role": "Water plant site contractor",
    "description": "Columbus selected Kokosing Industrial for the Home Road site work. The state loan register lists its project draws.",
    "sourceIds": [
      "inv-home-road-work",
      "inv-owda-home-road"
    ],
    "x": 7895,
    "y": 2050
  },
  {
    "id": "water-surcharge",
    "name": "High-demand water surcharge",
    "category": "initiative",
    "role": "Columbus proposal for large commercial accounts",
    "description": "The proposed test uses a rolling 12-month average and the peak month. A qualifying account would owe $1.62 on every billed CCF in the charge period.",
    "sourceIds": [
      "inv-water-tariff",
      "inv-water-hearing"
    ],
    "aliases": [
      "3162-2026",
      "peak demand",
      "water surcharge",
      "high demand water"
    ],
    "x": 5100,
    "y": 2255
  },
  {
    "id": "covermymeds",
    "name": "CoverMyMeds LLC",
    "category": "corporation",
    "role": "Columbus jobs and property tax incentives",
    "description": "A city tax review flagged the property agreement for the 2025 reporting year. The company’s separate cash incentive depends on qualifying payroll.",
    "sourceIds": [
      "inv-cmm-eza",
      "inv-tirc-2026",
      "inv-cmm-jobs"
    ],
    "aliases": [
      "Cover My Meds",
      "CoverMyMeds",
      "EZA 023-19-03"
    ],
    "x": 5315,
    "y": 2255
  },
  {
    "id": "mckesson",
    "name": "McKesson Corporation",
    "category": "corporation",
    "role": "Party to the Columbus incentive agreements",
    "description": "Council authorized counting jobs across additional McKesson payroll entities. Exhibit A distinguishes the tax and jobs programs.",
    "sourceIds": [
      "inv-cmm-eza",
      "inv-cmm-jobs",
      "inv-mckesson-exhibit"
    ],
    "x": 5530,
    "y": 2255
  },
  {
    "id": "cmm-jobs",
    "name": "CoverMyMeds Jobs Growth Incentive",
    "category": "initiative",
    "role": "City income tax incentive",
    "description": "The payroll-based incentive is the subject of Ordinance 1532-2025. Its exhibit lists 27 payroll entities.",
    "sourceIds": [
      "inv-cmm-jobs",
      "inv-mckesson-exhibit"
    ],
    "aliases": [
      "JGI",
      "CoverMyMeds jobs"
    ],
    "x": 5745,
    "y": 2255
  },
  {
    "id": "cmm-zone",
    "name": "CoverMyMeds Enterprise Zone",
    "category": "initiative",
    "role": "EZA 023-19-03",
    "description": "The property agreement calls for 1,032 new full-time jobs and retention and relocation of 592 others. A 2026 review called for a jobs plan.",
    "sourceIds": [
      "inv-cmm-eza",
      "inv-tirc-2026"
    ],
    "aliases": [
      "023-19-03",
      "CoverMyMeds campus"
    ],
    "x": 5960,
    "y": 2255
  },
  {
    "id": "mk1-property",
    "name": "MK 1 Property Company LLC",
    "category": "corporation",
    "role": "Enterprise zone agreement party",
    "description": "MK 1 Property Company LLC is named in the amended CoverMyMeds property agreement.",
    "sourceIds": [
      "inv-cmm-eza"
    ],
    "x": 6175,
    "y": 2255
  },
  {
    "id": "mk2-property",
    "name": "MK 2 Property Company, LLC",
    "category": "corporation",
    "role": "Enterprise zone agreement party",
    "description": "MK 2 Property Company, LLC is named in the amended CoverMyMeds property agreement.",
    "sourceIds": [
      "inv-cmm-eza"
    ],
    "x": 6390,
    "y": 2255
  },
  {
    "id": "biologics-inc",
    "name": "Biologics, Inc.",
    "category": "corporation",
    "role": "Payroll entity on the jobs incentive exhibit",
    "description": "Columbus identified Biologics, Inc. as a payroll entity to add under the amendment. The exhibit does not count the jobs ultimately certified.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "x": 6605,
    "y": 2255
  },
  {
    "id": "covermymeds-pharmacy-llc",
    "name": "CoverMyMeds Pharmacy LLC",
    "category": "corporation",
    "role": "Payroll entity on the jobs incentive exhibit",
    "description": "Columbus identified CoverMyMeds Pharmacy LLC as a payroll entity to add under the amendment. The exhibit does not count the jobs ultimately certified.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "x": 6820,
    "y": 2255
  },
  {
    "id": "genospace-llc",
    "name": "Genospace, LLC",
    "category": "corporation",
    "role": "Payroll entity on the jobs incentive exhibit",
    "description": "Columbus identified Genospace, LLC as a payroll entity to add under the amendment. The exhibit does not count the jobs ultimately certified.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "x": 7035,
    "y": 2255
  },
  {
    "id": "intrafusion-holding-corp",
    "name": "Intrafusion Holding Corp.",
    "category": "corporation",
    "role": "Payroll entity on the jobs incentive exhibit",
    "description": "Columbus identified Intrafusion Holding Corp. as a payroll entity to add under the amendment. The exhibit does not count the jobs ultimately certified.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "x": 7250,
    "y": 2255
  },
  {
    "id": "macro-helix-llc",
    "name": "Macro Helix LLC",
    "category": "corporation",
    "role": "Payroll entity on the jobs incentive exhibit",
    "description": "Columbus identified Macro Helix LLC as a payroll entity to add under the amendment. The exhibit does not count the jobs ultimately certified.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "x": 7465,
    "y": 2255
  },
  {
    "id": "masters-drug-company-inc",
    "name": "Masters Drug Company, Inc.",
    "category": "corporation",
    "role": "Payroll entity on the jobs incentive exhibit",
    "description": "Columbus identified Masters Drug Company, Inc. as a payroll entity to add under the amendment. The exhibit does not count the jobs ultimately certified.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "x": 7680,
    "y": 2255
  },
  {
    "id": "mckesson-compile-inc",
    "name": "McKesson Compile, Inc.",
    "category": "corporation",
    "role": "Payroll entity on the jobs incentive exhibit",
    "description": "Columbus identified McKesson Compile, Inc. as a payroll entity to add under the amendment. The exhibit does not count the jobs ultimately certified.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "x": 7895,
    "y": 2255
  },
  {
    "id": "mckesson-high-volume-solutions-inc",
    "name": "McKesson High Volume Solutions Inc.",
    "category": "corporation",
    "role": "Payroll entity on the jobs incentive exhibit",
    "description": "Columbus identified McKesson High Volume Solutions Inc. as a payroll entity to add under the amendment. The exhibit does not count the jobs ultimately certified.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "x": 5100,
    "y": 2460
  },
  {
    "id": "mckesson-medical-surgical-inc",
    "name": "McKesson Medical-Surgical Inc.",
    "category": "corporation",
    "role": "Payroll entity on the jobs incentive exhibit",
    "description": "Columbus identified McKesson Medical-Surgical Inc. as a payroll entity to add under the amendment. The exhibit does not count the jobs ultimately certified.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "x": 5315,
    "y": 2460
  },
  {
    "id": "mckesson-medical-surgical-minnesota-supply-inc",
    "name": "McKesson Medical-Surgical Minnesota Supply Inc.",
    "category": "corporation",
    "role": "Payroll entity on the jobs incentive exhibit",
    "description": "Columbus identified McKesson Medical-Surgical Minnesota Supply Inc. as a payroll entity to add under the amendment. The exhibit does not count the jobs ultimately certified.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "x": 5530,
    "y": 2460
  },
  {
    "id": "mckesson-medical-surgical-supply-chain-services-llc",
    "name": "McKesson Medical-Surgical Supply Chain Services LLC",
    "category": "corporation",
    "role": "Payroll entity on the jobs incentive exhibit",
    "description": "Columbus identified McKesson Medical-Surgical Supply Chain Services LLC as a payroll entity to add under the amendment. The exhibit does not count the jobs ultimately certified.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "x": 5745,
    "y": 2460
  },
  {
    "id": "mckesson-pharmacy-systems-llc",
    "name": "McKesson Pharmacy Systems LLC",
    "category": "corporation",
    "role": "Payroll entity on the jobs incentive exhibit",
    "description": "Columbus identified McKesson Pharmacy Systems LLC as a payroll entity to add under the amendment. The exhibit does not count the jobs ultimately certified.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "x": 5960,
    "y": 2460
  },
  {
    "id": "mckesson-plasma-and-biologics-llc",
    "name": "McKesson Plasma and Biologics LLC",
    "category": "corporation",
    "role": "Payroll entity on the jobs incentive exhibit",
    "description": "Columbus identified McKesson Plasma and Biologics LLC as a payroll entity to add under the amendment. The exhibit does not count the jobs ultimately certified.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "x": 6175,
    "y": 2460
  },
  {
    "id": "mckesson-sourcing-services-inc",
    "name": "McKesson Sourcing Services Inc.",
    "category": "corporation",
    "role": "Payroll entity on the jobs incentive exhibit",
    "description": "Columbus identified McKesson Sourcing Services Inc. as a payroll entity to add under the amendment. The exhibit does not count the jobs ultimately certified.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "x": 6390,
    "y": 2460
  },
  {
    "id": "mckesson-specialty-care-distribution-llc",
    "name": "McKesson Specialty Care Distribution LLC",
    "category": "corporation",
    "role": "Payroll entity on the jobs incentive exhibit",
    "description": "Columbus identified McKesson Specialty Care Distribution LLC as a payroll entity to add under the amendment. The exhibit does not count the jobs ultimately certified.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "x": 6605,
    "y": 2460
  },
  {
    "id": "mckesson-specialty-health-pharmaceutical-biotech-solutions-llc",
    "name": "McKesson Specialty Health Pharmaceutical & Biotech Solutions, LLC",
    "category": "corporation",
    "role": "Payroll entity on the jobs incentive exhibit",
    "description": "Columbus identified McKesson Specialty Health Pharmaceutical & Biotech Solutions, LLC as a payroll entity to add under the amendment. The exhibit does not count the jobs ultimately certified.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "x": 6820,
    "y": 2460
  },
  {
    "id": "mckesson-specialty-health-technology-products-llc",
    "name": "McKesson Specialty Health Technology Products LLC",
    "category": "corporation",
    "role": "Payroll entity on the jobs incentive exhibit",
    "description": "Columbus identified McKesson Specialty Health Technology Products LLC as a payroll entity to add under the amendment. The exhibit does not count the jobs ultimately certified.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "x": 7035,
    "y": 2460
  },
  {
    "id": "ndchealth-corporation",
    "name": "NDCHealth Corporation",
    "category": "corporation",
    "role": "Payroll entity on the jobs incentive exhibit",
    "description": "Columbus identified NDCHealth Corporation as a payroll entity to add under the amendment. The exhibit does not count the jobs ultimately certified.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "x": 7250,
    "y": 2460
  },
  {
    "id": "ontada-llc",
    "name": "Ontada, LLC",
    "category": "corporation",
    "role": "Payroll entity on the jobs incentive exhibit",
    "description": "Columbus identified Ontada, LLC as a payroll entity to add under the amendment. The exhibit does not count the jobs ultimately certified.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "x": 7465,
    "y": 2460
  },
  {
    "id": "rx-savings-llc",
    "name": "Rx Savings, LLC",
    "category": "corporation",
    "role": "Payroll entity on the jobs incentive exhibit",
    "description": "Columbus identified Rx Savings, LLC as a payroll entity to add under the amendment. The exhibit does not count the jobs ultimately certified.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "x": 7680,
    "y": 2460
  },
  {
    "id": "rxc-acquisition-company",
    "name": "RxC Acquisition Company",
    "category": "corporation",
    "role": "Payroll entity on the jobs incentive exhibit",
    "description": "Columbus identified RxC Acquisition Company as a payroll entity to add under the amendment. The exhibit does not count the jobs ultimately certified.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "x": 7895,
    "y": 2460
  },
  {
    "id": "rxcrossroads-3pl-llc",
    "name": "RxCrossroads 3PL LLC",
    "category": "corporation",
    "role": "Payroll entity on the jobs incentive exhibit",
    "description": "Columbus identified RxCrossroads 3PL LLC as a payroll entity to add under the amendment. The exhibit does not count the jobs ultimately certified.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "x": 5100,
    "y": 2665
  },
  {
    "id": "scri-holdings-llc",
    "name": "SCRI Holdings LLC",
    "category": "corporation",
    "role": "Payroll entity on the jobs incentive exhibit",
    "description": "Columbus identified SCRI Holdings LLC as a payroll entity to add under the amendment. The exhibit does not count the jobs ultimately certified.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "x": 5315,
    "y": 2665
  },
  {
    "id": "strategic-health-alliance-ii-inc",
    "name": "Strategic Health Alliance II, Inc.",
    "category": "corporation",
    "role": "Payroll entity on the jobs incentive exhibit",
    "description": "Columbus identified Strategic Health Alliance II, Inc. as a payroll entity to add under the amendment. The exhibit does not count the jobs ultimately certified.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "x": 5530,
    "y": 2665
  },
  {
    "id": "us-oncology-corporate-inc",
    "name": "US Oncology Corporate, Inc.",
    "category": "corporation",
    "role": "Payroll entity on the jobs incentive exhibit",
    "description": "Columbus identified US Oncology Corporate, Inc. as a payroll entity to add under the amendment. The exhibit does not count the jobs ultimately certified.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "x": 5745,
    "y": 2665
  },
  {
    "id": "lufthansa",
    "name": "Lufthansa Airlines",
    "category": "corporation",
    "role": "Transatlantic carrier",
    "description": "The city describes a minimum revenue guarantee for Lufthansa. A payment depends on actual revenue falling below the agreed target.",
    "sourceIds": [
      "inv-transatlantic"
    ],
    "x": 5960,
    "y": 2665
  },
  {
    "id": "transatlantic-guarantee",
    "name": "Columbus transatlantic flight guarantee",
    "category": "initiative",
    "role": "Minimum revenue agreement",
    "description": "The plan describes $3 million in local support, including a combined $2 million from Franklin County and One Columbus. Council authorized the first city installment.",
    "sourceIds": [
      "inv-transatlantic"
    ],
    "aliases": [
      "Lufthansa guarantee",
      "minimum revenue guarantee",
      "3517-2026"
    ],
    "x": 6175,
    "y": 2665
  },
  {
    "id": "flock-os",
    "name": "FlockOS",
    "category": "initiative",
    "role": "Flock’s real-time operations software",
    "description": "Axon lists FlockOS among the real-time operations products that compete with Fusus.",
    "sourceIds": [
      "inv-axon-2025"
    ],
    "aliases": [
      "Flock OS"
    ],
    "x": 6390,
    "y": 2665
  },
  {
    "id": "motorola-aware",
    "name": "CommandCentral Aware",
    "category": "initiative",
    "role": "Motorola’s real-time operations software",
    "description": "Axon identifies CommandCentral Aware as another competitor to Fusus.",
    "sourceIds": [
      "inv-axon-2025"
    ],
    "aliases": [
      "Motorola CommandCentral Aware"
    ],
    "x": 6605,
    "y": 2665
  },
  {
    "id": "fop-lodge-9",
    "name": "Fraternal Order of Police Capital City Lodge 9",
    "category": "institution",
    "role": "Columbus police union",
    "description": "Union president Brian Steel spoke publicly about the city’s suspension of Flock searches.",
    "sourceIds": [
      "inv-flock-pause"
    ],
    "aliases": [
      "FOP Lodge 9",
      "Capital City Lodge #9",
      "Columbus police union"
    ],
    "x": 6820,
    "y": 2665
  },
  {
    "id": "tom-harmer",
    "name": "Tom Harmer",
    "category": "person",
    "role": "Pizzuti Solutions senior vice president",
    "description": "Pizzuti announced Harmer’s return to the company and named him project executive for the Columbus public safety campus.",
    "sourceIds": [
      "inv-pizzuti-harmer"
    ],
    "x": 7035,
    "y": 2665
  },
  {
    "id": "pact-oregon",
    "name": "People Amending Charter Together",
    "category": "institution",
    "role": "Oregon Issue 25 campaign",
    "description": "The group urged voters to approve a 25-megawatt limit on future data centers in Oregon, Ohio.",
    "sourceIds": [
      "inv-pact"
    ],
    "aliases": [
      "PACT Oregon",
      "People Amending the Charter Together"
    ],
    "x": 7250,
    "y": 2665
  },
  {
    "id": "woods-trenton",
    "name": "Woodsdale and Trenton Environmental Resistance",
    "category": "institution",
    "role": "Trenton petition group",
    "description": "The residents’ group gathered signatures to put Issue 17 on the ballot.",
    "sourceIds": [
      "inv-trenton-results"
    ],
    "aliases": [
      "WATER Trenton",
      "Woodsdale"
    ],
    "x": 7465,
    "y": 2665
  },
  {
    "id": "protect-grove-coalition",
    "name": "Protect Grove City",
    "category": "institution",
    "role": "Grove City residents’ coalition",
    "description": "Residents organized around a proposed data center and pushed for a vote on local restrictions. The group name and the ballot committee name differ.",
    "sourceIds": [
      "inv-data-center-ballots"
    ],
    "x": 7680,
    "y": 2665
  },
  {
    "id": "headwaters-development",
    "name": "Headwaters Site Development",
    "category": "corporation",
    "role": "Grove City project proponent",
    "description": "The Ohio Newsroom identified Headwaters as the developer behind preliminary plans in Grove City.",
    "sourceIds": [
      "inv-data-center-ballots"
    ],
    "x": 7895,
    "y": 2665
  },
  {
    "id": "prologis",
    "name": "Prologis",
    "category": "corporation",
    "role": "Trenton data center developer",
    "description": "Prologis challenged Trenton’s charter amendment in federal court after the November vote. The campaign filings identify the donors to the opposition committee separately.",
    "sourceIds": [
      "inv-trenton-case",
      "inv-trenton-receipts"
    ],
    "x": 5100,
    "y": 2870
  },
  {
    "id": "patricia-spillman",
    "name": "Patricia Spillman",
    "category": "person",
    "role": "Data center petition organizer",
    "description": "Patricia Spillman helped form the residents’ coalition that advocated for restrictions in Grove City.",
    "sourceIds": [
      "inv-data-center-ballots"
    ],
    "x": 5315,
    "y": 2870
  },
  {
    "id": "jen-belt",
    "name": "Jen Belt",
    "category": "person",
    "role": "Data center petition organizer",
    "description": "Jen Belt helped form the residents’ coalition that advocated for restrictions in Grove City.",
    "sourceIds": [
      "inv-data-center-ballots"
    ],
    "x": 5530,
    "y": 2870
  },
  {
    "id": "karen-church",
    "name": "Karen Church",
    "category": "person",
    "role": "Data center petition organizer",
    "description": "Karen Church helped form the residents’ coalition that advocated for restrictions in Grove City.",
    "sourceIds": [
      "inv-data-center-ballots"
    ],
    "x": 5745,
    "y": 2870
  },
  {
    "id": "barry-blankenship",
    "name": "Barry Blankenship",
    "category": "person",
    "role": "Data center petition organizer",
    "description": "Barry Blankenship helped lead the Trenton group that gathered signatures for Issue 17.",
    "sourceIds": [
      "inv-trenton-results"
    ],
    "x": 5960,
    "y": 2870
  },
  ...lordstownEntities,
  ...contractEntities
];

export const investigationConnections = [
    {
      "id": "flock-invoice-credit",
      "source": "flock",
      "target": "columbus-3181-2024",
      "type": "contract",
      "label": "$92,063 invoice credit · PO483191",
      "evidence": "Flock reduced its second $114,000 bill by $92,063. Columbus paid the $21,937 balance and released the same $92,063 from the order. The December 9 revision left $0 committed on PO483191.",
      "sourceIds": [
        "inv-lease-credit"
      ],
      "locator": "26-1886, INV-105400, p. 1. PO483191 outstanding encumbrance, Sheet1, I2–M2. Finalized order, revision 1, p. 1, line 10.",
      "period": "September 24, 2026 · order revised December 9",
      "context": "The credit reduced the bill. No cash changed hands for the credit. The records leave its calculation and the service end date unresolved.",
      "caseId": "alpr",
      "status": "documented",
      "historical": true,
      "eventDay": "2026-09-24",
      "reportId": "columbus-after-flock",
      "amount": 92063,
      "amountLabel": "$92,063 credit",
      "unit": "USD reduction in invoice balance",
      "moneyKind": "invoice-credit"
    },
    {
      "id": "flock-grant-receipt",
      "source": "lpr-grant-v391",
      "target": "city",
      "type": "money",
      "label": "$114,000 grant reimbursement · G332410",
      "evidence": "Columbus recorded a $114,000 reimbursement from Ohio on September 30. The Auditor’s December 18 release shows $135,937 in city payments to Flock. The second $21,937 payment still lacked a matching receipt in that report.",
      "sourceIds": [
        "inv-lease-receipt"
      ],
      "locator": "26-1886, CashPositionG332410, project balance. September 30 cash receipt ALE195086. Cash disbursements, May 1 and November 23. City revenue ledger row 5678703199.",
      "period": "September 30, 2026",
      "context": "The ordinance names Ohio as the grantor. The signed award set a $228,000 ceiling. The city’s cash report leaves open whether Ohio reimbursed the rest later.",
      "caseId": "alpr",
      "status": "documented",
      "historical": true,
      "eventDay": "2026-09-30",
      "reportId": "columbus-after-flock",
      "amount": 114000,
      "amountLabel": "$114,000 reimbursed",
      "unit": "USD grant reimbursement received",
      "moneyKind": "receipt"
    },
    {
      "id": "flock-speaker-record",
      "source": "council",
      "target": "columbus-3181-2024",
      "type": "affiliation",
      "label": "No Flock signup among 11 speaker entries",
      "evidence": "The Clerk’s December 9 register lists eight entries for other ordinances and three for non-agenda topics. The only written testimony in the release supports the Bike Plus Plan. None of these records mentions Flock or SR-37.",
      "sourceIds": [
        "inv-lease-speakers"
      ],
      "locator": "26-1693, 2024 Speaker Slips, pp. 4 and 8. December 9 written testimony, pp. 1–2.",
      "period": "December 9, 2024",
      "context": "The Clerk released the records on December 17, 2026. They leave open when signup began, whether anyone missed the cutoff and what residents sent through other channels.",
      "caseId": "alpr",
      "status": "documented",
      "historical": true,
      "timeline": {"lane":"oversight","moneyKind":"none","date":{"precision":"day","start":"2024-12-09","end":"2024-12-09","role":"Council meeting","note":"The Clerk released the records on December 17, 2026."}},
      "reportId": "flock-emergency"
    },
  {
    id: 'hartman-water-records', source: 'city-water-power', target: 'hartman-farm',
    type: 'affiliation', label: 'Denied access to Hartman Farm water bills',
    evidence: 'Columbus denied the request for billing and payment records for Google’s Hartman Farm campus. The utility released two reports on the water system, then closed the request. Neither report shows what the campus used on the peak days.',
    sourceIds: ['inv-water-campus-response', 'inv-water-usage-rule', 'inv-water-2025', 'inv-water-2026'],
    citations: [
      {sourceId:'inv-water-campus-response',locator:'26-1700, December 28 response, items 1 and 2 and closure notice'},
      {sourceId:'inv-water-usage-rule',role:'qualify',locator:'Ohio Revised Code 149.43(A)(1)(aa), municipal utility customers'},
      {sourceId:'inv-water-2025',locator:'2025 maximum daily pumpage and system demand rate lines'},
      {sourceId:'inv-water-2026',locator:'Sheet1, cells A20 and A24'}
    ],
    locator: '26-1700, December 28 response and closure', period: 'December 28, 2026',
    context: 'The city cited the customer-usage exception for item 1. It did not explain how it handled the request for campus meter readings in item 2.',
    caseId: 'datacenters', status: 'documented', historical: false, reportId: 'hartman-farm',
    timeline:{lane:'oversight',moneyKind:'none',date:{precision:'day',start:'2026-12-28',end:'2026-12-28',role:'Utility response and closure',note:''}}
  },
  {
    id: 'columbus-peak-records', source: 'city-water-power', target: 'columbus-water-peaks',
    type: 'affiliation', label: 'Reported the water system’s peak days',
    evidence: 'Columbus pumped 186.69 million gallons on September 18, 2025 and 197.36 million on July 1, 2026. The highest system demand rates were 222.48 million gallons per day on September 17, 2025 and 236.54 million gallons per day on September 2, 2026.',
    sourceIds: ['inv-water-2025', 'inv-water-2026'],
    citations: [{sourceId:'inv-water-2025',locator:'Annual production report, maximum daily pumpage and maximum system demand rate'},
      {sourceId:'inv-water-2026',locator:'November 22 workbook, Sheet1, A2, A20 and A24'}],
    locator: '2025 annual report and November 22, 2026 workbook', period: '2025 and 2026 through November 22',
    context: 'The daily total is a volume. The separate rate measures how fast water was flowing. Both cover the whole system.',
    caseId: 'datacenters', status: 'documented', historical: false, reportId: 'hartman-farm',
    timeline:{lane:'oversight',moneyKind:'none',date:{precision:'day',start:'2026-12-28',end:'2026-12-28',role:'Reports released',note:''}}
  },
  {
    id: 'columbus-rate-records', source: 'city-water-power', target: 'water-surcharge',
    type: 'affiliation', label: 'Reviewing the request for rate calculations',
    evidence: 'Columbus Water & Power said it was reviewing our request for the rate models and customer-class worksheets behind the October and November hearings. Its December 28 response supplied no worksheets or release date.',
    sourceIds: ['inv-water-model-response','inv-water-hearing'],
    citations: [{sourceId:'inv-water-model-response',locator:'26-1699, December 28 processing notice'},
      {sourceId:'inv-water-hearing',role:'qualify',locator:'November 12, 2026 hearing presentation, slide 17'}],
    locator:'26-1699, utility response', period:'December 28, 2026',
    context:'The utility has not identified the Hartman Farm campus as a qualifying account in these records.',
    caseId:'datacenters', status:'acknowledged', historical:false, reportId:'hartman-farm',
    timeline:{lane:'oversight',moneyKind:'none',date:{precision:'day',start:'2026-12-28',end:'2026-12-28',role:'Utility status update',note:''}}
  },
  {
    "id": "seat-emmanuel-remy",
    "source": "emmanuel-remy",
    "target": "council",
    "type": "leadership",
    "label": "Served on Columbus City Council",
    "evidence": "Emmanuel Remy appears on Council’s roll call for 3360-2026.",
    "sourceIds": [
      "inv-vote-649370"
    ],
    "locator": "3360-2026, member list",
    "period": "December 14, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": false,
    "eventDay": "2026-12-14"
  },
  {
    "id": "seat-christopher-wyche",
    "source": "christopher-wyche",
    "target": "council",
    "type": "leadership",
    "label": "Served on Columbus City Council",
    "evidence": "Christopher Wyche appears on Council’s roll call for 3360-2026.",
    "sourceIds": [
      "inv-vote-649370"
    ],
    "locator": "3360-2026, member list",
    "period": "December 14, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": false,
    "eventDay": "2026-12-14"
  },
  {
    "id": "seat-nancy-day-achauer",
    "source": "nancy-day-achauer",
    "target": "council",
    "type": "leadership",
    "label": "Served on Columbus City Council",
    "evidence": "Nancy Day-Achauer appears on Council’s roll call for 3360-2026.",
    "sourceIds": [
      "inv-vote-649370"
    ],
    "locator": "3360-2026, member list",
    "period": "December 14, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": false,
    "eventDay": "2026-12-14"
  },
  {
    "id": "seat-lourdes-barroso-de-padilla",
    "source": "lourdes-barroso-de-padilla",
    "target": "council",
    "type": "leadership",
    "label": "Served on Columbus City Council",
    "evidence": "Lourdes Barroso de Padilla appears on Council’s roll call for 3360-2026.",
    "sourceIds": [
      "inv-vote-649370"
    ],
    "locator": "3360-2026, member list",
    "period": "December 14, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": false,
    "eventDay": "2026-12-14"
  },
  {
    "id": "seat-melissa-green",
    "source": "melissa-green",
    "target": "council",
    "type": "leadership",
    "label": "Served on Columbus City Council",
    "evidence": "Melissa Green appears on Council’s roll call for 3360-2026.",
    "sourceIds": [
      "inv-vote-649370"
    ],
    "locator": "3360-2026, member list",
    "period": "December 14, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": false,
    "eventDay": "2026-12-14"
  },
  {
    "id": "seat-tiara-ross",
    "source": "tiara-ross",
    "target": "council",
    "type": "leadership",
    "label": "Served on Columbus City Council",
    "evidence": "Tiara Ross appears on Council’s roll call for 3360-2026.",
    "sourceIds": [
      "inv-vote-649370"
    ],
    "locator": "3360-2026, member list",
    "period": "December 14, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": false,
    "eventDay": "2026-12-14"
  },
  {
    "id": "seat-elizabeth-brown",
    "source": "elizabeth-brown",
    "target": "council",
    "type": "leadership",
    "label": "Served on Columbus City Council",
    "evidence": "Elizabeth Brown appears on Council’s roll call for 0520-2021.",
    "sourceIds": [
      "inv-hartman-roll-call"
    ],
    "locator": "0520-2021, member list",
    "period": "March 22, 2021",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2021-03-22"
  },
  {
    "id": "seat-shayla-favor",
    "source": "shayla-favor",
    "target": "council",
    "type": "leadership",
    "label": "Served on Columbus City Council",
    "evidence": "Shayla Favor appears on Council’s roll call for 0520-2021.",
    "sourceIds": [
      "inv-hartman-roll-call"
    ],
    "locator": "0520-2021, member list",
    "period": "March 22, 2021",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2021-03-22"
  },
  {
    "id": "seat-otto-beatty-iii",
    "source": "otto-beatty-iii",
    "target": "council",
    "type": "leadership",
    "label": "Served on Columbus City Council",
    "evidence": "Otto Beatty III appears on Council’s roll call for 1510-2025.",
    "sourceIds": [
      "inv-vote-625032"
    ],
    "locator": "1510-2025, member list",
    "period": "June 23, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2025-06-23"
  },
  {
    "id": "seat-priscilla-tyson",
    "source": "priscilla-tyson",
    "target": "council",
    "type": "leadership",
    "label": "Served on Columbus City Council",
    "evidence": "Priscilla Tyson appears on Council’s roll call for 0520-2021.",
    "sourceIds": [
      "inv-hartman-roll-call"
    ],
    "locator": "0520-2021, member list",
    "period": "March 22, 2021",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2021-03-22"
  },
  {
    "id": "axon-fusus-acquisition",
    "source": "axon",
    "target": "fusus",
    "type": "ownership",
    "label": "Acquired Fusus in 2024",
    "evidence": "Axon announced that it had acquired Fusus, the company behind the real-time video platform in the Columbus package.",
    "sourceIds": [
      "inv-fusus-acquisition",
      "inv-axon-3360"
    ],
    "locator": "Acquisition announcement, opening paragraphs. Ordinance 3360-2026, pp. 1–2.",
    "period": "February 1, 2024",
    "caseId": "alpr",
    "status": "documented",
    "historical": false,
    "eventDay": "2024-02-01",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "axon-flock-investment-2020-03",
    "source": "axon",
    "target": "flock",
    "type": "money",
    "label": "$4,700,000 investment in Flock",
    "evidence": "Axon reported a minority stake and a commercial partnership in Flock Group in March 2020. The filing gives no present-day ownership percentage.",
    "sourceIds": [
      "inv-axon-annual-2020"
    ],
    "locator": "Note 8, footnote 1, printed p. 70 (PDF p. 71)",
    "period": "March 2020",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "amount": 4700000,
    "amountLabel": "$4,700,000",
    "unit": "USD equity investment",
    "moneyKind": "transaction-value",
    "eventMonth": "2020-03",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "axon-flock-investment-2020-10",
    "source": "axon",
    "target": "flock",
    "type": "money",
    "label": "$2,100,000 investment in Flock",
    "evidence": "Axon reported a further equity investment in Flock Group in October 2020. The filing gives no present-day ownership percentage.",
    "sourceIds": [
      "inv-axon-annual-2020"
    ],
    "locator": "Note 8, footnote 1, printed p. 70 (PDF p. 71)",
    "period": "October 2020",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "amount": 2100000,
    "amountLabel": "$2,100,000",
    "unit": "USD equity investment",
    "moneyKind": "transaction-value",
    "eventMonth": "2020-10",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "axon-flock-integration",
    "source": "axon",
    "target": "flock",
    "type": "partnership",
    "label": "Linked their camera systems",
    "evidence": "In 2020 the companies announced plans to connect Flock plate alerts to Axon’s police technology. Flock later reported a dispute over access to the interfaces.",
    "sourceIds": [
      "inv-axon-flock-partnership",
      "inv-flock-apis"
    ],
    "locator": "Axon announcement, April 2, 2020. Flock’s later statement on API access.",
    "period": "April 2, 2020",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "eventDay": "2020-04-02",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "axon-fleet-product",
    "source": "axon",
    "target": "axon-fleet",
    "type": "ownership",
    "label": "Supplies Fleet 3 cameras",
    "evidence": "Axon described Fleet 3 as its in-car camera system with built-in automated plate recognition.",
    "sourceIds": [
      "inv-axon-fleet"
    ],
    "locator": "Opening equipment list",
    "period": "April 18, 2022",
    "caseId": "alpr",
    "status": "documented",
    "historical": false,
    "eventDay": "2022-04-18",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "police-fleet-deployment",
    "source": "columbus-police",
    "target": "axon-fleet",
    "type": "contract",
    "label": "460 cruiser systems in the agreement",
    "evidence": "Axon announced that Columbus police would deploy 460 Fleet 3 systems with automated plate recognition.",
    "sourceIds": [
      "inv-axon-fleet",
      "inv-axon-0457"
    ],
    "locator": "April 18 equipment list and Ordinance 0457-2022",
    "period": "April 18, 2022",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "eventDay": "2022-04-18",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "axon-police-agreement",
    "source": "columbus-police",
    "target": "axon",
    "type": "contract",
    "label": "Body and cruiser cameras",
    "evidence": "Axon announced 2,000 Body 3 cameras, 75 Flex 2 cameras, 15 interview systems, 460 Fleet 3 systems and 2,017 Evidence licenses for Columbus.",
    "sourceIds": [
      "inv-axon-fleet",
      "inv-axon-0457"
    ],
    "locator": "Equipment quantities in the April 18 announcement",
    "period": "April 18, 2022",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "eventDay": "2022-04-18",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "axon-option-2022",
    "source": "columbus-finance",
    "target": "axon",
    "type": "contract",
    "label": "Established the police purchasing option",
    "evidence": "Council authorized Finance to establish a purchasing agreement with Axon. The $1 in the ordinance set up the agreement. Later ordinances authorized purchases.",
    "sourceIds": [
      "inv-axon-0457"
    ],
    "locator": "0457-2022, title and operative sections",
    "period": "March 28, 2022",
    "caseId": "alpr",
    "status": "authorized",
    "historical": true,
    "eventDay": "2022-03-28",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "axon-five-year",
    "source": "city",
    "target": "axon",
    "type": "contract",
    "label": "Five-year schedule of $51.59 million",
    "evidence": "If Columbus retains every service, the schedule totals $51,587,464.34 through 2032. It includes $11,447,448.94 already scheduled for Public Safety. Council must fund the agreement each year.",
    "sourceIds": [
      "inv-axon-3360",
      "inv-council-dec14-minutes"
    ],
    "locator": "3360-2026, fiscal analysis p. 3 and §§ 4–6, pp. 4–5. Council minutes, SR-10.",
    "period": "December 14, 2026",
    "caseId": "alpr",
    "status": "commitment",
    "historical": false,
    "context": "The city can drop individual services with notice. The schedule covers the whole bundle. Fusus has no separate price in the ordinance.",
    "amount": 51587464.34,
    "amountLabel": "$51,587,464.34",
    "unit": "USD conditional five-year schedule",
    "moneyKind": "conditional",
    "eventDay": "2026-12-14",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "axon-public-safety-share",
    "source": "columbus-public-safety",
    "target": "axon",
    "type": "contract",
    "label": "Public Safety’s share of the schedule",
    "evidence": "The department’s $50,976,301.94 schedule includes $39,528,853 in additional commitments if the city keeps all components.",
    "sourceIds": [
      "inv-axon-3360"
    ],
    "locator": "3360-2026, fiscal analysis and § 6",
    "period": "December 14, 2026",
    "caseId": "alpr",
    "status": "commitment",
    "historical": false,
    "amount": 50976301.94,
    "amountLabel": "$50,976,301.94",
    "unit": "USD conditional Public Safety share",
    "amountIncludedIn": "axon-five-year",
    "moneyKind": "conditional",
    "eventDay": "2026-12-14",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "axon-justice-share",
    "source": "city-attorney-office",
    "target": "axon",
    "type": "contract",
    "label": "Prosecutors’ five-year share",
    "evidence": "The city listed $611,162.40 in estimated costs for Axon Justice over the full term. This includes the two initial payments authorized in section 5.",
    "sourceIds": [
      "inv-axon-3360"
    ],
    "locator": "3360-2026, §§ 5–6",
    "period": "December 14, 2026",
    "caseId": "alpr",
    "status": "commitment",
    "historical": false,
    "amount": 611162.4,
    "amountLabel": "$611,162.40",
    "unit": "USD conditional City Attorney share",
    "amountIncludedIn": "axon-five-year",
    "moneyKind": "conditional",
    "eventDay": "2026-12-14",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "axon-justice-start",
    "source": "city-attorney-office",
    "target": "axon-justice",
    "type": "contract",
    "label": "First $137,298.33 authorized",
    "evidence": "The city authorized a $30,000 setup fee and $107,298.33 subscription payment. Those two items explain the amount in the title of the ordinance.",
    "sourceIds": [
      "inv-axon-3360"
    ],
    "locator": "3360-2026, §§ 5–6",
    "period": "December 14, 2026",
    "caseId": "alpr",
    "status": "authorized",
    "historical": true,
    "amount": 137298.33,
    "amountLabel": "$137,298.33",
    "unit": "USD initial spending authority",
    "amountIsUpperBound": true,
    "amountIncludedIn": "axon-justice-share",
    "moneyKind": "authorization",
    "eventDay": "2026-12-14",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "police-fusus",
    "source": "columbus-police",
    "target": "fusus",
    "type": "contract",
    "label": "Private and police cameras in one view",
    "evidence": "Council approved Fusus integrations for police. The software can combine participating private cameras, police video and dispatch information. The ordinance requires a separate vote for fixed plate readers.",
    "sourceIds": [
      "inv-axon-3360"
    ],
    "locator": "3360-2026, pp. 1–2, new technological capabilities",
    "period": "December 14, 2026",
    "caseId": "alpr",
    "status": "authorized",
    "historical": false,
    "eventDay": "2026-12-14",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "axon-supplies-axon-records",
    "source": "axon",
    "target": "axon-records",
    "type": "contract",
    "label": "Included in the Axon agreement",
    "evidence": "The city included police records management in its Axon package. The ordinance sets out the products and the agencies that would use them.",
    "sourceIds": [
      "inv-axon-3360"
    ],
    "locator": "3360-2026, pp. 1–3",
    "period": "December 14, 2026",
    "caseId": "alpr",
    "status": "authorized",
    "historical": false,
    "eventDay": "2026-12-14",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "axon-supplies-axon-justice",
    "source": "axon",
    "target": "axon-justice",
    "type": "contract",
    "label": "Included in the Axon agreement",
    "evidence": "The city included digital evidence for prosecutors in its Axon package. The ordinance sets out the products and the agencies that would use them.",
    "sourceIds": [
      "inv-axon-3360"
    ],
    "locator": "3360-2026, pp. 1–3",
    "period": "December 14, 2026",
    "caseId": "alpr",
    "status": "authorized",
    "historical": false,
    "eventDay": "2026-12-14",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "axon-supplies-taser-10",
    "source": "axon",
    "target": "taser-10",
    "type": "contract",
    "label": "Included in the Axon agreement",
    "evidence": "The city included conducted energy devices and training in its Axon package. The ordinance sets out the products and the agencies that would use them.",
    "sourceIds": [
      "inv-axon-3360"
    ],
    "locator": "3360-2026, pp. 1–3",
    "period": "December 14, 2026",
    "caseId": "alpr",
    "status": "authorized",
    "historical": false,
    "eventDay": "2026-12-14",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "police-records-system",
    "source": "columbus-police",
    "target": "axon-records",
    "type": "contract",
    "label": "Police records system upgrade",
    "evidence": "The city selected Axon Records to update the division’s records management system.",
    "sourceIds": [
      "inv-axon-3360"
    ],
    "locator": "3360-2026, part I(a), pp. 1–2",
    "period": "December 14, 2026",
    "caseId": "alpr",
    "status": "authorized",
    "historical": false,
    "eventDay": "2026-12-14",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "police-sensor-review",
    "source": "columbus-police",
    "target": "police-directive-1108",
    "type": "control",
    "label": "Sensor review policy",
    "evidence": "Directive 11.08 describes how police request a new sensor system, evaluate privacy risks and arrange access to private cameras.",
    "sourceIds": [
      "inv-after-flock"
    ],
    "locator": "“The report we’re looking for” and linked Directive 11.08, pp. 2, 6 and 9",
    "period": "September 30, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": false,
    "eventDay": "2026-09-30",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "safety-police",
    "source": "columbus-public-safety",
    "target": "columbus-police",
    "type": "leadership",
    "label": "Oversees police procurement",
    "evidence": "Public Safety sought authority to contract for equipment and services on behalf of the Division of Police.",
    "sourceIds": [
      "inv-axon-3360",
      "flock-contract-2024"
    ],
    "locator": "3360-2026 and 3181-2024, authorizing clauses",
    "period": "2024–2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": false,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "flock-falcon-product",
    "source": "flock",
    "target": "flock-falcon",
    "type": "affiliation",
    "label": "Falcon plate readers",
    "evidence": "The purchase order identifies Flock Falcon hardware and its portable Falcon Flex units.",
    "sourceIds": [
      "inv-ledger-purchaseorderlinesexpanded-2023",
      "inv-after-flock"
    ],
    "locator": "PO418802, equipment and installation lines",
    "period": "November 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "insight-flock-resale",
    "source": "insight-public-sector",
    "target": "flock",
    "type": "contract",
    "label": "Resold Flock equipment to Columbus",
    "evidence": "Columbus ordered Flock’s equipment through Insight under a state term contract. The city paid the reseller for the first lease.",
    "sourceIds": [
      "inv-insight-3173",
      "inv-ledger-purchaseorderlinesexpanded-2023",
      "inv-after-flock"
    ],
    "locator": "3173-2023 and PO418802, Falcon equipment lines",
    "period": "November 20, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "eventDay": "2023-11-20",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "insight-falcon",
    "source": "insight-public-sector",
    "target": "flock-falcon",
    "type": "contract",
    "label": "32 fixed readers and eight portable units",
    "evidence": "The order covered two lease years and installation. The repeated annual lines refer to the same equipment.",
    "sourceIds": [
      "inv-insight-3173",
      "inv-ledger-purchaseorderlinesexpanded-2023"
    ],
    "locator": "3173-2023, background. PO418802, six lines.",
    "period": "November 20, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "eventDay": "2023-11-20",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "insight-city-authority",
    "source": "city",
    "target": "insight-public-sector",
    "type": "contract",
    "label": "Up to $275,200.01 for the first lease",
    "evidence": "Council waived bidding and authorized an Insight lease funded by federal pandemic relief. The later cleared payment was $244,800.",
    "sourceIds": [
      "inv-insight-3173",
      "inv-after-flock"
    ],
    "locator": "3173-2023, title and emergency provisions",
    "period": "November 20, 2023",
    "caseId": "alpr",
    "status": "authorized",
    "historical": true,
    "amount": 275200.01,
    "amountLabel": "$275,200.01",
    "unit": "USD authorized lease ceiling",
    "amountIsUpperBound": true,
    "eventDay": "2023-11-20",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "grant-v391-award",
    "source": "ocjs",
    "target": "lpr-grant-v391",
    "type": "money",
    "label": "State grant for Columbus police",
    "evidence": "Ohio signed the $228,000 grant on September 5, 2024. The original award ran from July 1, 2024 through June 30, 2026, with closeout due August 29.",
    "sourceIds": [
      "inv-ohio-grant"
    ],
    "locator": "2024-ST-VCR-V391, p. 1",
    "period": "September 5, 2024",
    "caseId": "alpr",
    "status": "authorized",
    "historical": true,
    "amount": 228000,
    "amountLabel": "$228,000",
    "unit": "USD grant award",
    "moneyKind": "grant-support",
    "eventDay": "2024-09-05",
    "reportId": "flock-emergency"
  },
  {
    "id": "grant-v391-lease",
    "source": "lpr-grant-v391",
    "target": "flock",
    "type": "contract",
    "label": "Funds for the 38-reader lease",
    "evidence": "Columbus authorized the Flock lease against the state grant. The application proposed 32 readers, while Council’s December ordinance authorized 38.",
    "sourceIds": [
      "inv-ohio-grant",
      "flock-contract-2024",
      "inv-emergency"
    ],
    "locator": "3181-2024, §§ 1–5. Grant application, pp. 3, 11 and 13.",
    "period": "December 9, 2024",
    "caseId": "alpr",
    "status": "authorized",
    "historical": true,
    "eventDay": "2024-12-09",
    "reportId": "flock-emergency"
  },
  {
    "id": "police-v391",
    "source": "columbus-police",
    "target": "lpr-grant-v391",
    "type": "leadership",
    "label": "Grant implementation",
    "evidence": "The award names the Division of Police as the implementing agency for the City of Columbus.",
    "sourceIds": [
      "inv-ohio-grant"
    ],
    "locator": "Award, p. 1, implementing agency",
    "period": "September 5, 2024",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "eventDay": "2024-09-05",
    "reportId": "flock-emergency"
  },
  {
    "id": "williams-v391",
    "source": "julie-williams",
    "target": "lpr-grant-v391",
    "type": "leadership",
    "label": "Police grant contact",
    "evidence": "Williams described the planned installations and later told the state that final site selection was still underway in June 2025.",
    "sourceIds": [
      "inv-emergency"
    ],
    "locator": "Approval history, June 30, 2025 email at 9:51 a.m., p. 1",
    "period": "June 30, 2025",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "eventDay": "2025-06-30",
    "reportId": "flock-emergency"
  },
  {
    "id": "gies-v391",
    "source": "ryan-gies",
    "target": "lpr-grant-v391",
    "type": "control",
    "label": "Instructions for the lease budget",
    "evidence": "Gies told police to enter a lease under Other Costs and a purchase under Equipment. The application allocated $165,000 to rent and $63,000 to wiring.",
    "sourceIds": [
      "inv-emergency"
    ],
    "locator": "June 5, 2024 message, pp. 3–4. Application, pp. 11, 13 and 15.",
    "period": "June 5, 2024",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "eventDay": "2024-06-05",
    "reportId": "flock-emergency"
  },
  {
    "id": "williams-cpd",
    "source": "julie-williams",
    "target": "columbus-police",
    "type": "leadership",
    "label": "Police lieutenant on the grant",
    "evidence": "Williams exchanged grant instructions and project updates with Ohio on behalf of Columbus police.",
    "sourceIds": [
      "inv-emergency"
    ],
    "locator": "June 11, 2024 and June 30, 2025 correspondence",
    "period": "2024–2025",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "reportId": "flock-emergency"
  },
  {
    "id": "gies-ocjs",
    "source": "ryan-gies",
    "target": "ocjs",
    "type": "leadership",
    "label": "State grant official",
    "evidence": "Gies sent Ohio’s project-specific instructions to Columbus police for the reader grant.",
    "sourceIds": [
      "inv-emergency"
    ],
    "locator": "June 5 grant instructions",
    "period": "June 5, 2024",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "eventDay": "2024-06-05",
    "reportId": "flock-emergency"
  },
  {
    "id": "adopt-0457-2022",
    "source": "council",
    "target": "columbus-0457-2022",
    "type": "control",
    "label": "Council approval · 7–0",
    "evidence": "Council approved 0457-2022 by a vote of 7–0. Emmanuel V. Remy made the motion and Shayla Favor seconded it.",
    "sourceIds": [
      "inv-axon-0457",
      "inv-vote-573276",
      "inv-history-0457-2022"
    ],
    "locator": "0457-2022, action history and recorded vote",
    "period": "March 28, 2022",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "eventDay": "2022-03-28",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-0457-2022-bankston",
    "source": "bankston",
    "target": "columbus-0457-2022",
    "type": "control",
    "label": "Voted yes on 0457-2022",
    "evidence": "Nicholas Bankston voted yes on Axon camera purchasing agreement.",
    "sourceIds": [
      "inv-vote-573276",
      "inv-history-0457-2022",
      "inv-axon-0457"
    ],
    "locator": "0457-2022, Nicholas Bankston, Affirmative. Recorded vote.",
    "period": "March 28, 2022",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 0457-2022 by a vote of 7–0.",
    "eventDay": "2022-03-28",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-0457-2022-lourdes-barroso-de-padilla",
    "source": "lourdes-barroso-de-padilla",
    "target": "columbus-0457-2022",
    "type": "control",
    "label": "Voted yes on 0457-2022",
    "evidence": "Lourdes Barroso de Padilla voted yes on Axon camera purchasing agreement.",
    "sourceIds": [
      "inv-vote-573276",
      "inv-history-0457-2022",
      "inv-axon-0457"
    ],
    "locator": "0457-2022, Lourdes Barroso De Padilla, Affirmative. Recorded vote.",
    "period": "March 28, 2022",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 0457-2022 by a vote of 7–0.",
    "eventDay": "2022-03-28",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-0457-2022-elizabeth-brown",
    "source": "elizabeth-brown",
    "target": "columbus-0457-2022",
    "type": "control",
    "label": "Voted yes on 0457-2022",
    "evidence": "Elizabeth Brown voted yes on Axon camera purchasing agreement.",
    "sourceIds": [
      "inv-vote-573276",
      "inv-history-0457-2022",
      "inv-axon-0457"
    ],
    "locator": "0457-2022, Elizabeth Brown, Affirmative. Recorded vote.",
    "period": "March 28, 2022",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 0457-2022 by a vote of 7–0.",
    "eventDay": "2022-03-28",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-0457-2022-dorans",
    "source": "dorans",
    "target": "columbus-0457-2022",
    "type": "control",
    "label": "Voted yes on 0457-2022",
    "evidence": "Rob Dorans voted yes on Axon camera purchasing agreement.",
    "sourceIds": [
      "inv-vote-573276",
      "inv-history-0457-2022",
      "inv-axon-0457"
    ],
    "locator": "0457-2022, Rob Dorans, Affirmative. Recorded vote.",
    "period": "March 28, 2022",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 0457-2022 by a vote of 7–0.",
    "eventDay": "2022-03-28",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-0457-2022-shayla-favor",
    "source": "shayla-favor",
    "target": "columbus-0457-2022",
    "type": "control",
    "label": "Seconded 0457-2022",
    "evidence": "Shayla Favor seconded the motion and voted yes on Axon camera purchasing agreement.",
    "sourceIds": [
      "inv-vote-573276",
      "inv-history-0457-2022",
      "inv-axon-0457"
    ],
    "locator": "0457-2022, Shayla Favor, Affirmative. Recorded vote.",
    "period": "March 28, 2022",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 0457-2022 by a vote of 7–0.",
    "eventDay": "2022-03-28",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-0457-2022-emmanuel-remy",
    "source": "emmanuel-remy",
    "target": "columbus-0457-2022",
    "type": "control",
    "label": "Moved approval of 0457-2022",
    "evidence": "Emmanuel Remy moved to approve 0457-2022 and voted yes. Axon camera purchasing agreement.",
    "sourceIds": [
      "inv-vote-573276",
      "inv-history-0457-2022",
      "inv-axon-0457"
    ],
    "locator": "0457-2022, Emmanuel V. Remy, Affirmative. Recorded vote.",
    "period": "March 28, 2022",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 0457-2022 by a vote of 7–0.",
    "eventDay": "2022-03-28",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-0457-2022-hardin",
    "source": "hardin",
    "target": "columbus-0457-2022",
    "type": "control",
    "label": "Voted yes on 0457-2022",
    "evidence": "Shannon Hardin voted yes on Axon camera purchasing agreement.",
    "sourceIds": [
      "inv-vote-573276",
      "inv-history-0457-2022",
      "inv-axon-0457"
    ],
    "locator": "0457-2022, Shannon G. Hardin, Affirmative. Recorded vote.",
    "period": "March 28, 2022",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 0457-2022 by a vote of 7–0.",
    "eventDay": "2022-03-28",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "vendor-0457-2022",
    "source": "columbus-0457-2022",
    "target": "axon",
    "type": "contract",
    "label": "Police equipment purchasing option",
    "evidence": "Council named Axon Enterprise in 0457-2022. The measure covered police equipment purchasing option.",
    "sourceIds": [
      "inv-axon-0457"
    ],
    "locator": "0457-2022, summary and authorizing sections",
    "period": "March 28, 2022",
    "caseId": "alpr",
    "status": "authorized",
    "historical": true,
    "eventDay": "2022-03-28",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "adopt-3173-2023",
    "source": "council",
    "target": "columbus-3173-2023",
    "type": "control",
    "label": "Consent agenda passed 7–0",
    "evidence": "Council included 3173-2023 in a consent package that passed 7–0.",
    "sourceIds": [
      "inv-insight-3173",
      "inv-vote-600012",
      "inv-history-3173-2023"
    ],
    "locator": "3173-2023, action history and recorded vote",
    "period": "November 20, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "eventDay": "2023-11-20",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-3173-2023-bankston",
    "source": "bankston",
    "target": "columbus-3173-2023",
    "type": "control",
    "label": "Consent vote including 3173-2023",
    "evidence": "Nicholas Bankston voted yes on the consent agenda that included Insight plate-reader lease.",
    "sourceIds": [
      "inv-vote-600012",
      "inv-history-3173-2023",
      "inv-insight-3173"
    ],
    "locator": "3173-2023, Nicholas Bankston, Affirmative. Consent agenda.",
    "period": "November 20, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-11-20",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-3173-2023-lourdes-barroso-de-padilla",
    "source": "lourdes-barroso-de-padilla",
    "target": "columbus-3173-2023",
    "type": "control",
    "label": "Consent vote including 3173-2023",
    "evidence": "Lourdes Barroso de Padilla voted yes on the consent agenda that included Insight plate-reader lease.",
    "sourceIds": [
      "inv-vote-600012",
      "inv-history-3173-2023",
      "inv-insight-3173"
    ],
    "locator": "3173-2023, Lourdes Barroso De Padilla, Affirmative. Consent agenda.",
    "period": "November 20, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-11-20",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-3173-2023-mitchell-j-brown",
    "source": "mitchell-j-brown",
    "target": "columbus-3173-2023",
    "type": "control",
    "label": "Consent vote including 3173-2023",
    "evidence": "Mitchell J. Brown voted yes on the consent agenda that included Insight plate-reader lease.",
    "sourceIds": [
      "inv-vote-600012",
      "inv-history-3173-2023",
      "inv-insight-3173"
    ],
    "locator": "3173-2023, Mitchell Brown, Affirmative. Consent agenda.",
    "period": "November 20, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-11-20",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-3173-2023-dorans",
    "source": "dorans",
    "target": "columbus-3173-2023",
    "type": "control",
    "label": "Consent vote including 3173-2023",
    "evidence": "Rob Dorans voted yes on the consent agenda that included Insight plate-reader lease.",
    "sourceIds": [
      "inv-vote-600012",
      "inv-history-3173-2023",
      "inv-insight-3173"
    ],
    "locator": "3173-2023, Rob Dorans, Affirmative. Consent agenda.",
    "period": "November 20, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-11-20",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-3173-2023-shayla-favor",
    "source": "shayla-favor",
    "target": "columbus-3173-2023",
    "type": "control",
    "label": "Consent vote including 3173-2023",
    "evidence": "Shayla Favor voted yes on the consent agenda that included Insight plate-reader lease.",
    "sourceIds": [
      "inv-vote-600012",
      "inv-history-3173-2023",
      "inv-insight-3173"
    ],
    "locator": "3173-2023, Shayla Favor, Affirmative. Consent agenda.",
    "period": "November 20, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-11-20",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-3173-2023-emmanuel-remy",
    "source": "emmanuel-remy",
    "target": "columbus-3173-2023",
    "type": "control",
    "label": "Consent vote including 3173-2023",
    "evidence": "Emmanuel Remy voted yes on the consent agenda that included Insight plate-reader lease.",
    "sourceIds": [
      "inv-vote-600012",
      "inv-history-3173-2023",
      "inv-insight-3173"
    ],
    "locator": "3173-2023, Emmanuel V. Remy, Affirmative. Consent agenda.",
    "period": "November 20, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-11-20",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-3173-2023-hardin",
    "source": "hardin",
    "target": "columbus-3173-2023",
    "type": "control",
    "label": "Consent vote including 3173-2023",
    "evidence": "Shannon Hardin voted yes on the consent agenda that included Insight plate-reader lease.",
    "sourceIds": [
      "inv-vote-600012",
      "inv-history-3173-2023",
      "inv-insight-3173"
    ],
    "locator": "3173-2023, Shannon G. Hardin, Affirmative. Consent agenda.",
    "period": "November 20, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-11-20",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "vendor-3173-2023",
    "source": "columbus-3173-2023",
    "target": "insight-public-sector",
    "type": "contract",
    "label": "Reseller for the first camera lease",
    "evidence": "Council named Insight Public Sector in 3173-2023. The measure covered reseller for the first camera lease.",
    "sourceIds": [
      "inv-insight-3173"
    ],
    "locator": "3173-2023, summary and authorizing sections",
    "period": "November 20, 2023",
    "caseId": "alpr",
    "status": "authorized",
    "historical": true,
    "eventDay": "2023-11-20",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "adopt-3181-2024",
    "source": "council",
    "target": "columbus-3181-2024",
    "type": "control",
    "label": "Council approval · 8–0",
    "evidence": "Council approved 3181-2024 by a vote of 8–0. Emmanuel V. Remy made the motion and Lourdes Barroso De Padilla seconded it.",
    "sourceIds": [
      "flock-contract-2024",
      "inv-vote-616397",
      "inv-history-3181-2024"
    ],
    "locator": "3181-2024, action history and recorded vote",
    "period": "December 9, 2024",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "eventDay": "2024-12-09",
    "reportId": "flock-emergency"
  },
  {
    "id": "roll-3181-2024-lourdes-barroso-de-padilla",
    "source": "lourdes-barroso-de-padilla",
    "target": "columbus-3181-2024",
    "type": "control",
    "label": "Seconded 3181-2024",
    "evidence": "Lourdes Barroso de Padilla seconded the motion and voted yes on Flock’s 38-reader lease.",
    "sourceIds": [
      "inv-vote-616397",
      "inv-history-3181-2024",
      "flock-contract-2024"
    ],
    "locator": "3181-2024, Lourdes Barroso De Padilla, Affirmative. Recorded vote.",
    "period": "December 9, 2024",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 3181-2024 by a vote of 8–0.",
    "eventDay": "2024-12-09",
    "reportId": "flock-emergency"
  },
  {
    "id": "roll-3181-2024-nancy-day-achauer",
    "source": "nancy-day-achauer",
    "target": "columbus-3181-2024",
    "type": "control",
    "label": "Voted yes on 3181-2024",
    "evidence": "Nancy Day-Achauer voted yes on Flock’s 38-reader lease.",
    "sourceIds": [
      "inv-vote-616397",
      "inv-history-3181-2024",
      "flock-contract-2024"
    ],
    "locator": "3181-2024, Nancy Day-Achauer, Affirmative. Recorded vote.",
    "period": "December 9, 2024",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 3181-2024 by a vote of 8–0.",
    "eventDay": "2024-12-09",
    "reportId": "flock-emergency"
  },
  {
    "id": "roll-3181-2024-dorans",
    "source": "dorans",
    "target": "columbus-3181-2024",
    "type": "control",
    "label": "Voted yes on 3181-2024",
    "evidence": "Rob Dorans voted yes on Flock’s 38-reader lease.",
    "sourceIds": [
      "inv-vote-616397",
      "inv-history-3181-2024",
      "flock-contract-2024"
    ],
    "locator": "3181-2024, Rob Dorans, Affirmative. Recorded vote.",
    "period": "December 9, 2024",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 3181-2024 by a vote of 8–0.",
    "eventDay": "2024-12-09",
    "reportId": "flock-emergency"
  },
  {
    "id": "roll-3181-2024-shayla-favor",
    "source": "shayla-favor",
    "target": "columbus-3181-2024",
    "type": "control",
    "label": "Voted yes on 3181-2024",
    "evidence": "Shayla Favor voted yes on Flock’s 38-reader lease.",
    "sourceIds": [
      "inv-vote-616397",
      "inv-history-3181-2024",
      "flock-contract-2024"
    ],
    "locator": "3181-2024, Shayla Favor, Affirmative. Recorded vote.",
    "period": "December 9, 2024",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 3181-2024 by a vote of 8–0.",
    "eventDay": "2024-12-09",
    "reportId": "flock-emergency"
  },
  {
    "id": "roll-3181-2024-melissa-green",
    "source": "melissa-green",
    "target": "columbus-3181-2024",
    "type": "control",
    "label": "Voted yes on 3181-2024",
    "evidence": "Melissa Green voted yes on Flock’s 38-reader lease.",
    "sourceIds": [
      "inv-vote-616397",
      "inv-history-3181-2024",
      "flock-contract-2024"
    ],
    "locator": "3181-2024, Melissa Green, Affirmative. Recorded vote.",
    "period": "December 9, 2024",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 3181-2024 by a vote of 8–0.",
    "eventDay": "2024-12-09",
    "reportId": "flock-emergency"
  },
  {
    "id": "roll-3181-2024-emmanuel-remy",
    "source": "emmanuel-remy",
    "target": "columbus-3181-2024",
    "type": "control",
    "label": "Moved approval of 3181-2024",
    "evidence": "Emmanuel Remy moved to approve 3181-2024 and voted yes. Flock’s 38-reader lease.",
    "sourceIds": [
      "inv-vote-616397",
      "inv-history-3181-2024",
      "flock-contract-2024"
    ],
    "locator": "3181-2024, Emmanuel V. Remy, Affirmative. Recorded vote.",
    "period": "December 9, 2024",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 3181-2024 by a vote of 8–0.",
    "eventDay": "2024-12-09",
    "reportId": "flock-emergency"
  },
  {
    "id": "roll-3181-2024-christopher-wyche",
    "source": "christopher-wyche",
    "target": "columbus-3181-2024",
    "type": "control",
    "label": "Voted yes on 3181-2024",
    "evidence": "Christopher Wyche voted yes on Flock’s 38-reader lease.",
    "sourceIds": [
      "inv-vote-616397",
      "inv-history-3181-2024",
      "flock-contract-2024"
    ],
    "locator": "3181-2024, Christopher Wyche, Affirmative. Recorded vote.",
    "period": "December 9, 2024",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 3181-2024 by a vote of 8–0.",
    "eventDay": "2024-12-09",
    "reportId": "flock-emergency"
  },
  {
    "id": "roll-3181-2024-hardin",
    "source": "hardin",
    "target": "columbus-3181-2024",
    "type": "control",
    "label": "Voted yes on 3181-2024",
    "evidence": "Shannon Hardin voted yes on Flock’s 38-reader lease.",
    "sourceIds": [
      "inv-vote-616397",
      "inv-history-3181-2024",
      "flock-contract-2024"
    ],
    "locator": "3181-2024, Shannon G. Hardin, Affirmative. Recorded vote.",
    "period": "December 9, 2024",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 3181-2024 by a vote of 8–0.",
    "eventDay": "2024-12-09",
    "reportId": "flock-emergency"
  },
  {
    "id": "vendor-3181-2024",
    "source": "columbus-3181-2024",
    "target": "flock",
    "type": "contract",
    "label": "Direct lease and bidding waiver",
    "evidence": "Council named Flock Safety in 3181-2024. The measure covered direct lease and bidding waiver.",
    "sourceIds": [
      "flock-contract-2024"
    ],
    "locator": "3181-2024, summary and authorizing sections",
    "period": "December 9, 2024",
    "caseId": "alpr",
    "status": "authorized",
    "historical": true,
    "eventDay": "2024-12-09",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "adopt-1510-2025",
    "source": "council",
    "target": "columbus-1510-2025",
    "type": "control",
    "label": "Consent agenda passed 9–0",
    "evidence": "Council included 1510-2025 in a consent package that passed 9–0.",
    "sourceIds": [
      "forcemetrics-trial-2025",
      "inv-vote-625032",
      "inv-history-1510-2025"
    ],
    "locator": "1510-2025, action history and recorded vote",
    "period": "June 23, 2025",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "eventDay": "2025-06-23",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-1510-2025-bankston",
    "source": "bankston",
    "target": "columbus-1510-2025",
    "type": "control",
    "label": "Consent vote including 1510-2025",
    "evidence": "Nicholas Bankston voted yes on the consent agenda that included ForceMetrics trial.",
    "sourceIds": [
      "inv-vote-625032",
      "inv-history-1510-2025",
      "forcemetrics-trial-2025"
    ],
    "locator": "1510-2025, Nicholas Bankston, Affirmative. Consent agenda.",
    "period": "June 23, 2025",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2025-06-23",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-1510-2025-lourdes-barroso-de-padilla",
    "source": "lourdes-barroso-de-padilla",
    "target": "columbus-1510-2025",
    "type": "control",
    "label": "Consent vote including 1510-2025",
    "evidence": "Lourdes Barroso de Padilla voted yes on the consent agenda that included ForceMetrics trial.",
    "sourceIds": [
      "inv-vote-625032",
      "inv-history-1510-2025",
      "forcemetrics-trial-2025"
    ],
    "locator": "1510-2025, Lourdes Barroso De Padilla, Affirmative. Consent agenda.",
    "period": "June 23, 2025",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2025-06-23",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-1510-2025-otto-beatty-iii",
    "source": "otto-beatty-iii",
    "target": "columbus-1510-2025",
    "type": "control",
    "label": "Consent vote including 1510-2025",
    "evidence": "Otto Beatty III voted yes on the consent agenda that included ForceMetrics trial.",
    "sourceIds": [
      "inv-vote-625032",
      "inv-history-1510-2025",
      "forcemetrics-trial-2025"
    ],
    "locator": "1510-2025, Otto Beatty III, Affirmative. Consent agenda.",
    "period": "June 23, 2025",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2025-06-23",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-1510-2025-nancy-day-achauer",
    "source": "nancy-day-achauer",
    "target": "columbus-1510-2025",
    "type": "control",
    "label": "Consent vote including 1510-2025",
    "evidence": "Nancy Day-Achauer voted yes on the consent agenda that included ForceMetrics trial.",
    "sourceIds": [
      "inv-vote-625032",
      "inv-history-1510-2025",
      "forcemetrics-trial-2025"
    ],
    "locator": "1510-2025, Nancy Day-Achauer, Affirmative. Consent agenda.",
    "period": "June 23, 2025",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2025-06-23",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-1510-2025-dorans",
    "source": "dorans",
    "target": "columbus-1510-2025",
    "type": "control",
    "label": "Consent vote including 1510-2025",
    "evidence": "Rob Dorans voted yes on the consent agenda that included ForceMetrics trial.",
    "sourceIds": [
      "inv-vote-625032",
      "inv-history-1510-2025",
      "forcemetrics-trial-2025"
    ],
    "locator": "1510-2025, Rob Dorans, Affirmative. Consent agenda.",
    "period": "June 23, 2025",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2025-06-23",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-1510-2025-melissa-green",
    "source": "melissa-green",
    "target": "columbus-1510-2025",
    "type": "control",
    "label": "Consent vote including 1510-2025",
    "evidence": "Melissa Green voted yes on the consent agenda that included ForceMetrics trial.",
    "sourceIds": [
      "inv-vote-625032",
      "inv-history-1510-2025",
      "forcemetrics-trial-2025"
    ],
    "locator": "1510-2025, Melissa Green, Affirmative. Consent agenda.",
    "period": "June 23, 2025",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2025-06-23",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-1510-2025-emmanuel-remy",
    "source": "emmanuel-remy",
    "target": "columbus-1510-2025",
    "type": "control",
    "label": "Consent vote including 1510-2025",
    "evidence": "Emmanuel Remy voted yes on the consent agenda that included ForceMetrics trial.",
    "sourceIds": [
      "inv-vote-625032",
      "inv-history-1510-2025",
      "forcemetrics-trial-2025"
    ],
    "locator": "1510-2025, Emmanuel V. Remy, Affirmative. Consent agenda.",
    "period": "June 23, 2025",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2025-06-23",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-1510-2025-christopher-wyche",
    "source": "christopher-wyche",
    "target": "columbus-1510-2025",
    "type": "control",
    "label": "Consent vote including 1510-2025",
    "evidence": "Christopher Wyche voted yes on the consent agenda that included ForceMetrics trial.",
    "sourceIds": [
      "inv-vote-625032",
      "inv-history-1510-2025",
      "forcemetrics-trial-2025"
    ],
    "locator": "1510-2025, Christopher Wyche, Affirmative. Consent agenda.",
    "period": "June 23, 2025",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2025-06-23",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-1510-2025-hardin",
    "source": "hardin",
    "target": "columbus-1510-2025",
    "type": "control",
    "label": "Consent vote including 1510-2025",
    "evidence": "Shannon Hardin voted yes on the consent agenda that included ForceMetrics trial.",
    "sourceIds": [
      "inv-vote-625032",
      "inv-history-1510-2025",
      "forcemetrics-trial-2025"
    ],
    "locator": "1510-2025, Shannon G. Hardin, Affirmative. Consent agenda.",
    "period": "June 23, 2025",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2025-06-23",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "vendor-1510-2025",
    "source": "columbus-1510-2025",
    "target": "forcemetrics",
    "type": "contract",
    "label": "Free one-year software trial",
    "evidence": "Council named ForceMetrics in 1510-2025. The measure covered free one-year software trial.",
    "sourceIds": [
      "forcemetrics-trial-2025"
    ],
    "locator": "1510-2025, summary and authorizing sections",
    "period": "June 23, 2025",
    "caseId": "alpr",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-06-23",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "adopt-1499-2026",
    "source": "council",
    "target": "columbus-1499-2026",
    "type": "control",
    "label": "Council approval · 8–0",
    "evidence": "Council approved 1499-2026 by a vote of 8–0. Emmanuel V. Remy made the motion and Lourdes Barroso De Padilla seconded it.",
    "sourceIds": [
      "vigilant-contract-2026",
      "inv-vote-641516",
      "inv-history-1499-2026"
    ],
    "locator": "1499-2026, action history and recorded vote",
    "period": "June 1, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "eventDay": "2026-06-01",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-1499-2026-bankston",
    "source": "bankston",
    "target": "columbus-1499-2026",
    "type": "control",
    "label": "Voted yes on 1499-2026",
    "evidence": "Nicholas Bankston voted yes on Vigilant plate reader subscriptions.",
    "sourceIds": [
      "inv-vote-641516",
      "inv-history-1499-2026",
      "vigilant-contract-2026"
    ],
    "locator": "1499-2026, Nicholas Bankston, Affirmative. Recorded vote.",
    "period": "June 1, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 1499-2026 by a vote of 8–0.",
    "eventDay": "2026-06-01",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-1499-2026-lourdes-barroso-de-padilla",
    "source": "lourdes-barroso-de-padilla",
    "target": "columbus-1499-2026",
    "type": "control",
    "label": "Seconded 1499-2026",
    "evidence": "Lourdes Barroso de Padilla seconded the motion and voted yes on Vigilant plate reader subscriptions.",
    "sourceIds": [
      "inv-vote-641516",
      "inv-history-1499-2026",
      "vigilant-contract-2026"
    ],
    "locator": "1499-2026, Lourdes Barroso De Padilla, Affirmative. Recorded vote.",
    "period": "June 1, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 1499-2026 by a vote of 8–0.",
    "eventDay": "2026-06-01",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-1499-2026-nancy-day-achauer",
    "source": "nancy-day-achauer",
    "target": "columbus-1499-2026",
    "type": "control",
    "label": "Voted yes on 1499-2026",
    "evidence": "Nancy Day-Achauer voted yes on Vigilant plate reader subscriptions.",
    "sourceIds": [
      "inv-vote-641516",
      "inv-history-1499-2026",
      "vigilant-contract-2026"
    ],
    "locator": "1499-2026, Nancy Day-Achauer, Affirmative. Recorded vote.",
    "period": "June 1, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 1499-2026 by a vote of 8–0.",
    "eventDay": "2026-06-01",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-1499-2026-dorans",
    "source": "dorans",
    "target": "columbus-1499-2026",
    "type": "control",
    "label": "Voted yes on 1499-2026",
    "evidence": "Rob Dorans voted yes on Vigilant plate reader subscriptions.",
    "sourceIds": [
      "inv-vote-641516",
      "inv-history-1499-2026",
      "vigilant-contract-2026"
    ],
    "locator": "1499-2026, Rob Dorans, Affirmative. Recorded vote.",
    "period": "June 1, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 1499-2026 by a vote of 8–0.",
    "eventDay": "2026-06-01",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-1499-2026-melissa-green",
    "source": "melissa-green",
    "target": "columbus-1499-2026",
    "type": "control",
    "label": "Voted yes on 1499-2026",
    "evidence": "Melissa Green voted yes on Vigilant plate reader subscriptions.",
    "sourceIds": [
      "inv-vote-641516",
      "inv-history-1499-2026",
      "vigilant-contract-2026"
    ],
    "locator": "1499-2026, Melissa Green, Affirmative. Recorded vote.",
    "period": "June 1, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 1499-2026 by a vote of 8–0.",
    "eventDay": "2026-06-01",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-1499-2026-emmanuel-remy",
    "source": "emmanuel-remy",
    "target": "columbus-1499-2026",
    "type": "control",
    "label": "Moved approval of 1499-2026",
    "evidence": "Emmanuel Remy moved to approve 1499-2026 and voted yes. Vigilant plate reader subscriptions.",
    "sourceIds": [
      "inv-vote-641516",
      "inv-history-1499-2026",
      "vigilant-contract-2026"
    ],
    "locator": "1499-2026, Emmanuel V. Remy, Affirmative. Recorded vote.",
    "period": "June 1, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 1499-2026 by a vote of 8–0.",
    "eventDay": "2026-06-01",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-1499-2026-tiara-ross",
    "source": "tiara-ross",
    "target": "columbus-1499-2026",
    "type": "control",
    "label": "Voted yes on 1499-2026",
    "evidence": "Tiara Ross voted yes on Vigilant plate reader subscriptions.",
    "sourceIds": [
      "inv-vote-641516",
      "inv-history-1499-2026",
      "vigilant-contract-2026"
    ],
    "locator": "1499-2026, Tiara Ross, Affirmative. Recorded vote.",
    "period": "June 1, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 1499-2026 by a vote of 8–0.",
    "eventDay": "2026-06-01",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-1499-2026-christopher-wyche",
    "source": "christopher-wyche",
    "target": "columbus-1499-2026",
    "type": "control",
    "label": "Voted yes on 1499-2026",
    "evidence": "Christopher Wyche voted yes on Vigilant plate reader subscriptions.",
    "sourceIds": [
      "inv-vote-641516",
      "inv-history-1499-2026",
      "vigilant-contract-2026"
    ],
    "locator": "1499-2026, Christopher Wyche, Affirmative. Recorded vote.",
    "period": "June 1, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 1499-2026 by a vote of 8–0.",
    "eventDay": "2026-06-01",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "vendor-1499-2026",
    "source": "columbus-1499-2026",
    "target": "motorola-vigilant",
    "type": "contract",
    "label": "Commercial data subscriptions",
    "evidence": "Council named Motorola Solutions / Vigilant in 1499-2026. The measure covered commercial data subscriptions.",
    "sourceIds": [
      "vigilant-contract-2026"
    ],
    "locator": "1499-2026, summary and authorizing sections",
    "period": "June 1, 2026",
    "caseId": "alpr",
    "status": "authorized",
    "historical": true,
    "eventDay": "2026-06-01",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "adopt-1759-2026",
    "source": "council",
    "target": "columbus-1759-2026",
    "type": "control",
    "label": "Council approval · 9–0",
    "evidence": "Council approved 1759-2026 by a vote of 9–0. Emmanuel V. Remy made the motion and Melissa Green seconded it.",
    "sourceIds": [
      "inv-axon-1759",
      "inv-vote-642759",
      "inv-history-1759-2026"
    ],
    "locator": "1759-2026, action history and recorded vote",
    "period": "June 22, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "eventDay": "2026-06-22",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-1759-2026-bankston",
    "source": "bankston",
    "target": "columbus-1759-2026",
    "type": "control",
    "label": "Voted yes on 1759-2026",
    "evidence": "Nicholas Bankston voted yes on Axon equipment and support.",
    "sourceIds": [
      "inv-vote-642759",
      "inv-history-1759-2026",
      "inv-axon-1759"
    ],
    "locator": "1759-2026, Nicholas Bankston, Affirmative. Recorded vote.",
    "period": "June 22, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 1759-2026 by a vote of 9–0.",
    "eventDay": "2026-06-22",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-1759-2026-lourdes-barroso-de-padilla",
    "source": "lourdes-barroso-de-padilla",
    "target": "columbus-1759-2026",
    "type": "control",
    "label": "Voted yes on 1759-2026",
    "evidence": "Lourdes Barroso de Padilla voted yes on Axon equipment and support.",
    "sourceIds": [
      "inv-vote-642759",
      "inv-history-1759-2026",
      "inv-axon-1759"
    ],
    "locator": "1759-2026, Lourdes Barroso De Padilla, Affirmative. Recorded vote.",
    "period": "June 22, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 1759-2026 by a vote of 9–0.",
    "eventDay": "2026-06-22",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-1759-2026-nancy-day-achauer",
    "source": "nancy-day-achauer",
    "target": "columbus-1759-2026",
    "type": "control",
    "label": "Voted yes on 1759-2026",
    "evidence": "Nancy Day-Achauer voted yes on Axon equipment and support.",
    "sourceIds": [
      "inv-vote-642759",
      "inv-history-1759-2026",
      "inv-axon-1759"
    ],
    "locator": "1759-2026, Nancy Day-Achauer, Affirmative. Recorded vote.",
    "period": "June 22, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 1759-2026 by a vote of 9–0.",
    "eventDay": "2026-06-22",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-1759-2026-dorans",
    "source": "dorans",
    "target": "columbus-1759-2026",
    "type": "control",
    "label": "Voted yes on 1759-2026",
    "evidence": "Rob Dorans voted yes on Axon equipment and support.",
    "sourceIds": [
      "inv-vote-642759",
      "inv-history-1759-2026",
      "inv-axon-1759"
    ],
    "locator": "1759-2026, Rob Dorans, Affirmative. Recorded vote.",
    "period": "June 22, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 1759-2026 by a vote of 9–0.",
    "eventDay": "2026-06-22",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-1759-2026-melissa-green",
    "source": "melissa-green",
    "target": "columbus-1759-2026",
    "type": "control",
    "label": "Seconded 1759-2026",
    "evidence": "Melissa Green seconded the motion and voted yes on Axon equipment and support.",
    "sourceIds": [
      "inv-vote-642759",
      "inv-history-1759-2026",
      "inv-axon-1759"
    ],
    "locator": "1759-2026, Melissa Green, Affirmative. Recorded vote.",
    "period": "June 22, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 1759-2026 by a vote of 9–0.",
    "eventDay": "2026-06-22",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-1759-2026-emmanuel-remy",
    "source": "emmanuel-remy",
    "target": "columbus-1759-2026",
    "type": "control",
    "label": "Moved approval of 1759-2026",
    "evidence": "Emmanuel Remy moved to approve 1759-2026 and voted yes. Axon equipment and support.",
    "sourceIds": [
      "inv-vote-642759",
      "inv-history-1759-2026",
      "inv-axon-1759"
    ],
    "locator": "1759-2026, Emmanuel V. Remy, Affirmative. Recorded vote.",
    "period": "June 22, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 1759-2026 by a vote of 9–0.",
    "eventDay": "2026-06-22",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-1759-2026-tiara-ross",
    "source": "tiara-ross",
    "target": "columbus-1759-2026",
    "type": "control",
    "label": "Voted yes on 1759-2026",
    "evidence": "Tiara Ross voted yes on Axon equipment and support.",
    "sourceIds": [
      "inv-vote-642759",
      "inv-history-1759-2026",
      "inv-axon-1759"
    ],
    "locator": "1759-2026, Tiara Ross, Affirmative. Recorded vote.",
    "period": "June 22, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 1759-2026 by a vote of 9–0.",
    "eventDay": "2026-06-22",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-1759-2026-christopher-wyche",
    "source": "christopher-wyche",
    "target": "columbus-1759-2026",
    "type": "control",
    "label": "Voted yes on 1759-2026",
    "evidence": "Christopher Wyche voted yes on Axon equipment and support.",
    "sourceIds": [
      "inv-vote-642759",
      "inv-history-1759-2026",
      "inv-axon-1759"
    ],
    "locator": "1759-2026, Christopher Wyche, Affirmative. Recorded vote.",
    "period": "June 22, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 1759-2026 by a vote of 9–0.",
    "eventDay": "2026-06-22",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-1759-2026-hardin",
    "source": "hardin",
    "target": "columbus-1759-2026",
    "type": "control",
    "label": "Voted yes on 1759-2026",
    "evidence": "Shannon Hardin voted yes on Axon equipment and support.",
    "sourceIds": [
      "inv-vote-642759",
      "inv-history-1759-2026",
      "inv-axon-1759"
    ],
    "locator": "1759-2026, Shannon G. Hardin, Affirmative. Recorded vote.",
    "period": "June 22, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 1759-2026 by a vote of 9–0.",
    "eventDay": "2026-06-22",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "vendor-1759-2026",
    "source": "columbus-1759-2026",
    "target": "axon",
    "type": "contract",
    "label": "Lease, maintenance and software",
    "evidence": "Council named Axon Enterprise in 1759-2026. The measure covered lease, maintenance and software.",
    "sourceIds": [
      "inv-axon-1759"
    ],
    "locator": "1759-2026, summary and authorizing sections",
    "period": "June 22, 2026",
    "caseId": "alpr",
    "status": "authorized",
    "historical": true,
    "eventDay": "2026-06-22",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "adopt-3360-2026",
    "source": "council",
    "target": "columbus-3360-2026",
    "type": "control",
    "label": "Council approval · 8–0",
    "evidence": "Council approved 3360-2026 by a vote of 8–0. Emmanuel V. Remy made the motion and Christopher Wyche seconded it.",
    "sourceIds": [
      "inv-axon-3360",
      "inv-vote-649370",
      "inv-history-3360-2026"
    ],
    "locator": "3360-2026, action history and recorded vote",
    "period": "December 14, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "eventDay": "2026-12-14",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-3360-2026-lourdes-barroso-de-padilla",
    "source": "lourdes-barroso-de-padilla",
    "target": "columbus-3360-2026",
    "type": "control",
    "label": "Voted yes on 3360-2026",
    "evidence": "Lourdes Barroso de Padilla voted yes on Axon and Fusus package.",
    "sourceIds": [
      "inv-vote-649370",
      "inv-history-3360-2026",
      "inv-axon-3360"
    ],
    "locator": "3360-2026, Lourdes Barroso De Padilla, Affirmative. Recorded vote.",
    "period": "December 14, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 3360-2026 by a vote of 8–0.",
    "eventDay": "2026-12-14",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-3360-2026-nancy-day-achauer",
    "source": "nancy-day-achauer",
    "target": "columbus-3360-2026",
    "type": "control",
    "label": "Voted yes on 3360-2026",
    "evidence": "Nancy Day-Achauer voted yes on Axon and Fusus package.",
    "sourceIds": [
      "inv-vote-649370",
      "inv-history-3360-2026",
      "inv-axon-3360"
    ],
    "locator": "3360-2026, Nancy Day-Achauer, Affirmative. Recorded vote.",
    "period": "December 14, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 3360-2026 by a vote of 8–0.",
    "eventDay": "2026-12-14",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-3360-2026-dorans",
    "source": "dorans",
    "target": "columbus-3360-2026",
    "type": "control",
    "label": "Voted yes on 3360-2026",
    "evidence": "Rob Dorans voted yes on Axon and Fusus package.",
    "sourceIds": [
      "inv-vote-649370",
      "inv-history-3360-2026",
      "inv-axon-3360"
    ],
    "locator": "3360-2026, Rob Dorans, Affirmative. Recorded vote.",
    "period": "December 14, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 3360-2026 by a vote of 8–0.",
    "eventDay": "2026-12-14",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-3360-2026-melissa-green",
    "source": "melissa-green",
    "target": "columbus-3360-2026",
    "type": "control",
    "label": "Voted yes on 3360-2026",
    "evidence": "Melissa Green voted yes on Axon and Fusus package.",
    "sourceIds": [
      "inv-vote-649370",
      "inv-history-3360-2026",
      "inv-axon-3360"
    ],
    "locator": "3360-2026, Melissa Green, Affirmative. Recorded vote.",
    "period": "December 14, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 3360-2026 by a vote of 8–0.",
    "eventDay": "2026-12-14",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-3360-2026-emmanuel-remy",
    "source": "emmanuel-remy",
    "target": "columbus-3360-2026",
    "type": "control",
    "label": "Moved approval of 3360-2026",
    "evidence": "Emmanuel Remy moved to approve 3360-2026 and voted yes. Axon and Fusus package.",
    "sourceIds": [
      "inv-vote-649370",
      "inv-history-3360-2026",
      "inv-axon-3360"
    ],
    "locator": "3360-2026, Emmanuel V. Remy, Affirmative. Recorded vote.",
    "period": "December 14, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 3360-2026 by a vote of 8–0.",
    "eventDay": "2026-12-14",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-3360-2026-tiara-ross",
    "source": "tiara-ross",
    "target": "columbus-3360-2026",
    "type": "control",
    "label": "Voted yes on 3360-2026",
    "evidence": "Tiara Ross voted yes on Axon and Fusus package.",
    "sourceIds": [
      "inv-vote-649370",
      "inv-history-3360-2026",
      "inv-axon-3360"
    ],
    "locator": "3360-2026, Tiara Ross, Affirmative. Recorded vote.",
    "period": "December 14, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 3360-2026 by a vote of 8–0.",
    "eventDay": "2026-12-14",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-3360-2026-christopher-wyche",
    "source": "christopher-wyche",
    "target": "columbus-3360-2026",
    "type": "control",
    "label": "Seconded 3360-2026",
    "evidence": "Christopher Wyche seconded the motion and voted yes on Axon and Fusus package.",
    "sourceIds": [
      "inv-vote-649370",
      "inv-history-3360-2026",
      "inv-axon-3360"
    ],
    "locator": "3360-2026, Christopher Wyche, Affirmative. Recorded vote.",
    "period": "December 14, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 3360-2026 by a vote of 8–0.",
    "eventDay": "2026-12-14",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roll-3360-2026-hardin",
    "source": "hardin",
    "target": "columbus-3360-2026",
    "type": "control",
    "label": "Voted yes on 3360-2026",
    "evidence": "Shannon Hardin voted yes on Axon and Fusus package.",
    "sourceIds": [
      "inv-vote-649370",
      "inv-history-3360-2026",
      "inv-axon-3360"
    ],
    "locator": "3360-2026, Shannon G. Hardin, Affirmative. Recorded vote.",
    "period": "December 14, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "context": "Council approved 3360-2026 by a vote of 8–0.",
    "eventDay": "2026-12-14",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "vendor-3360-2026",
    "source": "columbus-3360-2026",
    "target": "axon",
    "type": "contract",
    "label": "Five-year expansion with annual appropriations",
    "evidence": "Council named Axon Enterprise in 3360-2026. The measure covered five-year expansion with annual appropriations.",
    "sourceIds": [
      "inv-axon-3360"
    ],
    "locator": "3360-2026, summary and authorizing sections",
    "period": "December 14, 2026",
    "caseId": "alpr",
    "status": "authorized",
    "historical": true,
    "eventDay": "2026-12-14",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "fusus-3360",
    "source": "columbus-3360-2026",
    "target": "fusus",
    "type": "contract",
    "label": "Included Fusus integration",
    "evidence": "The ordinance allows the city to connect police and participating private cameras through Fusus. Fixed automated plate readers require another ordinance.",
    "sourceIds": [
      "inv-axon-3360"
    ],
    "locator": "Page 1, exclusion. Page 2, part I(b).",
    "period": "December 14, 2026",
    "caseId": "alpr",
    "status": "authorized",
    "historical": false,
    "eventDay": "2026-12-14",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "axon-order-2026",
    "source": "city",
    "target": "axon",
    "type": "contract",
    "label": "Authorized $4,417,018 for existing equipment",
    "evidence": "The June package covered body cameras, interview systems, software, maintenance and other equipment. This order preceded the December Fusus vote.",
    "sourceIds": [
      "inv-axon-1759"
    ],
    "locator": "1759-2026, title and expenditure provision",
    "period": "June 22, 2026",
    "caseId": "alpr",
    "status": "authorized",
    "historical": true,
    "amount": 4417018,
    "amountLabel": "$4,417,018",
    "unit": "USD authorized police equipment spending",
    "amountIsUpperBound": true,
    "eventDay": "2026-06-22",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "remy-chair",
    "source": "emmanuel-remy",
    "target": "public-safety-committee",
    "type": "leadership",
    "label": "Public Safety chair",
    "evidence": "Remy chaired the committee that heard testimony on Flock and led the presentation of the Axon package.",
    "sourceIds": [
      "inv-hearing",
      "inv-after-flock"
    ],
    "locator": "August 10 hearing and December 14 debate",
    "period": "2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": false,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "ross-vice-chair",
    "source": "tiara-ross",
    "target": "public-safety-committee",
    "type": "leadership",
    "label": "Public Safety vice chair",
    "evidence": "Ross joined Remy in a meeting with the administration about surveillance safeguards.",
    "sourceIds": [
      "inv-safeguards",
      "inv-after-flock"
    ],
    "locator": "August 28 meeting described in the August 31 account",
    "period": "August 28, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": false,
    "eventDay": "2026-08-28",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "council-safety",
    "source": "council",
    "target": "public-safety-committee",
    "type": "control",
    "label": "Council committee",
    "evidence": "The committee heard public testimony on the city’s use of Flock readers and police oversight.",
    "sourceIds": [
      "inv-hearing"
    ],
    "locator": "August 10 committee hearing",
    "period": "August 10, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": false,
    "eventDay": "2026-08-10",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "safeguards-emmanuel-remy",
    "source": "emmanuel-remy",
    "target": "surveillance-safeguards",
    "type": "influence",
    "label": "Discussed safeguards with city officials",
    "evidence": "Emmanuel Remy met with the administration on August 28 to discuss the surveillance proposal.",
    "sourceIds": [
      "inv-safeguards",
      "inv-after-flock"
    ],
    "locator": "August 31 account of the August 28 meeting",
    "period": "August 28, 2026",
    "caseId": "alpr",
    "status": "reported",
    "historical": true,
    "eventDay": "2026-08-28",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "safeguards-tiara-ross",
    "source": "tiara-ross",
    "target": "surveillance-safeguards",
    "type": "influence",
    "label": "Discussed safeguards with city officials",
    "evidence": "Tiara Ross met with the administration on August 28 to discuss the surveillance proposal.",
    "sourceIds": [
      "inv-safeguards",
      "inv-after-flock"
    ],
    "locator": "August 31 account of the August 28 meeting",
    "period": "August 28, 2026",
    "caseId": "alpr",
    "status": "reported",
    "historical": true,
    "eventDay": "2026-08-28",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "safeguards-axon",
    "source": "surveillance-safeguards",
    "target": "columbus-3360-2026",
    "type": "influence",
    "label": "Rules still under discussion",
    "evidence": "Hardin asked about public input. Remy described a hearing early in 2027 and said he expected rules before activation.",
    "sourceIds": [
      "inv-council-dec14",
      "inv-after-flock"
    ],
    "locator": "December 14 video, 4:40:38 and 4:22:25",
    "period": "December 14, 2026",
    "caseId": "alpr",
    "status": "commitment",
    "historical": true,
    "eventDay": "2026-12-14",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "role-george-speaks",
    "source": "george-speaks",
    "target": "columbus-public-safety",
    "type": "affiliation",
    "label": "Deputy director",
    "evidence": "George Speaks appears as deputy director for Columbus Department of Public Safety in the cited record.",
    "sourceIds": [
      "inv-council-dec14"
    ],
    "locator": "December 14, 4:23:09–4:28:34",
    "period": "2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": false,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "role-kat-finneran",
    "source": "kat-finneran",
    "target": "614-ice-watch",
    "type": "affiliation",
    "label": "Organizer",
    "evidence": "Kat Finneran appears as organizer for 614 ICE Watch in the cited record.",
    "sourceIds": [
      "inv-ice-watch"
    ],
    "locator": "October 8 account of 614 ICE Watch",
    "period": "2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": false,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "role-liliana-baiman",
    "source": "liliana-baiman",
    "target": "614-ice-watch",
    "type": "affiliation",
    "label": "Organizer",
    "evidence": "Liliana Baiman appears as organizer for 614 ICE Watch in the cited record.",
    "sourceIds": [
      "inv-plate-use"
    ],
    "locator": "December 10 interview on local organizing",
    "period": "2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": false,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "role-tim-myers",
    "source": "tim-myers",
    "target": "columbus-police",
    "type": "affiliation",
    "label": "Deputy chief",
    "evidence": "Tim Myers appears as deputy chief for Columbus Division of Police in the cited record.",
    "sourceIds": [
      "inv-hearing"
    ],
    "locator": "August 10 testimony on funding",
    "period": "2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": false,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "role-elaine-bryant",
    "source": "elaine-bryant",
    "target": "columbus-police",
    "type": "affiliation",
    "label": "Chief of police",
    "evidence": "Elaine Bryant appears as chief of police for Columbus Division of Police in the cited record.",
    "sourceIds": [
      "inv-flock-pause"
    ],
    "locator": "Police response, September 3",
    "period": "2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": false,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "role-vaughn-roland",
    "source": "vaughn-roland",
    "target": "flock",
    "type": "affiliation",
    "label": "Government affairs director",
    "evidence": "Vaughn Roland appears as government affairs director for Flock Safety in the cited record.",
    "sourceIds": [
      "policy-flock-hb725"
    ],
    "locator": "Written proponent testimony, opening identification",
    "period": "2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": false,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "role-gary-daniels",
    "source": "gary-daniels",
    "target": "aclu-ohio",
    "type": "affiliation",
    "label": "Legislative director",
    "evidence": "Gary Daniels appears as legislative director for ACLU of Ohio in the cited record.",
    "sourceIds": [
      "policy-aclu-hb725"
    ],
    "locator": "Written opponent testimony, opening identification",
    "period": "2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": false,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "role-shannon-moore",
    "source": "shannon-moore",
    "target": "axon",
    "type": "affiliation",
    "label": "Community impact manager",
    "evidence": "Shannon Moore appears as community impact manager for Axon Enterprise in the cited record.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "locator": "Columbus and Axon roster, printed p. 31",
    "period": "Capstone project roster",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "finneran-appeal",
    "source": "kat-finneran",
    "target": "fusus",
    "type": "opposition",
    "label": "Asked Council to delay Fusus",
    "evidence": "Finneran asked Council to hold the camera integration portion of the package so residents could examine its implications.",
    "sourceIds": [
      "inv-council-dec14",
      "inv-after-flock"
    ],
    "locator": "December 14 video, 4:19:01",
    "period": "December 14, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "eventDay": "2026-12-14",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "speaks-testimony",
    "source": "george-speaks",
    "target": "fusus",
    "type": "influence",
    "label": "Explained camera access",
    "evidence": "Speaks described storage and sharing in response to questions from Barroso de Padilla and Green.",
    "sourceIds": [
      "inv-council-dec14",
      "inv-after-flock"
    ],
    "locator": "December 14 video, 4:25:30 to 4:28:34",
    "period": "December 14, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "eventDay": "2026-12-14",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "question-melissa-green",
    "source": "melissa-green",
    "target": "fusus",
    "type": "influence",
    "label": "Questioned access to camera data",
    "evidence": "Melissa Green asked about officers sharing information outside the system during the Axon hearing.",
    "sourceIds": [
      "inv-council-dec14",
      "inv-after-flock"
    ],
    "locator": "December 14 video, 4:25:30–4:28:34",
    "period": "December 14, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "eventDay": "2026-12-14",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "question-lourdes-barroso-de-padilla",
    "source": "lourdes-barroso-de-padilla",
    "target": "fusus",
    "type": "influence",
    "label": "Questioned access to camera data",
    "evidence": "Lourdes Barroso de Padilla asked where the information would be stored during the Axon hearing.",
    "sourceIds": [
      "inv-council-dec14",
      "inv-after-flock"
    ],
    "locator": "December 14 video, 4:25:30–4:28:34",
    "period": "December 14, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "eventDay": "2026-12-14",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "mayor-sharing",
    "source": "ginther",
    "target": "flock",
    "type": "control",
    "label": "Ordered an end to statewide sharing",
    "evidence": "After a review of searches across agencies, Mayor Ginther ordered Columbus police to end statewide sharing of Flock data.",
    "sourceIds": [
      "inv-sharing"
    ],
    "locator": "July 11 report on the mayor’s order",
    "period": "July 2026",
    "caseId": "alpr",
    "status": "reported",
    "historical": true,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "mayor-pause",
    "source": "ginther",
    "target": "flock",
    "type": "control",
    "label": "Paused Columbus’s use of Flock",
    "evidence": "Ginther suspended the city program while police investigated an officer’s use of the search system.",
    "sourceIds": [
      "inv-flock-pause"
    ],
    "locator": "September 3 announcement",
    "period": "September 3, 2026",
    "caseId": "alpr",
    "status": "reported",
    "historical": true,
    "eventDay": "2026-09-03",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "mayor-renewal",
    "source": "ginther",
    "target": "flock",
    "type": "control",
    "label": "Announced the lease would expire",
    "evidence": "Ginther announced the city would let its Flock lease expire while awaiting further investigation and an independent audit.",
    "sourceIds": [
      "inv-flock-renewal"
    ],
    "locator": "December 2 statement from the mayor",
    "period": "December 2, 2026",
    "caseId": "alpr",
    "status": "reported",
    "historical": true,
    "eventDay": "2026-12-02",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "hardin-renewal",
    "source": "hardin",
    "target": "flock",
    "type": "opposition",
    "label": "Declined to put renewal on the agenda",
    "evidence": "Hardin said a majority of council members opposed renewal. Council never took a renewal vote.",
    "sourceIds": [
      "inv-flock-renewal",
      "inv-after-flock"
    ],
    "locator": "December 2 statement from the Council president",
    "period": "December 2, 2026",
    "caseId": "alpr",
    "status": "reported",
    "historical": true,
    "eventDay": "2026-12-02",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "watch-flock",
    "source": "614-ice-watch",
    "target": "flock",
    "type": "opposition",
    "label": "Organized against city use of Flock",
    "evidence": "Local organizers raised concerns about law enforcement searches and called for the city to end its Flock program.",
    "sourceIds": [
      "inv-ice-watch",
      "inv-plate-use"
    ],
    "locator": "Organizers’ accounts, October 8 and December 10",
    "period": "2026",
    "caseId": "alpr",
    "status": "reported",
    "historical": true,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "daniels-hearing",
    "source": "gary-daniels",
    "target": "flock",
    "type": "opposition",
    "label": "Urged the city to end the contract",
    "evidence": "Daniels spoke for the ACLU of Ohio during Council’s public hearing on the future of Flock.",
    "sourceIds": [
      "inv-hearing"
    ],
    "locator": "August 10 hearing, Daniels testimony",
    "period": "August 10, 2026",
    "caseId": "alpr",
    "status": "reported",
    "historical": true,
    "eventDay": "2026-08-10",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roland-testimony",
    "source": "vaughn-roland",
    "target": "ohio-hb725-alpr",
    "type": "endorsement",
    "label": "Testified in support of HB 725",
    "evidence": "Roland explained Flock’s position on data sales, searches and oversight to the Ohio House committee.",
    "sourceIds": [
      "policy-flock-hb725"
    ],
    "locator": "Proponent testimony, November 17",
    "period": "November 17, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "eventDay": "2026-11-17",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "daniels-testimony",
    "source": "gary-daniels",
    "target": "ohio-hb725-alpr",
    "type": "opposition",
    "label": "Testified against the substitute bill",
    "evidence": "Daniels challenged the proposed rules for search inquiries and access to reader data.",
    "sourceIds": [
      "policy-aclu-hb725"
    ],
    "locator": "Opponent testimony, November 17",
    "period": "November 17, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "eventDay": "2026-11-17",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "steel-plate-readers",
    "source": "brian-steel",
    "target": "columbus-police",
    "type": "influence",
    "label": "Advocated keeping plate readers",
    "evidence": "The police union president argued that police should retain plate-reading technology as the city reviewed the program.",
    "sourceIds": [
      "inv-flock-pause"
    ],
    "locator": "September 3 report, police union response",
    "period": "September 3, 2026",
    "caseId": "alpr",
    "status": "reported",
    "historical": true,
    "eventDay": "2026-09-03",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "capstone-nlc",
    "source": "nlc",
    "target": "capstone-cameras",
    "type": "partnership",
    "label": "Organized the Capstone Challenge",
    "evidence": "National League of Cities participated in the National League of Cities project on explaining body cameras and gathering community feedback.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "locator": "Printed pp. 18–21 and 31",
    "period": "Capstone Challenge report, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "capstone-axon",
    "source": "axon",
    "target": "capstone-cameras",
    "type": "partnership",
    "label": "Co-hosted the events",
    "evidence": "Axon Enterprise participated in the National League of Cities project on explaining body cameras and gathering community feedback.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "locator": "Printed pp. 18–21 and 31",
    "period": "Capstone Challenge report, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "capstone-city",
    "source": "city",
    "target": "capstone-cameras",
    "type": "partnership",
    "label": "Hosted two events with Axon",
    "evidence": "City of Columbus participated in the National League of Cities project on explaining body cameras and gathering community feedback.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "locator": "Printed pp. 18–21 and 31",
    "period": "Capstone Challenge report, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "capstone-emmanuel-remy",
    "source": "emmanuel-remy",
    "target": "capstone-cameras",
    "type": "partnership",
    "label": "Council member on the project",
    "evidence": "Emmanuel Remy participated in the National League of Cities project on explaining body cameras and gathering community feedback.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "locator": "Printed pp. 18–21 and 31",
    "period": "Capstone Challenge report, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "capstone-shannon-moore",
    "source": "shannon-moore",
    "target": "capstone-cameras",
    "type": "partnership",
    "label": "Axon representative on the project",
    "evidence": "Shannon Moore participated in the National League of Cities project on explaining body cameras and gathering community feedback.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "locator": "Printed pp. 18–21 and 31",
    "period": "Capstone Challenge report, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "remy-axon",
    "source": "emmanuel-remy",
    "target": "axon",
    "type": "partnership",
    "label": "Worked together on body-camera outreach",
    "evidence": "Remy recalled the collaboration during the December vote. The league’s project roster lists him and Axon’s team.",
    "sourceIds": [
      "inv-nlc-body-cameras",
      "inv-council-dec14"
    ],
    "locator": "Capstone report, printed p. 31. Council video, 4:36:32.",
    "period": "2023 report and December 14, 2026 discussion",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "capstone-office-jeffrey-carter",
    "source": "jeffrey-carter",
    "target": "emmanuel-remy",
    "type": "affiliation",
    "label": "Legislative aide",
    "evidence": "Jeffrey Carter appears under Emmanuel Remy in the Capstone Challenge roster.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "locator": "Printed p. 31, project team",
    "period": "Capstone report, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "capstone-team-jeffrey-carter",
    "source": "jeffrey-carter",
    "target": "capstone-cameras",
    "type": "partnership",
    "label": "Named on project roster",
    "evidence": "The National League of Cities lists Jeffrey Carter on the team for the community outreach project.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "locator": "Printed p. 31, project team",
    "period": "Capstone report, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "capstone-office-lucy-frank",
    "source": "lucy-frank",
    "target": "emmanuel-remy",
    "type": "affiliation",
    "label": "Legislative aide",
    "evidence": "Lucy Frank appears under Emmanuel Remy in the Capstone Challenge roster.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "locator": "Printed p. 31, project team",
    "period": "Capstone report, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "capstone-team-lucy-frank",
    "source": "lucy-frank",
    "target": "capstone-cameras",
    "type": "partnership",
    "label": "Named on project roster",
    "evidence": "The National League of Cities lists Lucy Frank on the team for the community outreach project.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "locator": "Printed p. 31, project team",
    "period": "Capstone report, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "capstone-office-stanley-gates",
    "source": "stanley-gates",
    "target": "council",
    "type": "affiliation",
    "label": "Community engagement director",
    "evidence": "Stanley Gates appears under Columbus City Council in the Capstone Challenge roster.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "locator": "Printed p. 31, project team",
    "period": "Capstone report, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "capstone-team-stanley-gates",
    "source": "stanley-gates",
    "target": "capstone-cameras",
    "type": "partnership",
    "label": "Named on project roster",
    "evidence": "The National League of Cities lists Stanley Gates on the team for the community outreach project.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "locator": "Printed p. 31, project team",
    "period": "Capstone report, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "capstone-office-sandra-lopez",
    "source": "sandra-lopez",
    "target": "council",
    "type": "affiliation",
    "label": "Community engagement legislative advisor",
    "evidence": "Sandra López appears under Columbus City Council in the Capstone Challenge roster.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "locator": "Printed p. 31, project team",
    "period": "Capstone report, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "capstone-team-sandra-lopez",
    "source": "sandra-lopez",
    "target": "capstone-cameras",
    "type": "partnership",
    "label": "Named on project roster",
    "evidence": "The National League of Cities lists Sandra López on the team for the community outreach project.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "locator": "Printed p. 31, project team",
    "period": "Capstone report, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "capstone-office-zaida-jenkins",
    "source": "zaida-jenkins",
    "target": "council",
    "type": "affiliation",
    "label": "Legislative intern",
    "evidence": "Zaida Jenkins appears under Columbus City Council in the Capstone Challenge roster.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "locator": "Printed p. 31, project team",
    "period": "Capstone report, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "capstone-team-zaida-jenkins",
    "source": "zaida-jenkins",
    "target": "capstone-cameras",
    "type": "partnership",
    "label": "Named on project roster",
    "evidence": "The National League of Cities lists Zaida Jenkins on the team for the community outreach project.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "locator": "Printed p. 31, project team",
    "period": "Capstone report, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "capstone-office-regina-holloway",
    "source": "regina-holloway",
    "target": "axon",
    "type": "affiliation",
    "label": "Global community impact vice president",
    "evidence": "Regina Holloway appears under Axon Enterprise in the Capstone Challenge roster.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "locator": "Printed p. 31, project team",
    "period": "Capstone report, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "capstone-team-regina-holloway",
    "source": "regina-holloway",
    "target": "capstone-cameras",
    "type": "partnership",
    "label": "Named on project roster",
    "evidence": "The National League of Cities lists Regina Holloway on the team for the community outreach project.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "locator": "Printed p. 31, project team",
    "period": "Capstone report, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "capstone-office-ian-leslie",
    "source": "ian-leslie",
    "target": "axon",
    "type": "affiliation",
    "label": "Global community impact manager",
    "evidence": "Ian Leslie appears under Axon Enterprise in the Capstone Challenge roster.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "locator": "Printed p. 31, project team",
    "period": "Capstone report, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "capstone-team-ian-leslie",
    "source": "ian-leslie",
    "target": "capstone-cameras",
    "type": "partnership",
    "label": "Named on project roster",
    "evidence": "The National League of Cities lists Ian Leslie on the team for the community outreach project.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "locator": "Printed p. 31, project team",
    "period": "Capstone report, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "capstone-office-kayla-crawford",
    "source": "kayla-crawford",
    "target": "axon",
    "type": "affiliation",
    "label": "Global community impact coordinator",
    "evidence": "Kayla Crawford appears under Axon Enterprise in the Capstone Challenge roster.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "locator": "Printed p. 31, project team",
    "period": "Capstone report, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "capstone-team-kayla-crawford",
    "source": "kayla-crawford",
    "target": "capstone-cameras",
    "type": "partnership",
    "label": "Named on project roster",
    "evidence": "The National League of Cities lists Kayla Crawford on the team for the community outreach project.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "locator": "Printed p. 31, project team",
    "period": "Capstone report, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "capstone-office-evan-bates",
    "source": "evan-bates",
    "target": "axon",
    "type": "affiliation",
    "label": "Sales engineer",
    "evidence": "Evan Bates appears under Axon Enterprise in the Capstone Challenge roster.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "locator": "Printed p. 31, project team",
    "period": "Capstone report, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "capstone-team-evan-bates",
    "source": "evan-bates",
    "target": "capstone-cameras",
    "type": "partnership",
    "label": "Named on project roster",
    "evidence": "The National League of Cities lists Evan Bates on the team for the community outreach project.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "locator": "Printed p. 31, project team",
    "period": "Capstone report, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "capstone-office-diana-chen",
    "source": "diana-chen",
    "target": "axon",
    "type": "affiliation",
    "label": "Chief of staff",
    "evidence": "Diana Chen appears under Axon Enterprise in the Capstone Challenge roster.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "locator": "Printed p. 31, project team",
    "period": "Capstone report, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "capstone-team-diana-chen",
    "source": "diana-chen",
    "target": "capstone-cameras",
    "type": "partnership",
    "label": "Named on project roster",
    "evidence": "The National League of Cities lists Diana Chen on the team for the community outreach project.",
    "sourceIds": [
      "inv-nlc-body-cameras"
    ],
    "locator": "Printed p. 31, project team",
    "period": "Capstone report, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "atha-utilities",
    "source": "kristen-atha",
    "target": "city-water-power",
    "type": "leadership",
    "label": "Became utilities director in 2022",
    "evidence": "Columbus says Atha started as director on May 9, 2022. COTA identified her as the city’s utilities director when it announced its selection.",
    "sourceIds": [
      "inv-atha-bio",
      "inv-cota-atha"
    ],
    "locator": "City biography, first paragraph. COTA appointment announcement.",
    "period": "May 9, 2022",
    "caseId": "cityhall",
    "status": "documented",
    "historical": false,
    "eventDay": "2022-05-09"
  },
  {
    "id": "atha-aecom",
    "source": "kristen-atha",
    "target": "aecom",
    "type": "history",
    "label": "Former water business vice president",
    "evidence": "Atha served as vice president and water market sector leader for AECOM’s US West region before joining Columbus.",
    "sourceIds": [
      "inv-atha-bio"
    ],
    "locator": "Director biography, first paragraph",
    "period": "Before May 2022",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true
  },
  {
    "id": "atha-morpc",
    "source": "kristen-atha",
    "target": "morpc",
    "type": "history",
    "label": "Past chair of MORPC",
    "evidence": "COTA identifies Atha as a former chair and executive committee member of the Mid-Ohio Regional Planning Commission.",
    "sourceIds": [
      "inv-cota-atha"
    ],
    "locator": "COTA biography, paragraph on MORPC",
    "period": "Before December 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true
  },
  {
    "id": "cota-atha-selection",
    "source": "cota",
    "target": "kristen-atha",
    "type": "leadership",
    "label": "Selected as next president and CEO",
    "evidence": "COTA announced the selection on December 9, 2026. The board set January 2, 2027 as the date Atha would succeed Monica Téllez-Fowler.",
    "sourceIds": [
      "inv-cota-atha"
    ],
    "locator": "COTA announcement, opening paragraphs",
    "period": "December 9, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": false,
    "eventDay": "2026-12-09"
  },
  {
    "id": "atha-succeeds-monica",
    "source": "kristen-atha",
    "target": "monica",
    "type": "leadership",
    "label": "Named as successor",
    "evidence": "The board named Atha to succeed Téllez-Fowler when the outgoing CEO’s contract ends.",
    "sourceIds": [
      "inv-cota-atha"
    ],
    "locator": "Opening paragraph on the transition",
    "period": "Effective January 2, 2027",
    "caseId": "cityhall",
    "status": "commitment",
    "historical": false
  },
  {
    "id": "hardin-cota-process",
    "source": "hardin",
    "target": "cota",
    "type": "influence",
    "label": "Questioned how COTA selected its CEO",
    "evidence": "Hardin questioned the role of city leaders in the CEO search and described their participation in earlier searches.",
    "sourceIds": [
      "inv-cota-search"
    ],
    "locator": "Interview on the CEO selection process",
    "period": "December 2026",
    "caseId": "cityhall",
    "status": "reported",
    "historical": true
  },
  {
    "id": "mentel-atha",
    "source": "sean-mentel",
    "target": "kristen-atha",
    "type": "endorsement",
    "label": "Endorsed the board’s choice",
    "evidence": "In the board announcement Mentel cited Atha’s infrastructure experience and relationships across the region.",
    "sourceIds": [
      "inv-cota-atha"
    ],
    "locator": "Statement from board chair Sean Mentel",
    "period": "December 9, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2026-12-09"
  },
  {
    "id": "mentel-cota",
    "source": "sean-mentel",
    "target": "cota",
    "type": "board",
    "label": "Elected board chair twice",
    "evidence": "Trustees elected Mentel chair in May 2025 and again in May 2026. The roster lists him as a Columbus appointee.",
    "sourceIds": [
      "inv-cota-mentel",
      "inv-cota-election-2026",
      "inv-cota-board"
    ],
    "locator": "Annual meeting minutes, officer elections, and current board roster",
    "period": "May 2025 and May 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": false
  },
  {
    "id": "mentel-firm",
    "source": "sean-mentel",
    "target": "kmcy",
    "type": "leadership",
    "label": "Law firm partner",
    "evidence": "COTA’s board roster lists Mentel as a partner of the Columbus law firm.",
    "sourceIds": [
      "inv-cota-board"
    ],
    "locator": "Trustees, Sean Mentel",
    "period": "December 2026 roster",
    "caseId": "cityhall",
    "status": "documented",
    "historical": false
  },
  {
    "id": "sayre-cota",
    "source": "stephen-sayre",
    "target": "cota",
    "type": "board",
    "label": "City-appointed trustee",
    "evidence": "Council appointed Sayre to represent the city. The transit board lists his term as 2025 through 2028.",
    "sourceIds": [
      "inv-cota-board",
      "inv-ord-a0088-2025"
    ],
    "locator": "Trustees, Stephen Sayre. Appointment A0088-2025.",
    "period": "April 28, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": false,
    "eventDay": "2025-04-28"
  },
  {
    "id": "sayre-mayor",
    "source": "stephen-sayre",
    "target": "ginther",
    "type": "leadership",
    "label": "Deputy chief of staff to the mayor",
    "evidence": "The appointment identifies Sayre’s official role in the Columbus Mayor’s Office.",
    "sourceIds": [
      "inv-ord-a0088-2025",
      "inv-cota-board"
    ],
    "locator": "A0088-2025, appointment text and COTA roster",
    "period": "April 28, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": false,
    "eventDay": "2025-04-28"
  },
  {
    "id": "west-broad-cota",
    "source": "cota",
    "target": "west-broad-transit",
    "type": "control",
    "label": "Transit corridor sponsor",
    "evidence": "COTA’s board considered design and construction support for its West Broad Street corridor.",
    "sourceIds": [
      "inv-cota-west-broad",
      "inv-cota-september"
    ],
    "locator": "2025-05 and proposed 2026-120",
    "period": "2025–2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": false
  },
  {
    "id": "linkus-west-broad",
    "source": "linkus",
    "target": "west-broad-transit",
    "type": "partnership",
    "label": "West Broad corridor",
    "evidence": "The corridor is one of the rapid transit routes in the LinkUS expansion program.",
    "sourceIds": [
      "inv-cota-west-broad",
      "inv-west-broad-2024"
    ],
    "locator": "Resolution 2024-17 and January 2025 consent agenda",
    "period": "2024–2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": false
  },
  {
    "id": "west-broad-aecom",
    "source": "west-broad-transit",
    "target": "aecom",
    "type": "contract",
    "label": "Design and construction support",
    "evidence": "Resolution 2025-05 authorized additional contract spending. COTA’s September 23, 2026 agenda lists another proposed increase under 2026-120. The agenda gives no final vote.",
    "sourceIds": [
      "inv-cota-west-broad",
      "inv-cota-september"
    ],
    "locator": "January 29 minutes p. 4 and September 23 agenda p. 5",
    "period": "January 29, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-01-29"
  },
  {
    "id": "west-broad-consent-sean-mentel",
    "source": "sean-mentel",
    "target": "west-broad-transit",
    "type": "control",
    "label": "Moved the consent package",
    "evidence": "Sean Mentel moved the consent motion that included Resolution 2025-05 for AECOM’s West Broad work.",
    "sourceIds": [
      "inv-cota-west-broad"
    ],
    "locator": "January 29 board minutes, item 11, consent motion",
    "period": "January 29, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2025-01-29"
  },
  {
    "id": "west-broad-consent-lori-elmore",
    "source": "lori-elmore",
    "target": "west-broad-transit",
    "type": "control",
    "label": "Seconded the consent package",
    "evidence": "Lori Elmore seconded the consent motion that included Resolution 2025-05 for AECOM’s West Broad work.",
    "sourceIds": [
      "inv-cota-west-broad"
    ],
    "locator": "January 29 board minutes, item 11, consent motion",
    "period": "January 29, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2025-01-29"
  },
  {
    "id": "elmore-board",
    "source": "lori-elmore",
    "target": "cota",
    "type": "board",
    "label": "Trustee at the recorded meeting",
    "evidence": "COTA lists Elmore on the January 2025 roll call.",
    "sourceIds": [
      "inv-cota-west-broad"
    ],
    "locator": "January 29 board minutes, roll call",
    "period": "January 29, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2025-01-29"
  },
  {
    "id": "aecom-technical-control",
    "source": "aecom",
    "target": "aecom-technical",
    "type": "ownership",
    "label": "Engineering subsidiary",
    "evidence": "AECOM lists AECOM Technical Services, Inc. as a California subsidiary in its annual filing.",
    "sourceIds": [
      "inv-aecom-subsidiaries"
    ],
    "locator": "Exhibit 21.1, AECOM Technical Services, Inc.",
    "period": "2026 annual filing",
    "caseId": "cityhall",
    "status": "documented",
    "historical": false
  },
  {
    "id": "aecom-ohio-account",
    "source": "aecom",
    "target": "aecom-ohio",
    "type": "affiliation",
    "label": "Campus vendor account 034998",
    "evidence": "The city’s design legislation names AECOM and gives vendor number 34998. The ledger for the same account names AECOM Services of Ohio Inc.",
    "sourceIds": [
      "inv-campus-design",
      "inv-ord-0284-2025",
      "inv-ledger-vendortransactions-2024"
    ],
    "locator": "Contract compliance, DAX 34998. Ledger account 034998.",
    "period": "2023–2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true
  },
  {
    "id": "campus-safety",
    "source": "columbus-public-safety",
    "target": "public-safety-campus",
    "type": "control",
    "label": "Department’s planned operations campus",
    "evidence": "The project combines an operations campus and a Real Time Crime Center for Public Safety.",
    "sourceIds": [
      "inv-campus-design",
      "inv-ord-2111-2025"
    ],
    "locator": "2669-2023 and 2111-2025, project descriptions",
    "period": "2023–2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": false
  },
  {
    "id": "campus-finance",
    "source": "columbus-finance",
    "target": "public-safety-campus",
    "type": "leadership",
    "label": "Managed the selection process",
    "evidence": "Construction Management handled the proposals. Finance recommended AECOM for design and Pizzuti Solutions for owner representation.",
    "sourceIds": [
      "inv-campus-design",
      "inv-ord-2111-2025"
    ],
    "locator": "Bid information sections of both awards",
    "period": "2023 and 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true
  },
  {
    "id": "campus-state-auto",
    "source": "public-safety-campus",
    "target": "state-auto-campus",
    "type": "partnership",
    "label": "East Broad acquisition plan",
    "evidence": "Council authorized the city to acquire an existing office campus for Public Safety, subject to bond proceeds.",
    "sourceIds": [
      "inv-ord-3431-2026"
    ],
    "locator": "3431-2026, background and fiscal impact",
    "period": "December 14, 2026",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": false,
    "eventDay": "2026-12-14"
  },
  {
    "id": "state-auto-owner",
    "source": "state-auto-mutual",
    "target": "state-auto-campus",
    "type": "ownership",
    "label": "Seller identified by Council",
    "evidence": "Council named State Automobile Mutual Insurance Company as the seller of the East Broad property.",
    "sourceIds": [
      "inv-ord-3431-2026"
    ],
    "locator": "3431-2026, title and property description",
    "period": "December 14, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2026-12-14"
  },
  {
    "id": "development-garage",
    "source": "columbus-development",
    "target": "joseph-garage",
    "type": "control",
    "label": "Administers the reimbursement agreement",
    "evidence": "Council authorized the development director to amend the agreement and pay the outstanding obligation.",
    "sourceIds": [
      "inv-ord-2455-2025"
    ],
    "locator": "2455-2025, §§ 1–2",
    "period": "September 29, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-09-29"
  },
  {
    "id": "garage-agreement",
    "source": "pizzuti-short-north",
    "target": "joseph-garage",
    "type": "contract",
    "label": "Developer’s parking agreement",
    "evidence": "The city described an agreement for 313 publicly accessible parking spaces over 25 years. The developer later sought help refinancing.",
    "sourceIds": [
      "inv-ord-2455-2025",
      "inv-garage-2012"
    ],
    "locator": "2455-2025, background. Original ordinance 1905-2012.",
    "period": "2012–2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true
  },
  {
    "id": "utilities-lead",
    "source": "city-water-power",
    "target": "lead-lines",
    "type": "control",
    "label": "Manages the lead replacement program",
    "evidence": "Columbus Water & Power sought a program manager to coordinate its service line replacements.",
    "sourceIds": [
      "inv-ord-2586-2026"
    ],
    "locator": "2586-2026, project background",
    "period": "October 26, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": false,
    "eventDay": "2026-10-26"
  },
  {
    "id": "owda-lead-financing",
    "source": "owda",
    "target": "lead-lines",
    "type": "contract",
    "label": "Approved a $10,135,000 project loan",
    "evidence": "The authority approved Columbus loan 12209 at 3.47% for 20 years. The loan finances the program. It is separate from the engineering contract ceiling.",
    "sourceIds": [
      "inv-owda-october"
    ],
    "locator": "Resolution 76-26, PDF pp. 5 and 15, account 12209",
    "period": "October 29, 2026",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "amount": 10135000,
    "amountLabel": "$10,135,000",
    "unit": "USD approved loan principal",
    "moneyKind": "financing",
    "eventDay": "2026-10-29"
  },
  {
    "id": "adopt-3369-2022",
    "source": "council",
    "target": "columbus-3369-2022",
    "type": "control",
    "label": "Consent agenda passed 6–0",
    "evidence": "Council included 3369-2022 in a consent package that passed 6–0.",
    "sourceIds": [
      "inv-ord-3369-2022",
      "inv-vote-585749",
      "inv-history-3369-2022"
    ],
    "locator": "3369-2022, action history and recorded vote",
    "period": "January 9, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2023-01-09"
  },
  {
    "id": "roll-3369-2022-bankston",
    "source": "bankston",
    "target": "columbus-3369-2022",
    "type": "control",
    "label": "Consent vote including 3369-2022",
    "evidence": "Nicholas Bankston voted yes on the consent agenda that included Jermain Drive water lines.",
    "sourceIds": [
      "inv-vote-585749",
      "inv-history-3369-2022",
      "inv-ord-3369-2022"
    ],
    "locator": "3369-2022, Nicholas Bankston, Affirmative. Consent agenda.",
    "period": "January 9, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-01-09"
  },
  {
    "id": "roll-3369-2022-lourdes-barroso-de-padilla",
    "source": "lourdes-barroso-de-padilla",
    "target": "columbus-3369-2022",
    "type": "control",
    "label": "Consent vote including 3369-2022",
    "evidence": "Lourdes Barroso de Padilla voted yes on the consent agenda that included Jermain Drive water lines.",
    "sourceIds": [
      "inv-vote-585749",
      "inv-history-3369-2022",
      "inv-ord-3369-2022"
    ],
    "locator": "3369-2022, Lourdes Barroso De Padilla, Affirmative. Consent agenda.",
    "period": "January 9, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-01-09"
  },
  {
    "id": "roll-3369-2022-dorans",
    "source": "dorans",
    "target": "columbus-3369-2022",
    "type": "control",
    "label": "Consent vote including 3369-2022",
    "evidence": "Rob Dorans voted yes on the consent agenda that included Jermain Drive water lines.",
    "sourceIds": [
      "inv-vote-585749",
      "inv-history-3369-2022",
      "inv-ord-3369-2022"
    ],
    "locator": "3369-2022, Rob Dorans, Affirmative. Consent agenda.",
    "period": "January 9, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-01-09"
  },
  {
    "id": "roll-3369-2022-shayla-favor",
    "source": "shayla-favor",
    "target": "columbus-3369-2022",
    "type": "control",
    "label": "Consent vote including 3369-2022",
    "evidence": "Shayla Favor voted yes on the consent agenda that included Jermain Drive water lines.",
    "sourceIds": [
      "inv-vote-585749",
      "inv-history-3369-2022",
      "inv-ord-3369-2022"
    ],
    "locator": "3369-2022, Shayla Favor, Affirmative. Consent agenda.",
    "period": "January 9, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-01-09"
  },
  {
    "id": "roll-3369-2022-emmanuel-remy",
    "source": "emmanuel-remy",
    "target": "columbus-3369-2022",
    "type": "control",
    "label": "Consent vote including 3369-2022",
    "evidence": "Emmanuel Remy voted yes on the consent agenda that included Jermain Drive water lines.",
    "sourceIds": [
      "inv-vote-585749",
      "inv-history-3369-2022",
      "inv-ord-3369-2022"
    ],
    "locator": "3369-2022, Emmanuel V. Remy, Affirmative. Consent agenda.",
    "period": "January 9, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-01-09"
  },
  {
    "id": "roll-3369-2022-hardin",
    "source": "hardin",
    "target": "columbus-3369-2022",
    "type": "control",
    "label": "Consent vote including 3369-2022",
    "evidence": "Shannon Hardin voted yes on the consent agenda that included Jermain Drive water lines.",
    "sourceIds": [
      "inv-vote-585749",
      "inv-history-3369-2022",
      "inv-ord-3369-2022"
    ],
    "locator": "3369-2022, Shannon G. Hardin, Affirmative. Consent agenda.",
    "period": "January 9, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-01-09"
  },
  {
    "id": "award-3369-2022",
    "source": "columbus-3369-2022",
    "target": "aecom",
    "type": "contract",
    "label": "$308,160.39 authorized",
    "evidence": "Council authorized up to $308,160.39 for jermain drive water lines under 3369-2022. The ordinance gives spending authority. The ledger documents payments separately.",
    "sourceIds": [
      "inv-ord-3369-2022",
      "inv-history-3369-2022"
    ],
    "locator": "3369-2022, title, fiscal statement and authorizing sections",
    "period": "January 9, 2023",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "amount": 308160.39,
    "amountLabel": "$308,160.39",
    "unit": "USD authorization ceiling",
    "amountIsUpperBound": true,
    "eventDay": "2023-01-09"
  },
  {
    "id": "purpose-3369-2022",
    "source": "columbus-3369-2022",
    "target": "city-water-power",
    "type": "control",
    "label": "Approved jermain drive water lines",
    "evidence": "The 3369-2022 authorization covers jermain drive water lines.",
    "sourceIds": [
      "inv-ord-3369-2022"
    ],
    "locator": "3369-2022, project description",
    "period": "January 9, 2023",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2023-01-09"
  },
  {
    "id": "adopt-0093-2023",
    "source": "council",
    "target": "columbus-0093-2023",
    "type": "control",
    "label": "Consent agenda passed 7–0",
    "evidence": "Council included 0093-2023 in a consent package that passed 7–0.",
    "sourceIds": [
      "inv-ord-0093-2023",
      "inv-vote-586090",
      "inv-history-0093-2023"
    ],
    "locator": "0093-2023, action history and recorded vote",
    "period": "January 30, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2023-01-30"
  },
  {
    "id": "roll-0093-2023-bankston",
    "source": "bankston",
    "target": "columbus-0093-2023",
    "type": "control",
    "label": "Consent vote including 0093-2023",
    "evidence": "Nicholas Bankston voted yes on the consent agenda that included Water distribution controls.",
    "sourceIds": [
      "inv-vote-586090",
      "inv-history-0093-2023",
      "inv-ord-0093-2023"
    ],
    "locator": "0093-2023, Nicholas Bankston, Affirmative. Consent agenda.",
    "period": "January 30, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-01-30"
  },
  {
    "id": "roll-0093-2023-lourdes-barroso-de-padilla",
    "source": "lourdes-barroso-de-padilla",
    "target": "columbus-0093-2023",
    "type": "control",
    "label": "Consent vote including 0093-2023",
    "evidence": "Lourdes Barroso de Padilla voted yes on the consent agenda that included Water distribution controls.",
    "sourceIds": [
      "inv-vote-586090",
      "inv-history-0093-2023",
      "inv-ord-0093-2023"
    ],
    "locator": "0093-2023, Lourdes Barroso De Padilla, Affirmative. Consent agenda.",
    "period": "January 30, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-01-30"
  },
  {
    "id": "roll-0093-2023-mitchell-j-brown",
    "source": "mitchell-j-brown",
    "target": "columbus-0093-2023",
    "type": "control",
    "label": "Consent vote including 0093-2023",
    "evidence": "Mitchell J. Brown voted yes on the consent agenda that included Water distribution controls.",
    "sourceIds": [
      "inv-vote-586090",
      "inv-history-0093-2023",
      "inv-ord-0093-2023"
    ],
    "locator": "0093-2023, Mitchell Brown, Affirmative. Consent agenda.",
    "period": "January 30, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-01-30"
  },
  {
    "id": "roll-0093-2023-dorans",
    "source": "dorans",
    "target": "columbus-0093-2023",
    "type": "control",
    "label": "Consent vote including 0093-2023",
    "evidence": "Rob Dorans voted yes on the consent agenda that included Water distribution controls.",
    "sourceIds": [
      "inv-vote-586090",
      "inv-history-0093-2023",
      "inv-ord-0093-2023"
    ],
    "locator": "0093-2023, Rob Dorans, Affirmative. Consent agenda.",
    "period": "January 30, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-01-30"
  },
  {
    "id": "roll-0093-2023-shayla-favor",
    "source": "shayla-favor",
    "target": "columbus-0093-2023",
    "type": "control",
    "label": "Consent vote including 0093-2023",
    "evidence": "Shayla Favor voted yes on the consent agenda that included Water distribution controls.",
    "sourceIds": [
      "inv-vote-586090",
      "inv-history-0093-2023",
      "inv-ord-0093-2023"
    ],
    "locator": "0093-2023, Shayla Favor, Affirmative. Consent agenda.",
    "period": "January 30, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-01-30"
  },
  {
    "id": "roll-0093-2023-emmanuel-remy",
    "source": "emmanuel-remy",
    "target": "columbus-0093-2023",
    "type": "control",
    "label": "Consent vote including 0093-2023",
    "evidence": "Emmanuel Remy voted yes on the consent agenda that included Water distribution controls.",
    "sourceIds": [
      "inv-vote-586090",
      "inv-history-0093-2023",
      "inv-ord-0093-2023"
    ],
    "locator": "0093-2023, Emmanuel V. Remy, Affirmative. Consent agenda.",
    "period": "January 30, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-01-30"
  },
  {
    "id": "roll-0093-2023-hardin",
    "source": "hardin",
    "target": "columbus-0093-2023",
    "type": "control",
    "label": "Consent vote including 0093-2023",
    "evidence": "Shannon Hardin voted yes on the consent agenda that included Water distribution controls.",
    "sourceIds": [
      "inv-vote-586090",
      "inv-history-0093-2023",
      "inv-ord-0093-2023"
    ],
    "locator": "0093-2023, Shannon G. Hardin, Affirmative. Consent agenda.",
    "period": "January 30, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-01-30"
  },
  {
    "id": "award-0093-2023",
    "source": "columbus-0093-2023",
    "target": "aecom-technical",
    "type": "contract",
    "label": "$485,538.62 authorized",
    "evidence": "Council authorized up to $485,538.62 for water distribution controls under 0093-2023. The ordinance gives spending authority. The ledger documents payments separately.",
    "sourceIds": [
      "inv-ord-0093-2023",
      "inv-history-0093-2023"
    ],
    "locator": "0093-2023, title, fiscal statement and authorizing sections",
    "period": "January 30, 2023",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "amount": 485538.62,
    "amountLabel": "$485,538.62",
    "unit": "USD authorization ceiling",
    "amountIsUpperBound": true,
    "eventDay": "2023-01-30"
  },
  {
    "id": "purpose-0093-2023",
    "source": "columbus-0093-2023",
    "target": "city-water-power",
    "type": "control",
    "label": "Approved water distribution controls",
    "evidence": "The 0093-2023 authorization covers water distribution controls.",
    "sourceIds": [
      "inv-ord-0093-2023"
    ],
    "locator": "0093-2023, project description",
    "period": "January 30, 2023",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2023-01-30"
  },
  {
    "id": "adopt-a0111-2023",
    "source": "council",
    "target": "columbus-a0111-2023",
    "type": "control",
    "label": "Consent agenda passed 6–0",
    "evidence": "Council included A0111-2023 in a consent package that passed 6–0.",
    "sourceIds": [
      "inv-ord-a0111-2023",
      "inv-vote-590196",
      "inv-history-a0111-2023"
    ],
    "locator": "A0111-2023, action history and recorded vote",
    "period": "April 17, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2023-04-17"
  },
  {
    "id": "roll-a0111-2023-bankston",
    "source": "bankston",
    "target": "columbus-a0111-2023",
    "type": "control",
    "label": "Consent vote including A0111-2023",
    "evidence": "Nicholas Bankston voted yes on the consent agenda that included Mentel’s COTA reappointment.",
    "sourceIds": [
      "inv-vote-590196",
      "inv-history-a0111-2023",
      "inv-ord-a0111-2023"
    ],
    "locator": "A0111-2023, Nicholas Bankston, Affirmative. Consent agenda.",
    "period": "April 17, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-04-17"
  },
  {
    "id": "roll-a0111-2023-lourdes-barroso-de-padilla",
    "source": "lourdes-barroso-de-padilla",
    "target": "columbus-a0111-2023",
    "type": "control",
    "label": "Consent vote including A0111-2023",
    "evidence": "Lourdes Barroso de Padilla voted yes on the consent agenda that included Mentel’s COTA reappointment.",
    "sourceIds": [
      "inv-vote-590196",
      "inv-history-a0111-2023",
      "inv-ord-a0111-2023"
    ],
    "locator": "A0111-2023, Lourdes Barroso De Padilla, Affirmative. Consent agenda.",
    "period": "April 17, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-04-17"
  },
  {
    "id": "roll-a0111-2023-mitchell-j-brown",
    "source": "mitchell-j-brown",
    "target": "columbus-a0111-2023",
    "type": "control",
    "label": "Consent vote including A0111-2023",
    "evidence": "Mitchell J. Brown voted yes on the consent agenda that included Mentel’s COTA reappointment.",
    "sourceIds": [
      "inv-vote-590196",
      "inv-history-a0111-2023",
      "inv-ord-a0111-2023"
    ],
    "locator": "A0111-2023, Mitchell Brown, Affirmative. Consent agenda.",
    "period": "April 17, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-04-17"
  },
  {
    "id": "roll-a0111-2023-dorans",
    "source": "dorans",
    "target": "columbus-a0111-2023",
    "type": "control",
    "label": "Consent vote including A0111-2023",
    "evidence": "Rob Dorans voted yes on the consent agenda that included Mentel’s COTA reappointment.",
    "sourceIds": [
      "inv-vote-590196",
      "inv-history-a0111-2023",
      "inv-ord-a0111-2023"
    ],
    "locator": "A0111-2023, Rob Dorans, Affirmative. Consent agenda.",
    "period": "April 17, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-04-17"
  },
  {
    "id": "roll-a0111-2023-shayla-favor",
    "source": "shayla-favor",
    "target": "columbus-a0111-2023",
    "type": "control",
    "label": "Consent vote including A0111-2023",
    "evidence": "Shayla Favor voted yes on the consent agenda that included Mentel’s COTA reappointment.",
    "sourceIds": [
      "inv-vote-590196",
      "inv-history-a0111-2023",
      "inv-ord-a0111-2023"
    ],
    "locator": "A0111-2023, Shayla Favor, Affirmative. Consent agenda.",
    "period": "April 17, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-04-17"
  },
  {
    "id": "roll-a0111-2023-emmanuel-remy",
    "source": "emmanuel-remy",
    "target": "columbus-a0111-2023",
    "type": "control",
    "label": "Consent vote including A0111-2023",
    "evidence": "Emmanuel Remy voted yes on the consent agenda that included Mentel’s COTA reappointment.",
    "sourceIds": [
      "inv-vote-590196",
      "inv-history-a0111-2023",
      "inv-ord-a0111-2023"
    ],
    "locator": "A0111-2023, Emmanuel V. Remy, Affirmative. Consent agenda.",
    "period": "April 17, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-04-17"
  },
  {
    "id": "appoint-sean-mentel",
    "source": "columbus-a0111-2023",
    "target": "sean-mentel",
    "type": "board",
    "label": "Columbus appointment to COTA",
    "evidence": "Council approved Sean Mentel for a city-appointed seat on the transit board.",
    "sourceIds": [
      "inv-ord-a0111-2023",
      "inv-history-a0111-2023"
    ],
    "locator": "A0111-2023, appointment and action date",
    "period": "April 17, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2023-04-17"
  },
  {
    "id": "adopt-1176-2023",
    "source": "council",
    "target": "columbus-1176-2023",
    "type": "control",
    "label": "Consent agenda passed 6–0",
    "evidence": "Council included 1176-2023 in a consent package that passed 6–0.",
    "sourceIds": [
      "inv-ord-1176-2023",
      "inv-vote-591931",
      "inv-history-1176-2023"
    ],
    "locator": "1176-2023, action history and recorded vote",
    "period": "May 22, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2023-05-22"
  },
  {
    "id": "roll-1176-2023-bankston",
    "source": "bankston",
    "target": "columbus-1176-2023",
    "type": "control",
    "label": "Consent vote including 1176-2023",
    "evidence": "Nicholas Bankston voted yes on the consent agenda that included Construction management II.",
    "sourceIds": [
      "inv-vote-591931",
      "inv-history-1176-2023",
      "inv-ord-1176-2023"
    ],
    "locator": "1176-2023, Nicholas Bankston, Affirmative. Consent agenda.",
    "period": "May 22, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-05-22"
  },
  {
    "id": "roll-1176-2023-mitchell-j-brown",
    "source": "mitchell-j-brown",
    "target": "columbus-1176-2023",
    "type": "control",
    "label": "Consent vote including 1176-2023",
    "evidence": "Mitchell J. Brown voted yes on the consent agenda that included Construction management II.",
    "sourceIds": [
      "inv-vote-591931",
      "inv-history-1176-2023",
      "inv-ord-1176-2023"
    ],
    "locator": "1176-2023, Mitchell Brown, Affirmative. Consent agenda.",
    "period": "May 22, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-05-22"
  },
  {
    "id": "roll-1176-2023-dorans",
    "source": "dorans",
    "target": "columbus-1176-2023",
    "type": "control",
    "label": "Consent vote including 1176-2023",
    "evidence": "Rob Dorans voted yes on the consent agenda that included Construction management II.",
    "sourceIds": [
      "inv-vote-591931",
      "inv-history-1176-2023",
      "inv-ord-1176-2023"
    ],
    "locator": "1176-2023, Rob Dorans, Affirmative. Consent agenda.",
    "period": "May 22, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-05-22"
  },
  {
    "id": "roll-1176-2023-shayla-favor",
    "source": "shayla-favor",
    "target": "columbus-1176-2023",
    "type": "control",
    "label": "Consent vote including 1176-2023",
    "evidence": "Shayla Favor voted yes on the consent agenda that included Construction management II.",
    "sourceIds": [
      "inv-vote-591931",
      "inv-history-1176-2023",
      "inv-ord-1176-2023"
    ],
    "locator": "1176-2023, Shayla Favor, Affirmative. Consent agenda.",
    "period": "May 22, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-05-22"
  },
  {
    "id": "roll-1176-2023-emmanuel-remy",
    "source": "emmanuel-remy",
    "target": "columbus-1176-2023",
    "type": "control",
    "label": "Consent vote including 1176-2023",
    "evidence": "Emmanuel Remy voted yes on the consent agenda that included Construction management II.",
    "sourceIds": [
      "inv-vote-591931",
      "inv-history-1176-2023",
      "inv-ord-1176-2023"
    ],
    "locator": "1176-2023, Emmanuel V. Remy, Affirmative. Consent agenda.",
    "period": "May 22, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-05-22"
  },
  {
    "id": "roll-1176-2023-hardin",
    "source": "hardin",
    "target": "columbus-1176-2023",
    "type": "control",
    "label": "Consent vote including 1176-2023",
    "evidence": "Shannon Hardin voted yes on the consent agenda that included Construction management II.",
    "sourceIds": [
      "inv-vote-591931",
      "inv-history-1176-2023",
      "inv-ord-1176-2023"
    ],
    "locator": "1176-2023, Shannon G. Hardin, Affirmative. Consent agenda.",
    "period": "May 22, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-05-22"
  },
  {
    "id": "award-1176-2023",
    "source": "columbus-1176-2023",
    "target": "aecom-technical",
    "type": "contract",
    "label": "$75,000 authorized",
    "evidence": "Council authorized up to $75,000 for construction management ii under 1176-2023. The ordinance gives spending authority. The ledger documents payments separately.",
    "sourceIds": [
      "inv-ord-1176-2023",
      "inv-history-1176-2023"
    ],
    "locator": "1176-2023, title, fiscal statement and authorizing sections",
    "period": "May 22, 2023",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "amount": 75000,
    "amountLabel": "$75,000",
    "unit": "USD authorization ceiling",
    "amountIsUpperBound": true,
    "eventDay": "2023-05-22"
  },
  {
    "id": "purpose-1176-2023",
    "source": "columbus-1176-2023",
    "target": "city-water-power",
    "type": "control",
    "label": "Approved construction management ii",
    "evidence": "The 1176-2023 authorization covers construction management ii.",
    "sourceIds": [
      "inv-ord-1176-2023"
    ],
    "locator": "1176-2023, project description",
    "period": "May 22, 2023",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2023-05-22"
  },
  {
    "id": "adopt-1774-2023",
    "source": "council",
    "target": "columbus-1774-2023",
    "type": "control",
    "label": "Consent agenda passed 7–0",
    "evidence": "Council included 1774-2023 in a consent package that passed 7–0.",
    "sourceIds": [
      "inv-ord-1774-2023",
      "inv-vote-593654",
      "inv-history-1774-2023"
    ],
    "locator": "1774-2023, action history and recorded vote",
    "period": "June 26, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2023-06-26"
  },
  {
    "id": "roll-1774-2023-bankston",
    "source": "bankston",
    "target": "columbus-1774-2023",
    "type": "control",
    "label": "Consent vote including 1774-2023",
    "evidence": "Nicholas Bankston voted yes on the consent agenda that included Wilson Avenue water lines.",
    "sourceIds": [
      "inv-vote-593654",
      "inv-history-1774-2023",
      "inv-ord-1774-2023"
    ],
    "locator": "1774-2023, Nicholas Bankston, Affirmative. Consent agenda.",
    "period": "June 26, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-06-26"
  },
  {
    "id": "roll-1774-2023-lourdes-barroso-de-padilla",
    "source": "lourdes-barroso-de-padilla",
    "target": "columbus-1774-2023",
    "type": "control",
    "label": "Consent vote including 1774-2023",
    "evidence": "Lourdes Barroso de Padilla voted yes on the consent agenda that included Wilson Avenue water lines.",
    "sourceIds": [
      "inv-vote-593654",
      "inv-history-1774-2023",
      "inv-ord-1774-2023"
    ],
    "locator": "1774-2023, Lourdes Barroso De Padilla, Affirmative. Consent agenda.",
    "period": "June 26, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-06-26"
  },
  {
    "id": "roll-1774-2023-mitchell-j-brown",
    "source": "mitchell-j-brown",
    "target": "columbus-1774-2023",
    "type": "control",
    "label": "Consent vote including 1774-2023",
    "evidence": "Mitchell J. Brown voted yes on the consent agenda that included Wilson Avenue water lines.",
    "sourceIds": [
      "inv-vote-593654",
      "inv-history-1774-2023",
      "inv-ord-1774-2023"
    ],
    "locator": "1774-2023, Mitchell Brown, Affirmative. Consent agenda.",
    "period": "June 26, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-06-26"
  },
  {
    "id": "roll-1774-2023-dorans",
    "source": "dorans",
    "target": "columbus-1774-2023",
    "type": "control",
    "label": "Consent vote including 1774-2023",
    "evidence": "Rob Dorans voted yes on the consent agenda that included Wilson Avenue water lines.",
    "sourceIds": [
      "inv-vote-593654",
      "inv-history-1774-2023",
      "inv-ord-1774-2023"
    ],
    "locator": "1774-2023, Rob Dorans, Affirmative. Consent agenda.",
    "period": "June 26, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-06-26"
  },
  {
    "id": "roll-1774-2023-shayla-favor",
    "source": "shayla-favor",
    "target": "columbus-1774-2023",
    "type": "control",
    "label": "Consent vote including 1774-2023",
    "evidence": "Shayla Favor voted yes on the consent agenda that included Wilson Avenue water lines.",
    "sourceIds": [
      "inv-vote-593654",
      "inv-history-1774-2023",
      "inv-ord-1774-2023"
    ],
    "locator": "1774-2023, Shayla Favor, Affirmative. Consent agenda.",
    "period": "June 26, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-06-26"
  },
  {
    "id": "roll-1774-2023-emmanuel-remy",
    "source": "emmanuel-remy",
    "target": "columbus-1774-2023",
    "type": "control",
    "label": "Consent vote including 1774-2023",
    "evidence": "Emmanuel Remy voted yes on the consent agenda that included Wilson Avenue water lines.",
    "sourceIds": [
      "inv-vote-593654",
      "inv-history-1774-2023",
      "inv-ord-1774-2023"
    ],
    "locator": "1774-2023, Emmanuel V. Remy, Affirmative. Consent agenda.",
    "period": "June 26, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-06-26"
  },
  {
    "id": "roll-1774-2023-hardin",
    "source": "hardin",
    "target": "columbus-1774-2023",
    "type": "control",
    "label": "Consent vote including 1774-2023",
    "evidence": "Shannon Hardin voted yes on the consent agenda that included Wilson Avenue water lines.",
    "sourceIds": [
      "inv-vote-593654",
      "inv-history-1774-2023",
      "inv-ord-1774-2023"
    ],
    "locator": "1774-2023, Shannon G. Hardin, Affirmative. Consent agenda.",
    "period": "June 26, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2023-06-26"
  },
  {
    "id": "award-1774-2023",
    "source": "columbus-1774-2023",
    "target": "aecom",
    "type": "contract",
    "label": "$47,118.32 authorized",
    "evidence": "Council authorized up to $47,118.32 for wilson avenue water lines under 1774-2023. The ordinance gives spending authority. The ledger documents payments separately.",
    "sourceIds": [
      "inv-ord-1774-2023",
      "inv-history-1774-2023"
    ],
    "locator": "1774-2023, title, fiscal statement and authorizing sections",
    "period": "June 26, 2023",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "amount": 47118.32,
    "amountLabel": "$47,118.32",
    "unit": "USD authorization ceiling",
    "amountIsUpperBound": true,
    "eventDay": "2023-06-26"
  },
  {
    "id": "purpose-1774-2023",
    "source": "columbus-1774-2023",
    "target": "city-water-power",
    "type": "control",
    "label": "Approved wilson avenue water lines",
    "evidence": "The 1774-2023 authorization covers wilson avenue water lines.",
    "sourceIds": [
      "inv-ord-1774-2023"
    ],
    "locator": "1774-2023, project description",
    "period": "June 26, 2023",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2023-06-26"
  },
  {
    "id": "adopt-2669-2023",
    "source": "council",
    "target": "columbus-2669-2023",
    "type": "control",
    "label": "Council approval · 7–0",
    "evidence": "Council approved 2669-2023 by a vote of 7–0. Shannon G. Hardin made the motion and Shayla Favor seconded it.",
    "sourceIds": [
      "inv-campus-design",
      "inv-vote-598064",
      "inv-history-2669-2023"
    ],
    "locator": "2669-2023, action history and recorded vote",
    "period": "October 16, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2023-10-16"
  },
  {
    "id": "roll-2669-2023-bankston",
    "source": "bankston",
    "target": "columbus-2669-2023",
    "type": "control",
    "label": "Voted yes on 2669-2023",
    "evidence": "Nicholas Bankston voted yes on Public safety campus design.",
    "sourceIds": [
      "inv-vote-598064",
      "inv-history-2669-2023",
      "inv-campus-design"
    ],
    "locator": "2669-2023, Nicholas Bankston, Affirmative. Recorded vote.",
    "period": "October 16, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 2669-2023 by a vote of 7–0.",
    "eventDay": "2023-10-16"
  },
  {
    "id": "roll-2669-2023-lourdes-barroso-de-padilla",
    "source": "lourdes-barroso-de-padilla",
    "target": "columbus-2669-2023",
    "type": "control",
    "label": "Voted yes on 2669-2023",
    "evidence": "Lourdes Barroso de Padilla voted yes on Public safety campus design.",
    "sourceIds": [
      "inv-vote-598064",
      "inv-history-2669-2023",
      "inv-campus-design"
    ],
    "locator": "2669-2023, Lourdes Barroso De Padilla, Affirmative. Recorded vote.",
    "period": "October 16, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 2669-2023 by a vote of 7–0.",
    "eventDay": "2023-10-16"
  },
  {
    "id": "roll-2669-2023-mitchell-j-brown",
    "source": "mitchell-j-brown",
    "target": "columbus-2669-2023",
    "type": "control",
    "label": "Voted yes on 2669-2023",
    "evidence": "Mitchell J. Brown voted yes on Public safety campus design.",
    "sourceIds": [
      "inv-vote-598064",
      "inv-history-2669-2023",
      "inv-campus-design"
    ],
    "locator": "2669-2023, Mitchell Brown, Affirmative. Recorded vote.",
    "period": "October 16, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 2669-2023 by a vote of 7–0.",
    "eventDay": "2023-10-16"
  },
  {
    "id": "roll-2669-2023-dorans",
    "source": "dorans",
    "target": "columbus-2669-2023",
    "type": "control",
    "label": "Voted yes on 2669-2023",
    "evidence": "Rob Dorans voted yes on Public safety campus design.",
    "sourceIds": [
      "inv-vote-598064",
      "inv-history-2669-2023",
      "inv-campus-design"
    ],
    "locator": "2669-2023, Rob Dorans, Affirmative. Recorded vote.",
    "period": "October 16, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 2669-2023 by a vote of 7–0.",
    "eventDay": "2023-10-16"
  },
  {
    "id": "roll-2669-2023-shayla-favor",
    "source": "shayla-favor",
    "target": "columbus-2669-2023",
    "type": "control",
    "label": "Seconded 2669-2023",
    "evidence": "Shayla Favor seconded the motion and voted yes on Public safety campus design.",
    "sourceIds": [
      "inv-vote-598064",
      "inv-history-2669-2023",
      "inv-campus-design"
    ],
    "locator": "2669-2023, Shayla Favor, Affirmative. Recorded vote.",
    "period": "October 16, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 2669-2023 by a vote of 7–0.",
    "eventDay": "2023-10-16"
  },
  {
    "id": "roll-2669-2023-emmanuel-remy",
    "source": "emmanuel-remy",
    "target": "columbus-2669-2023",
    "type": "control",
    "label": "Voted yes on 2669-2023",
    "evidence": "Emmanuel Remy voted yes on Public safety campus design.",
    "sourceIds": [
      "inv-vote-598064",
      "inv-history-2669-2023",
      "inv-campus-design"
    ],
    "locator": "2669-2023, Emmanuel V. Remy, Affirmative. Recorded vote.",
    "period": "October 16, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 2669-2023 by a vote of 7–0.",
    "eventDay": "2023-10-16"
  },
  {
    "id": "roll-2669-2023-hardin",
    "source": "hardin",
    "target": "columbus-2669-2023",
    "type": "control",
    "label": "Moved approval of 2669-2023",
    "evidence": "Shannon Hardin moved to approve 2669-2023 and voted yes. Public safety campus design.",
    "sourceIds": [
      "inv-vote-598064",
      "inv-history-2669-2023",
      "inv-campus-design"
    ],
    "locator": "2669-2023, Shannon G. Hardin, Affirmative. Recorded vote.",
    "period": "October 16, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 2669-2023 by a vote of 7–0.",
    "eventDay": "2023-10-16"
  },
  {
    "id": "award-2669-2023",
    "source": "columbus-2669-2023",
    "target": "aecom",
    "type": "contract",
    "label": "$8,328,810 authorized",
    "evidence": "Council authorized up to $8,328,810 for public safety campus design under 2669-2023. The ordinance gives spending authority. The ledger documents payments separately.",
    "sourceIds": [
      "inv-campus-design",
      "inv-history-2669-2023"
    ],
    "locator": "2669-2023, title, fiscal statement and authorizing sections",
    "period": "October 16, 2023",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "amount": 8328810,
    "amountLabel": "$8,328,810",
    "unit": "USD authorization ceiling",
    "amountIsUpperBound": true,
    "eventDay": "2023-10-16"
  },
  {
    "id": "purpose-2669-2023",
    "source": "columbus-2669-2023",
    "target": "public-safety-campus",
    "type": "control",
    "label": "Approved public safety campus design",
    "evidence": "The 2669-2023 authorization covers public safety campus design.",
    "sourceIds": [
      "inv-campus-design"
    ],
    "locator": "2669-2023, project description",
    "period": "October 16, 2023",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2023-10-16"
  },
  {
    "id": "adopt-1066-2024",
    "source": "council",
    "target": "columbus-1066-2024",
    "type": "control",
    "label": "Council approval · 7–0",
    "evidence": "Council approved 1066-2024 by a vote of 7–0. Christopher Wyche made the motion and Nancy Day-Achauer seconded it.",
    "sourceIds": [
      "inv-ord-1066-2024",
      "inv-vote-607253",
      "inv-history-1066-2024"
    ],
    "locator": "1066-2024, action history and recorded vote",
    "period": "May 13, 2024",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2024-05-13"
  },
  {
    "id": "roll-1066-2024-bankston",
    "source": "bankston",
    "target": "columbus-1066-2024",
    "type": "control",
    "label": "Voted yes on 1066-2024",
    "evidence": "Nicholas Bankston voted yes on Water controls upgrade.",
    "sourceIds": [
      "inv-vote-607253",
      "inv-history-1066-2024",
      "inv-ord-1066-2024"
    ],
    "locator": "1066-2024, Nicholas Bankston, Affirmative. Recorded vote.",
    "period": "May 13, 2024",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 1066-2024 by a vote of 7–0.",
    "eventDay": "2024-05-13"
  },
  {
    "id": "roll-1066-2024-lourdes-barroso-de-padilla",
    "source": "lourdes-barroso-de-padilla",
    "target": "columbus-1066-2024",
    "type": "control",
    "label": "Voted yes on 1066-2024",
    "evidence": "Lourdes Barroso de Padilla voted yes on Water controls upgrade.",
    "sourceIds": [
      "inv-vote-607253",
      "inv-history-1066-2024",
      "inv-ord-1066-2024"
    ],
    "locator": "1066-2024, Lourdes Barroso De Padilla, Affirmative. Recorded vote.",
    "period": "May 13, 2024",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 1066-2024 by a vote of 7–0.",
    "eventDay": "2024-05-13"
  },
  {
    "id": "roll-1066-2024-nancy-day-achauer",
    "source": "nancy-day-achauer",
    "target": "columbus-1066-2024",
    "type": "control",
    "label": "Seconded 1066-2024",
    "evidence": "Nancy Day-Achauer seconded the motion and voted yes on Water controls upgrade.",
    "sourceIds": [
      "inv-vote-607253",
      "inv-history-1066-2024",
      "inv-ord-1066-2024"
    ],
    "locator": "1066-2024, Nancy Day-Achauer, Affirmative. Recorded vote.",
    "period": "May 13, 2024",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 1066-2024 by a vote of 7–0.",
    "eventDay": "2024-05-13"
  },
  {
    "id": "roll-1066-2024-dorans",
    "source": "dorans",
    "target": "columbus-1066-2024",
    "type": "control",
    "label": "Voted yes on 1066-2024",
    "evidence": "Rob Dorans voted yes on Water controls upgrade.",
    "sourceIds": [
      "inv-vote-607253",
      "inv-history-1066-2024",
      "inv-ord-1066-2024"
    ],
    "locator": "1066-2024, Rob Dorans, Affirmative. Recorded vote.",
    "period": "May 13, 2024",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 1066-2024 by a vote of 7–0.",
    "eventDay": "2024-05-13"
  },
  {
    "id": "roll-1066-2024-melissa-green",
    "source": "melissa-green",
    "target": "columbus-1066-2024",
    "type": "control",
    "label": "Voted yes on 1066-2024",
    "evidence": "Melissa Green voted yes on Water controls upgrade.",
    "sourceIds": [
      "inv-vote-607253",
      "inv-history-1066-2024",
      "inv-ord-1066-2024"
    ],
    "locator": "1066-2024, Melissa Green, Affirmative. Recorded vote.",
    "period": "May 13, 2024",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 1066-2024 by a vote of 7–0.",
    "eventDay": "2024-05-13"
  },
  {
    "id": "roll-1066-2024-emmanuel-remy",
    "source": "emmanuel-remy",
    "target": "columbus-1066-2024",
    "type": "control",
    "label": "Voted yes on 1066-2024",
    "evidence": "Emmanuel Remy voted yes on Water controls upgrade.",
    "sourceIds": [
      "inv-vote-607253",
      "inv-history-1066-2024",
      "inv-ord-1066-2024"
    ],
    "locator": "1066-2024, Emmanuel V. Remy, Affirmative. Recorded vote.",
    "period": "May 13, 2024",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 1066-2024 by a vote of 7–0.",
    "eventDay": "2024-05-13"
  },
  {
    "id": "roll-1066-2024-christopher-wyche",
    "source": "christopher-wyche",
    "target": "columbus-1066-2024",
    "type": "control",
    "label": "Moved approval of 1066-2024",
    "evidence": "Christopher Wyche moved to approve 1066-2024 and voted yes. Water controls upgrade.",
    "sourceIds": [
      "inv-vote-607253",
      "inv-history-1066-2024",
      "inv-ord-1066-2024"
    ],
    "locator": "1066-2024, Christopher Wyche, Affirmative. Recorded vote.",
    "period": "May 13, 2024",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 1066-2024 by a vote of 7–0.",
    "eventDay": "2024-05-13"
  },
  {
    "id": "award-1066-2024",
    "source": "columbus-1066-2024",
    "target": "aecom-technical",
    "type": "contract",
    "label": "$1,699,708.93 authorized",
    "evidence": "Council authorized up to $1,699,708.93 for water controls upgrade under 1066-2024. The ordinance gives spending authority. The ledger documents payments separately.",
    "sourceIds": [
      "inv-ord-1066-2024",
      "inv-history-1066-2024"
    ],
    "locator": "1066-2024, title, fiscal statement and authorizing sections",
    "period": "May 13, 2024",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "amount": 1699708.93,
    "amountLabel": "$1,699,708.93",
    "unit": "USD authorization ceiling",
    "amountIsUpperBound": true,
    "eventDay": "2024-05-13"
  },
  {
    "id": "purpose-1066-2024",
    "source": "columbus-1066-2024",
    "target": "city-water-power",
    "type": "control",
    "label": "Approved water controls upgrade",
    "evidence": "The 1066-2024 authorization covers water controls upgrade.",
    "sourceIds": [
      "inv-ord-1066-2024"
    ],
    "locator": "1066-2024, project description",
    "period": "May 13, 2024",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2024-05-13"
  },
  {
    "id": "adopt-1550-2024",
    "source": "council",
    "target": "columbus-1550-2024",
    "type": "control",
    "label": "Consent agenda passed 8–0",
    "evidence": "Council included 1550-2024 in a consent package that passed 8–0.",
    "sourceIds": [
      "inv-ord-1550-2024",
      "inv-vote-609283",
      "inv-history-1550-2024"
    ],
    "locator": "1550-2024, action history and recorded vote",
    "period": "June 24, 2024",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2024-06-24"
  },
  {
    "id": "roll-1550-2024-bankston",
    "source": "bankston",
    "target": "columbus-1550-2024",
    "type": "control",
    "label": "Consent vote including 1550-2024",
    "evidence": "Nicholas Bankston voted yes on the consent agenda that included Campus construction management.",
    "sourceIds": [
      "inv-vote-609283",
      "inv-history-1550-2024",
      "inv-ord-1550-2024"
    ],
    "locator": "1550-2024, Nicholas Bankston, Affirmative. Consent agenda.",
    "period": "June 24, 2024",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2024-06-24"
  },
  {
    "id": "roll-1550-2024-lourdes-barroso-de-padilla",
    "source": "lourdes-barroso-de-padilla",
    "target": "columbus-1550-2024",
    "type": "control",
    "label": "Consent vote including 1550-2024",
    "evidence": "Lourdes Barroso de Padilla voted yes on the consent agenda that included Campus construction management.",
    "sourceIds": [
      "inv-vote-609283",
      "inv-history-1550-2024",
      "inv-ord-1550-2024"
    ],
    "locator": "1550-2024, Lourdes Barroso De Padilla, Affirmative. Consent agenda.",
    "period": "June 24, 2024",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2024-06-24"
  },
  {
    "id": "roll-1550-2024-nancy-day-achauer",
    "source": "nancy-day-achauer",
    "target": "columbus-1550-2024",
    "type": "control",
    "label": "Consent vote including 1550-2024",
    "evidence": "Nancy Day-Achauer voted yes on the consent agenda that included Campus construction management.",
    "sourceIds": [
      "inv-vote-609283",
      "inv-history-1550-2024",
      "inv-ord-1550-2024"
    ],
    "locator": "1550-2024, Nancy Day-Achauer, Affirmative. Consent agenda.",
    "period": "June 24, 2024",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2024-06-24"
  },
  {
    "id": "roll-1550-2024-dorans",
    "source": "dorans",
    "target": "columbus-1550-2024",
    "type": "control",
    "label": "Consent vote including 1550-2024",
    "evidence": "Rob Dorans voted yes on the consent agenda that included Campus construction management.",
    "sourceIds": [
      "inv-vote-609283",
      "inv-history-1550-2024",
      "inv-ord-1550-2024"
    ],
    "locator": "1550-2024, Rob Dorans, Affirmative. Consent agenda.",
    "period": "June 24, 2024",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2024-06-24"
  },
  {
    "id": "roll-1550-2024-melissa-green",
    "source": "melissa-green",
    "target": "columbus-1550-2024",
    "type": "control",
    "label": "Consent vote including 1550-2024",
    "evidence": "Melissa Green voted yes on the consent agenda that included Campus construction management.",
    "sourceIds": [
      "inv-vote-609283",
      "inv-history-1550-2024",
      "inv-ord-1550-2024"
    ],
    "locator": "1550-2024, Melissa Green, Affirmative. Consent agenda.",
    "period": "June 24, 2024",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2024-06-24"
  },
  {
    "id": "roll-1550-2024-emmanuel-remy",
    "source": "emmanuel-remy",
    "target": "columbus-1550-2024",
    "type": "control",
    "label": "Consent vote including 1550-2024",
    "evidence": "Emmanuel Remy voted yes on the consent agenda that included Campus construction management.",
    "sourceIds": [
      "inv-vote-609283",
      "inv-history-1550-2024",
      "inv-ord-1550-2024"
    ],
    "locator": "1550-2024, Emmanuel V. Remy, Affirmative. Consent agenda.",
    "period": "June 24, 2024",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2024-06-24"
  },
  {
    "id": "roll-1550-2024-christopher-wyche",
    "source": "christopher-wyche",
    "target": "columbus-1550-2024",
    "type": "control",
    "label": "Consent vote including 1550-2024",
    "evidence": "Christopher Wyche voted yes on the consent agenda that included Campus construction management.",
    "sourceIds": [
      "inv-vote-609283",
      "inv-history-1550-2024",
      "inv-ord-1550-2024"
    ],
    "locator": "1550-2024, Christopher Wyche, Affirmative. Consent agenda.",
    "period": "June 24, 2024",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2024-06-24"
  },
  {
    "id": "roll-1550-2024-hardin",
    "source": "hardin",
    "target": "columbus-1550-2024",
    "type": "control",
    "label": "Consent vote including 1550-2024",
    "evidence": "Shannon Hardin voted yes on the consent agenda that included Campus construction management.",
    "sourceIds": [
      "inv-vote-609283",
      "inv-history-1550-2024",
      "inv-ord-1550-2024"
    ],
    "locator": "1550-2024, Shannon G. Hardin, Affirmative. Consent agenda.",
    "period": "June 24, 2024",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2024-06-24"
  },
  {
    "id": "award-1550-2024",
    "source": "columbus-1550-2024",
    "target": "ck-construction",
    "type": "contract",
    "label": "$229,166 authorized",
    "evidence": "Council authorized up to $229,166 for campus construction management under 1550-2024. The ordinance gives spending authority. The ledger documents payments separately.",
    "sourceIds": [
      "inv-ord-1550-2024",
      "inv-history-1550-2024"
    ],
    "locator": "1550-2024, title, fiscal statement and authorizing sections",
    "period": "June 24, 2024",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "amount": 229166,
    "amountLabel": "$229,166",
    "unit": "USD authorization ceiling",
    "amountIsUpperBound": true,
    "eventDay": "2024-06-24"
  },
  {
    "id": "purpose-1550-2024",
    "source": "columbus-1550-2024",
    "target": "public-safety-campus",
    "type": "control",
    "label": "Approved campus construction management",
    "evidence": "The 1550-2024 authorization covers campus construction management.",
    "sourceIds": [
      "inv-ord-1550-2024"
    ],
    "locator": "1550-2024, project description",
    "period": "June 24, 2024",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2024-06-24"
  },
  {
    "id": "adopt-3112-2024",
    "source": "council",
    "target": "columbus-3112-2024",
    "type": "control",
    "label": "Consent agenda passed 8–0",
    "evidence": "Council included 3112-2024 in a consent package that passed 8–0.",
    "sourceIds": [
      "inv-ord-3112-2024",
      "inv-vote-616671",
      "inv-history-3112-2024"
    ],
    "locator": "3112-2024, action history and recorded vote",
    "period": "December 16, 2024",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2024-12-16"
  },
  {
    "id": "roll-3112-2024-bankston",
    "source": "bankston",
    "target": "columbus-3112-2024",
    "type": "control",
    "label": "Consent vote including 3112-2024",
    "evidence": "Nicholas Bankston voted yes on the consent agenda that included Sanitary pump station 13.",
    "sourceIds": [
      "inv-vote-616671",
      "inv-history-3112-2024",
      "inv-ord-3112-2024"
    ],
    "locator": "3112-2024, Nicholas Bankston, Affirmative. Consent agenda.",
    "period": "December 16, 2024",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2024-12-16"
  },
  {
    "id": "roll-3112-2024-lourdes-barroso-de-padilla",
    "source": "lourdes-barroso-de-padilla",
    "target": "columbus-3112-2024",
    "type": "control",
    "label": "Consent vote including 3112-2024",
    "evidence": "Lourdes Barroso de Padilla voted yes on the consent agenda that included Sanitary pump station 13.",
    "sourceIds": [
      "inv-vote-616671",
      "inv-history-3112-2024",
      "inv-ord-3112-2024"
    ],
    "locator": "3112-2024, Lourdes Barroso De Padilla, Affirmative. Consent agenda.",
    "period": "December 16, 2024",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2024-12-16"
  },
  {
    "id": "roll-3112-2024-nancy-day-achauer",
    "source": "nancy-day-achauer",
    "target": "columbus-3112-2024",
    "type": "control",
    "label": "Consent vote including 3112-2024",
    "evidence": "Nancy Day-Achauer voted yes on the consent agenda that included Sanitary pump station 13.",
    "sourceIds": [
      "inv-vote-616671",
      "inv-history-3112-2024",
      "inv-ord-3112-2024"
    ],
    "locator": "3112-2024, Nancy Day-Achauer, Affirmative. Consent agenda.",
    "period": "December 16, 2024",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2024-12-16"
  },
  {
    "id": "roll-3112-2024-dorans",
    "source": "dorans",
    "target": "columbus-3112-2024",
    "type": "control",
    "label": "Consent vote including 3112-2024",
    "evidence": "Rob Dorans voted yes on the consent agenda that included Sanitary pump station 13.",
    "sourceIds": [
      "inv-vote-616671",
      "inv-history-3112-2024",
      "inv-ord-3112-2024"
    ],
    "locator": "3112-2024, Rob Dorans, Affirmative. Consent agenda.",
    "period": "December 16, 2024",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2024-12-16"
  },
  {
    "id": "roll-3112-2024-melissa-green",
    "source": "melissa-green",
    "target": "columbus-3112-2024",
    "type": "control",
    "label": "Consent vote including 3112-2024",
    "evidence": "Melissa Green voted yes on the consent agenda that included Sanitary pump station 13.",
    "sourceIds": [
      "inv-vote-616671",
      "inv-history-3112-2024",
      "inv-ord-3112-2024"
    ],
    "locator": "3112-2024, Melissa Green, Affirmative. Consent agenda.",
    "period": "December 16, 2024",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2024-12-16"
  },
  {
    "id": "roll-3112-2024-emmanuel-remy",
    "source": "emmanuel-remy",
    "target": "columbus-3112-2024",
    "type": "control",
    "label": "Consent vote including 3112-2024",
    "evidence": "Emmanuel Remy voted yes on the consent agenda that included Sanitary pump station 13.",
    "sourceIds": [
      "inv-vote-616671",
      "inv-history-3112-2024",
      "inv-ord-3112-2024"
    ],
    "locator": "3112-2024, Emmanuel V. Remy, Affirmative. Consent agenda.",
    "period": "December 16, 2024",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2024-12-16"
  },
  {
    "id": "roll-3112-2024-christopher-wyche",
    "source": "christopher-wyche",
    "target": "columbus-3112-2024",
    "type": "control",
    "label": "Consent vote including 3112-2024",
    "evidence": "Christopher Wyche voted yes on the consent agenda that included Sanitary pump station 13.",
    "sourceIds": [
      "inv-vote-616671",
      "inv-history-3112-2024",
      "inv-ord-3112-2024"
    ],
    "locator": "3112-2024, Christopher Wyche, Affirmative. Consent agenda.",
    "period": "December 16, 2024",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2024-12-16"
  },
  {
    "id": "roll-3112-2024-hardin",
    "source": "hardin",
    "target": "columbus-3112-2024",
    "type": "control",
    "label": "Consent vote including 3112-2024",
    "evidence": "Shannon Hardin voted yes on the consent agenda that included Sanitary pump station 13.",
    "sourceIds": [
      "inv-vote-616671",
      "inv-history-3112-2024",
      "inv-ord-3112-2024"
    ],
    "locator": "3112-2024, Shannon G. Hardin, Affirmative. Consent agenda.",
    "period": "December 16, 2024",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2024-12-16"
  },
  {
    "id": "award-3112-2024",
    "source": "columbus-3112-2024",
    "target": "aecom-technical",
    "type": "contract",
    "label": "$417,248.79 authorized",
    "evidence": "Council authorized up to $417,248.79 for sanitary pump station 13 under 3112-2024. The ordinance gives spending authority. The ledger documents payments separately.",
    "sourceIds": [
      "inv-ord-3112-2024",
      "inv-history-3112-2024"
    ],
    "locator": "3112-2024, title, fiscal statement and authorizing sections",
    "period": "December 16, 2024",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "amount": 417248.79,
    "amountLabel": "$417,248.79",
    "unit": "USD authorization ceiling",
    "amountIsUpperBound": true,
    "eventDay": "2024-12-16"
  },
  {
    "id": "purpose-3112-2024",
    "source": "columbus-3112-2024",
    "target": "city-water-power",
    "type": "control",
    "label": "Approved sanitary pump station 13",
    "evidence": "The 3112-2024 authorization covers sanitary pump station 13.",
    "sourceIds": [
      "inv-ord-3112-2024"
    ],
    "locator": "3112-2024, project description",
    "period": "December 16, 2024",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2024-12-16"
  },
  {
    "id": "adopt-0284-2025",
    "source": "council",
    "target": "columbus-0284-2025",
    "type": "control",
    "label": "Council approval · 7–0",
    "evidence": "Council approved 0284-2025 by a vote of 7–0. Rob Dorans made the motion and Melissa Green seconded it.",
    "sourceIds": [
      "inv-ord-0284-2025",
      "inv-vote-619578",
      "inv-history-0284-2025"
    ],
    "locator": "0284-2025, action history and recorded vote",
    "period": "March 3, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2025-03-03"
  },
  {
    "id": "roll-0284-2025-otto-beatty-iii",
    "source": "otto-beatty-iii",
    "target": "columbus-0284-2025",
    "type": "control",
    "label": "Voted yes on 0284-2025",
    "evidence": "Otto Beatty III voted yes on Public safety campus redesign.",
    "sourceIds": [
      "inv-vote-619578",
      "inv-history-0284-2025",
      "inv-ord-0284-2025"
    ],
    "locator": "0284-2025, Otto Beatty III, Affirmative. Recorded vote.",
    "period": "March 3, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 0284-2025 by a vote of 7–0.",
    "eventDay": "2025-03-03"
  },
  {
    "id": "roll-0284-2025-nancy-day-achauer",
    "source": "nancy-day-achauer",
    "target": "columbus-0284-2025",
    "type": "control",
    "label": "Voted yes on 0284-2025",
    "evidence": "Nancy Day-Achauer voted yes on Public safety campus redesign.",
    "sourceIds": [
      "inv-vote-619578",
      "inv-history-0284-2025",
      "inv-ord-0284-2025"
    ],
    "locator": "0284-2025, Nancy Day-Achauer, Affirmative. Recorded vote.",
    "period": "March 3, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 0284-2025 by a vote of 7–0.",
    "eventDay": "2025-03-03"
  },
  {
    "id": "roll-0284-2025-dorans",
    "source": "dorans",
    "target": "columbus-0284-2025",
    "type": "control",
    "label": "Moved approval of 0284-2025",
    "evidence": "Rob Dorans moved to approve 0284-2025 and voted yes. Public safety campus redesign.",
    "sourceIds": [
      "inv-vote-619578",
      "inv-history-0284-2025",
      "inv-ord-0284-2025"
    ],
    "locator": "0284-2025, Rob Dorans, Affirmative. Recorded vote.",
    "period": "March 3, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 0284-2025 by a vote of 7–0.",
    "eventDay": "2025-03-03"
  },
  {
    "id": "roll-0284-2025-melissa-green",
    "source": "melissa-green",
    "target": "columbus-0284-2025",
    "type": "control",
    "label": "Seconded 0284-2025",
    "evidence": "Melissa Green seconded the motion and voted yes on Public safety campus redesign.",
    "sourceIds": [
      "inv-vote-619578",
      "inv-history-0284-2025",
      "inv-ord-0284-2025"
    ],
    "locator": "0284-2025, Melissa Green, Affirmative. Recorded vote.",
    "period": "March 3, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 0284-2025 by a vote of 7–0.",
    "eventDay": "2025-03-03"
  },
  {
    "id": "roll-0284-2025-emmanuel-remy",
    "source": "emmanuel-remy",
    "target": "columbus-0284-2025",
    "type": "control",
    "label": "Voted yes on 0284-2025",
    "evidence": "Emmanuel Remy voted yes on Public safety campus redesign.",
    "sourceIds": [
      "inv-vote-619578",
      "inv-history-0284-2025",
      "inv-ord-0284-2025"
    ],
    "locator": "0284-2025, Emmanuel V. Remy, Affirmative. Recorded vote.",
    "period": "March 3, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 0284-2025 by a vote of 7–0.",
    "eventDay": "2025-03-03"
  },
  {
    "id": "roll-0284-2025-christopher-wyche",
    "source": "christopher-wyche",
    "target": "columbus-0284-2025",
    "type": "control",
    "label": "Voted yes on 0284-2025",
    "evidence": "Christopher Wyche voted yes on Public safety campus redesign.",
    "sourceIds": [
      "inv-vote-619578",
      "inv-history-0284-2025",
      "inv-ord-0284-2025"
    ],
    "locator": "0284-2025, Christopher Wyche, Affirmative. Recorded vote.",
    "period": "March 3, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 0284-2025 by a vote of 7–0.",
    "eventDay": "2025-03-03"
  },
  {
    "id": "roll-0284-2025-hardin",
    "source": "hardin",
    "target": "columbus-0284-2025",
    "type": "control",
    "label": "Voted yes on 0284-2025",
    "evidence": "Shannon Hardin voted yes on Public safety campus redesign.",
    "sourceIds": [
      "inv-vote-619578",
      "inv-history-0284-2025",
      "inv-ord-0284-2025"
    ],
    "locator": "0284-2025, Shannon G. Hardin, Affirmative. Recorded vote.",
    "period": "March 3, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 0284-2025 by a vote of 7–0.",
    "eventDay": "2025-03-03"
  },
  {
    "id": "award-0284-2025",
    "source": "columbus-0284-2025",
    "target": "aecom",
    "type": "contract",
    "label": "$2,100,000 authorized",
    "evidence": "Council authorized up to $2,100,000 for public safety campus redesign under 0284-2025. The redesign increased the original design authority after the expanded scope exceeded the budget.",
    "sourceIds": [
      "inv-ord-0284-2025",
      "inv-history-0284-2025"
    ],
    "locator": "0284-2025, title, fiscal statement and authorizing sections",
    "period": "March 3, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "amount": 2100000,
    "amountLabel": "$2,100,000",
    "unit": "USD authorization ceiling",
    "amountIsUpperBound": true,
    "eventDay": "2025-03-03"
  },
  {
    "id": "purpose-0284-2025",
    "source": "columbus-0284-2025",
    "target": "public-safety-campus",
    "type": "control",
    "label": "Approved public safety campus redesign",
    "evidence": "The 0284-2025 authorization covers public safety campus redesign.",
    "sourceIds": [
      "inv-ord-0284-2025"
    ],
    "locator": "0284-2025, project description",
    "period": "March 3, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-03-03"
  },
  {
    "id": "adopt-0432-2025",
    "source": "council",
    "target": "columbus-0432-2025",
    "type": "control",
    "label": "Consent agenda passed 9–0",
    "evidence": "Council included 0432-2025 in a consent package that passed 9–0.",
    "sourceIds": [
      "inv-ord-0432-2025",
      "inv-vote-620772",
      "inv-history-0432-2025"
    ],
    "locator": "0432-2025, action history and recorded vote",
    "period": "March 24, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2025-03-24"
  },
  {
    "id": "roll-0432-2025-bankston",
    "source": "bankston",
    "target": "columbus-0432-2025",
    "type": "control",
    "label": "Consent vote including 0432-2025",
    "evidence": "Nicholas Bankston voted yes on the consent agenda that included Beechwood Road water lines.",
    "sourceIds": [
      "inv-vote-620772",
      "inv-history-0432-2025",
      "inv-ord-0432-2025"
    ],
    "locator": "0432-2025, Nicholas Bankston, Affirmative. Consent agenda.",
    "period": "March 24, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2025-03-24"
  },
  {
    "id": "roll-0432-2025-lourdes-barroso-de-padilla",
    "source": "lourdes-barroso-de-padilla",
    "target": "columbus-0432-2025",
    "type": "control",
    "label": "Consent vote including 0432-2025",
    "evidence": "Lourdes Barroso de Padilla voted yes on the consent agenda that included Beechwood Road water lines.",
    "sourceIds": [
      "inv-vote-620772",
      "inv-history-0432-2025",
      "inv-ord-0432-2025"
    ],
    "locator": "0432-2025, Lourdes Barroso De Padilla, Affirmative. Consent agenda.",
    "period": "March 24, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2025-03-24"
  },
  {
    "id": "roll-0432-2025-otto-beatty-iii",
    "source": "otto-beatty-iii",
    "target": "columbus-0432-2025",
    "type": "control",
    "label": "Consent vote including 0432-2025",
    "evidence": "Otto Beatty III voted yes on the consent agenda that included Beechwood Road water lines.",
    "sourceIds": [
      "inv-vote-620772",
      "inv-history-0432-2025",
      "inv-ord-0432-2025"
    ],
    "locator": "0432-2025, Otto Beatty III, Affirmative. Consent agenda.",
    "period": "March 24, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2025-03-24"
  },
  {
    "id": "roll-0432-2025-nancy-day-achauer",
    "source": "nancy-day-achauer",
    "target": "columbus-0432-2025",
    "type": "control",
    "label": "Consent vote including 0432-2025",
    "evidence": "Nancy Day-Achauer voted yes on the consent agenda that included Beechwood Road water lines.",
    "sourceIds": [
      "inv-vote-620772",
      "inv-history-0432-2025",
      "inv-ord-0432-2025"
    ],
    "locator": "0432-2025, Nancy Day-Achauer, Affirmative. Consent agenda.",
    "period": "March 24, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2025-03-24"
  },
  {
    "id": "roll-0432-2025-dorans",
    "source": "dorans",
    "target": "columbus-0432-2025",
    "type": "control",
    "label": "Consent vote including 0432-2025",
    "evidence": "Rob Dorans voted yes on the consent agenda that included Beechwood Road water lines.",
    "sourceIds": [
      "inv-vote-620772",
      "inv-history-0432-2025",
      "inv-ord-0432-2025"
    ],
    "locator": "0432-2025, Rob Dorans, Affirmative. Consent agenda.",
    "period": "March 24, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2025-03-24"
  },
  {
    "id": "roll-0432-2025-melissa-green",
    "source": "melissa-green",
    "target": "columbus-0432-2025",
    "type": "control",
    "label": "Consent vote including 0432-2025",
    "evidence": "Melissa Green voted yes on the consent agenda that included Beechwood Road water lines.",
    "sourceIds": [
      "inv-vote-620772",
      "inv-history-0432-2025",
      "inv-ord-0432-2025"
    ],
    "locator": "0432-2025, Melissa Green, Affirmative. Consent agenda.",
    "period": "March 24, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2025-03-24"
  },
  {
    "id": "roll-0432-2025-emmanuel-remy",
    "source": "emmanuel-remy",
    "target": "columbus-0432-2025",
    "type": "control",
    "label": "Consent vote including 0432-2025",
    "evidence": "Emmanuel Remy voted yes on the consent agenda that included Beechwood Road water lines.",
    "sourceIds": [
      "inv-vote-620772",
      "inv-history-0432-2025",
      "inv-ord-0432-2025"
    ],
    "locator": "0432-2025, Emmanuel V. Remy, Affirmative. Consent agenda.",
    "period": "March 24, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2025-03-24"
  },
  {
    "id": "roll-0432-2025-christopher-wyche",
    "source": "christopher-wyche",
    "target": "columbus-0432-2025",
    "type": "control",
    "label": "Consent vote including 0432-2025",
    "evidence": "Christopher Wyche voted yes on the consent agenda that included Beechwood Road water lines.",
    "sourceIds": [
      "inv-vote-620772",
      "inv-history-0432-2025",
      "inv-ord-0432-2025"
    ],
    "locator": "0432-2025, Christopher Wyche, Affirmative. Consent agenda.",
    "period": "March 24, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2025-03-24"
  },
  {
    "id": "roll-0432-2025-hardin",
    "source": "hardin",
    "target": "columbus-0432-2025",
    "type": "control",
    "label": "Consent vote including 0432-2025",
    "evidence": "Shannon Hardin voted yes on the consent agenda that included Beechwood Road water lines.",
    "sourceIds": [
      "inv-vote-620772",
      "inv-history-0432-2025",
      "inv-ord-0432-2025"
    ],
    "locator": "0432-2025, Shannon G. Hardin, Affirmative. Consent agenda.",
    "period": "March 24, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2025-03-24"
  },
  {
    "id": "award-0432-2025",
    "source": "columbus-0432-2025",
    "target": "aecom-technical",
    "type": "contract",
    "label": "$433,492.64 authorized",
    "evidence": "Council authorized up to $433,492.64 for beechwood road water lines under 0432-2025. The ordinance gives spending authority. The ledger documents payments separately.",
    "sourceIds": [
      "inv-ord-0432-2025",
      "inv-history-0432-2025"
    ],
    "locator": "0432-2025, title, fiscal statement and authorizing sections",
    "period": "March 24, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "amount": 433492.64,
    "amountLabel": "$433,492.64",
    "unit": "USD authorization ceiling",
    "amountIsUpperBound": true,
    "eventDay": "2025-03-24"
  },
  {
    "id": "purpose-0432-2025",
    "source": "columbus-0432-2025",
    "target": "city-water-power",
    "type": "control",
    "label": "Approved beechwood road water lines",
    "evidence": "The 0432-2025 authorization covers beechwood road water lines.",
    "sourceIds": [
      "inv-ord-0432-2025"
    ],
    "locator": "0432-2025, project description",
    "period": "March 24, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-03-24"
  },
  {
    "id": "adopt-a0088-2025",
    "source": "council",
    "target": "columbus-a0088-2025",
    "type": "control",
    "label": "Consent agenda passed 8–0",
    "evidence": "Council included A0088-2025 in a consent package that passed 8–0.",
    "sourceIds": [
      "inv-ord-a0088-2025",
      "inv-vote-622521",
      "inv-history-a0088-2025"
    ],
    "locator": "A0088-2025, action history and recorded vote",
    "period": "April 28, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2025-04-28"
  },
  {
    "id": "roll-a0088-2025-bankston",
    "source": "bankston",
    "target": "columbus-a0088-2025",
    "type": "control",
    "label": "Consent vote including A0088-2025",
    "evidence": "Nicholas Bankston voted yes on the consent agenda that included Sayre’s COTA appointment.",
    "sourceIds": [
      "inv-vote-622521",
      "inv-history-a0088-2025",
      "inv-ord-a0088-2025"
    ],
    "locator": "A0088-2025, Nicholas Bankston, Affirmative. Consent agenda.",
    "period": "April 28, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2025-04-28"
  },
  {
    "id": "roll-a0088-2025-lourdes-barroso-de-padilla",
    "source": "lourdes-barroso-de-padilla",
    "target": "columbus-a0088-2025",
    "type": "control",
    "label": "Consent vote including A0088-2025",
    "evidence": "Lourdes Barroso de Padilla voted yes on the consent agenda that included Sayre’s COTA appointment.",
    "sourceIds": [
      "inv-vote-622521",
      "inv-history-a0088-2025",
      "inv-ord-a0088-2025"
    ],
    "locator": "A0088-2025, Lourdes Barroso De Padilla, Affirmative. Consent agenda.",
    "period": "April 28, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2025-04-28"
  },
  {
    "id": "roll-a0088-2025-otto-beatty-iii",
    "source": "otto-beatty-iii",
    "target": "columbus-a0088-2025",
    "type": "control",
    "label": "Consent vote including A0088-2025",
    "evidence": "Otto Beatty III voted yes on the consent agenda that included Sayre’s COTA appointment.",
    "sourceIds": [
      "inv-vote-622521",
      "inv-history-a0088-2025",
      "inv-ord-a0088-2025"
    ],
    "locator": "A0088-2025, Otto Beatty III, Affirmative. Consent agenda.",
    "period": "April 28, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2025-04-28"
  },
  {
    "id": "roll-a0088-2025-nancy-day-achauer",
    "source": "nancy-day-achauer",
    "target": "columbus-a0088-2025",
    "type": "control",
    "label": "Consent vote including A0088-2025",
    "evidence": "Nancy Day-Achauer voted yes on the consent agenda that included Sayre’s COTA appointment.",
    "sourceIds": [
      "inv-vote-622521",
      "inv-history-a0088-2025",
      "inv-ord-a0088-2025"
    ],
    "locator": "A0088-2025, Nancy Day-Achauer, Affirmative. Consent agenda.",
    "period": "April 28, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2025-04-28"
  },
  {
    "id": "roll-a0088-2025-dorans",
    "source": "dorans",
    "target": "columbus-a0088-2025",
    "type": "control",
    "label": "Consent vote including A0088-2025",
    "evidence": "Rob Dorans voted yes on the consent agenda that included Sayre’s COTA appointment.",
    "sourceIds": [
      "inv-vote-622521",
      "inv-history-a0088-2025",
      "inv-ord-a0088-2025"
    ],
    "locator": "A0088-2025, Rob Dorans, Affirmative. Consent agenda.",
    "period": "April 28, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2025-04-28"
  },
  {
    "id": "roll-a0088-2025-melissa-green",
    "source": "melissa-green",
    "target": "columbus-a0088-2025",
    "type": "control",
    "label": "Consent vote including A0088-2025",
    "evidence": "Melissa Green voted yes on the consent agenda that included Sayre’s COTA appointment.",
    "sourceIds": [
      "inv-vote-622521",
      "inv-history-a0088-2025",
      "inv-ord-a0088-2025"
    ],
    "locator": "A0088-2025, Melissa Green, Affirmative. Consent agenda.",
    "period": "April 28, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2025-04-28"
  },
  {
    "id": "roll-a0088-2025-emmanuel-remy",
    "source": "emmanuel-remy",
    "target": "columbus-a0088-2025",
    "type": "control",
    "label": "Consent vote including A0088-2025",
    "evidence": "Emmanuel Remy voted yes on the consent agenda that included Sayre’s COTA appointment.",
    "sourceIds": [
      "inv-vote-622521",
      "inv-history-a0088-2025",
      "inv-ord-a0088-2025"
    ],
    "locator": "A0088-2025, Emmanuel V. Remy, Affirmative. Consent agenda.",
    "period": "April 28, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2025-04-28"
  },
  {
    "id": "roll-a0088-2025-christopher-wyche",
    "source": "christopher-wyche",
    "target": "columbus-a0088-2025",
    "type": "control",
    "label": "Consent vote including A0088-2025",
    "evidence": "Christopher Wyche voted yes on the consent agenda that included Sayre’s COTA appointment.",
    "sourceIds": [
      "inv-vote-622521",
      "inv-history-a0088-2025",
      "inv-ord-a0088-2025"
    ],
    "locator": "A0088-2025, Christopher Wyche, Affirmative. Consent agenda.",
    "period": "April 28, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2025-04-28"
  },
  {
    "id": "appoint-stephen-sayre",
    "source": "columbus-a0088-2025",
    "target": "stephen-sayre",
    "type": "board",
    "label": "Columbus appointment to COTA",
    "evidence": "Council approved Stephen Sayre for a city-appointed seat on the transit board.",
    "sourceIds": [
      "inv-ord-a0088-2025",
      "inv-history-a0088-2025"
    ],
    "locator": "A0088-2025, appointment and action date",
    "period": "April 28, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2025-04-28"
  },
  {
    "id": "adopt-1139-2025",
    "source": "council",
    "target": "columbus-1139-2025",
    "type": "control",
    "label": "Council approval · 9–0",
    "evidence": "Council approved 1139-2025 by a vote of 9–0. Christopher Wyche made the motion and Melissa Green seconded it.",
    "sourceIds": [
      "inv-ord-1139-2025",
      "inv-vote-624145",
      "inv-history-1139-2025"
    ],
    "locator": "1139-2025, action history and recorded vote",
    "period": "June 2, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2025-06-02"
  },
  {
    "id": "roll-1139-2025-bankston",
    "source": "bankston",
    "target": "columbus-1139-2025",
    "type": "control",
    "label": "Voted yes on 1139-2025",
    "evidence": "Nicholas Bankston voted yes on Three Creeks relief tunnel.",
    "sourceIds": [
      "inv-vote-624145",
      "inv-history-1139-2025",
      "inv-ord-1139-2025"
    ],
    "locator": "1139-2025, Nicholas Bankston, Affirmative. Recorded vote.",
    "period": "June 2, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 1139-2025 by a vote of 9–0.",
    "eventDay": "2025-06-02"
  },
  {
    "id": "roll-1139-2025-lourdes-barroso-de-padilla",
    "source": "lourdes-barroso-de-padilla",
    "target": "columbus-1139-2025",
    "type": "control",
    "label": "Voted yes on 1139-2025",
    "evidence": "Lourdes Barroso de Padilla voted yes on Three Creeks relief tunnel.",
    "sourceIds": [
      "inv-vote-624145",
      "inv-history-1139-2025",
      "inv-ord-1139-2025"
    ],
    "locator": "1139-2025, Lourdes Barroso De Padilla, Affirmative. Recorded vote.",
    "period": "June 2, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 1139-2025 by a vote of 9–0.",
    "eventDay": "2025-06-02"
  },
  {
    "id": "roll-1139-2025-otto-beatty-iii",
    "source": "otto-beatty-iii",
    "target": "columbus-1139-2025",
    "type": "control",
    "label": "Voted yes on 1139-2025",
    "evidence": "Otto Beatty III voted yes on Three Creeks relief tunnel.",
    "sourceIds": [
      "inv-vote-624145",
      "inv-history-1139-2025",
      "inv-ord-1139-2025"
    ],
    "locator": "1139-2025, Otto Beatty III, Affirmative. Recorded vote.",
    "period": "June 2, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 1139-2025 by a vote of 9–0.",
    "eventDay": "2025-06-02"
  },
  {
    "id": "roll-1139-2025-nancy-day-achauer",
    "source": "nancy-day-achauer",
    "target": "columbus-1139-2025",
    "type": "control",
    "label": "Voted yes on 1139-2025",
    "evidence": "Nancy Day-Achauer voted yes on Three Creeks relief tunnel.",
    "sourceIds": [
      "inv-vote-624145",
      "inv-history-1139-2025",
      "inv-ord-1139-2025"
    ],
    "locator": "1139-2025, Nancy Day-Achauer, Affirmative. Recorded vote.",
    "period": "June 2, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 1139-2025 by a vote of 9–0.",
    "eventDay": "2025-06-02"
  },
  {
    "id": "roll-1139-2025-dorans",
    "source": "dorans",
    "target": "columbus-1139-2025",
    "type": "control",
    "label": "Voted yes on 1139-2025",
    "evidence": "Rob Dorans voted yes on Three Creeks relief tunnel.",
    "sourceIds": [
      "inv-vote-624145",
      "inv-history-1139-2025",
      "inv-ord-1139-2025"
    ],
    "locator": "1139-2025, Rob Dorans, Affirmative. Recorded vote.",
    "period": "June 2, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 1139-2025 by a vote of 9–0.",
    "eventDay": "2025-06-02"
  },
  {
    "id": "roll-1139-2025-melissa-green",
    "source": "melissa-green",
    "target": "columbus-1139-2025",
    "type": "control",
    "label": "Seconded 1139-2025",
    "evidence": "Melissa Green seconded the motion and voted yes on Three Creeks relief tunnel.",
    "sourceIds": [
      "inv-vote-624145",
      "inv-history-1139-2025",
      "inv-ord-1139-2025"
    ],
    "locator": "1139-2025, Melissa Green, Affirmative. Recorded vote.",
    "period": "June 2, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 1139-2025 by a vote of 9–0.",
    "eventDay": "2025-06-02"
  },
  {
    "id": "roll-1139-2025-emmanuel-remy",
    "source": "emmanuel-remy",
    "target": "columbus-1139-2025",
    "type": "control",
    "label": "Voted yes on 1139-2025",
    "evidence": "Emmanuel Remy voted yes on Three Creeks relief tunnel.",
    "sourceIds": [
      "inv-vote-624145",
      "inv-history-1139-2025",
      "inv-ord-1139-2025"
    ],
    "locator": "1139-2025, Emmanuel V. Remy, Affirmative. Recorded vote.",
    "period": "June 2, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 1139-2025 by a vote of 9–0.",
    "eventDay": "2025-06-02"
  },
  {
    "id": "roll-1139-2025-christopher-wyche",
    "source": "christopher-wyche",
    "target": "columbus-1139-2025",
    "type": "control",
    "label": "Moved approval of 1139-2025",
    "evidence": "Christopher Wyche moved to approve 1139-2025 and voted yes. Three Creeks relief tunnel.",
    "sourceIds": [
      "inv-vote-624145",
      "inv-history-1139-2025",
      "inv-ord-1139-2025"
    ],
    "locator": "1139-2025, Christopher Wyche, Affirmative. Recorded vote.",
    "period": "June 2, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 1139-2025 by a vote of 9–0.",
    "eventDay": "2025-06-02"
  },
  {
    "id": "roll-1139-2025-hardin",
    "source": "hardin",
    "target": "columbus-1139-2025",
    "type": "control",
    "label": "Voted yes on 1139-2025",
    "evidence": "Shannon Hardin voted yes on Three Creeks relief tunnel.",
    "sourceIds": [
      "inv-vote-624145",
      "inv-history-1139-2025",
      "inv-ord-1139-2025"
    ],
    "locator": "1139-2025, Shannon G. Hardin, Affirmative. Recorded vote.",
    "period": "June 2, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 1139-2025 by a vote of 9–0.",
    "eventDay": "2025-06-02"
  },
  {
    "id": "award-1139-2025",
    "source": "columbus-1139-2025",
    "target": "aecom-technical",
    "type": "contract",
    "label": "$5,569,669.75 authorized",
    "evidence": "Council authorized up to $5,569,669.75 for three creeks relief tunnel under 1139-2025. The ordinance gives spending authority. The ledger documents payments separately.",
    "sourceIds": [
      "inv-ord-1139-2025",
      "inv-history-1139-2025"
    ],
    "locator": "1139-2025, title, fiscal statement and authorizing sections",
    "period": "June 2, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "amount": 5569669.75,
    "amountLabel": "$5,569,669.75",
    "unit": "USD authorization ceiling",
    "amountIsUpperBound": true,
    "eventDay": "2025-06-02"
  },
  {
    "id": "purpose-1139-2025",
    "source": "columbus-1139-2025",
    "target": "city-water-power",
    "type": "control",
    "label": "Approved three creeks relief tunnel",
    "evidence": "The 1139-2025 authorization covers three creeks relief tunnel.",
    "sourceIds": [
      "inv-ord-1139-2025"
    ],
    "locator": "1139-2025, project description",
    "period": "June 2, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-06-02"
  },
  {
    "id": "adopt-2111-2025",
    "source": "council",
    "target": "columbus-2111-2025",
    "type": "control",
    "label": "Council approval · 9–0",
    "evidence": "Council approved 2111-2025 by a vote of 9–0. Nicholas Bankston made the motion and Lourdes Barroso De Padilla seconded it.",
    "sourceIds": [
      "inv-ord-2111-2025",
      "inv-vote-626892",
      "inv-history-2111-2025"
    ],
    "locator": "2111-2025, action history and recorded vote",
    "period": "July 28, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2025-07-28"
  },
  {
    "id": "roll-2111-2025-bankston",
    "source": "bankston",
    "target": "columbus-2111-2025",
    "type": "control",
    "label": "Moved approval of 2111-2025",
    "evidence": "Nicholas Bankston moved to approve 2111-2025 and voted yes. Campus owner representation.",
    "sourceIds": [
      "inv-vote-626892",
      "inv-history-2111-2025",
      "inv-ord-2111-2025"
    ],
    "locator": "2111-2025, Nicholas Bankston, Affirmative. Recorded vote.",
    "period": "July 28, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 2111-2025 by a vote of 9–0.",
    "eventDay": "2025-07-28"
  },
  {
    "id": "roll-2111-2025-lourdes-barroso-de-padilla",
    "source": "lourdes-barroso-de-padilla",
    "target": "columbus-2111-2025",
    "type": "control",
    "label": "Seconded 2111-2025",
    "evidence": "Lourdes Barroso de Padilla seconded the motion and voted yes on Campus owner representation.",
    "sourceIds": [
      "inv-vote-626892",
      "inv-history-2111-2025",
      "inv-ord-2111-2025"
    ],
    "locator": "2111-2025, Lourdes Barroso De Padilla, Affirmative. Recorded vote.",
    "period": "July 28, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 2111-2025 by a vote of 9–0.",
    "eventDay": "2025-07-28"
  },
  {
    "id": "roll-2111-2025-otto-beatty-iii",
    "source": "otto-beatty-iii",
    "target": "columbus-2111-2025",
    "type": "control",
    "label": "Voted yes on 2111-2025",
    "evidence": "Otto Beatty III voted yes on Campus owner representation.",
    "sourceIds": [
      "inv-vote-626892",
      "inv-history-2111-2025",
      "inv-ord-2111-2025"
    ],
    "locator": "2111-2025, Otto Beatty III, Affirmative. Recorded vote.",
    "period": "July 28, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 2111-2025 by a vote of 9–0.",
    "eventDay": "2025-07-28"
  },
  {
    "id": "roll-2111-2025-nancy-day-achauer",
    "source": "nancy-day-achauer",
    "target": "columbus-2111-2025",
    "type": "control",
    "label": "Voted yes on 2111-2025",
    "evidence": "Nancy Day-Achauer voted yes on Campus owner representation.",
    "sourceIds": [
      "inv-vote-626892",
      "inv-history-2111-2025",
      "inv-ord-2111-2025"
    ],
    "locator": "2111-2025, Nancy Day-Achauer, Affirmative. Recorded vote.",
    "period": "July 28, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 2111-2025 by a vote of 9–0.",
    "eventDay": "2025-07-28"
  },
  {
    "id": "roll-2111-2025-dorans",
    "source": "dorans",
    "target": "columbus-2111-2025",
    "type": "control",
    "label": "Voted yes on 2111-2025",
    "evidence": "Rob Dorans voted yes on Campus owner representation.",
    "sourceIds": [
      "inv-vote-626892",
      "inv-history-2111-2025",
      "inv-ord-2111-2025"
    ],
    "locator": "2111-2025, Rob Dorans, Affirmative. Recorded vote.",
    "period": "July 28, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 2111-2025 by a vote of 9–0.",
    "eventDay": "2025-07-28"
  },
  {
    "id": "roll-2111-2025-melissa-green",
    "source": "melissa-green",
    "target": "columbus-2111-2025",
    "type": "control",
    "label": "Voted yes on 2111-2025",
    "evidence": "Melissa Green voted yes on Campus owner representation.",
    "sourceIds": [
      "inv-vote-626892",
      "inv-history-2111-2025",
      "inv-ord-2111-2025"
    ],
    "locator": "2111-2025, Melissa Green, Affirmative. Recorded vote.",
    "period": "July 28, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 2111-2025 by a vote of 9–0.",
    "eventDay": "2025-07-28"
  },
  {
    "id": "roll-2111-2025-emmanuel-remy",
    "source": "emmanuel-remy",
    "target": "columbus-2111-2025",
    "type": "control",
    "label": "Voted yes on 2111-2025",
    "evidence": "Emmanuel Remy voted yes on Campus owner representation.",
    "sourceIds": [
      "inv-vote-626892",
      "inv-history-2111-2025",
      "inv-ord-2111-2025"
    ],
    "locator": "2111-2025, Emmanuel V. Remy, Affirmative. Recorded vote.",
    "period": "July 28, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 2111-2025 by a vote of 9–0.",
    "eventDay": "2025-07-28"
  },
  {
    "id": "roll-2111-2025-christopher-wyche",
    "source": "christopher-wyche",
    "target": "columbus-2111-2025",
    "type": "control",
    "label": "Voted yes on 2111-2025",
    "evidence": "Christopher Wyche voted yes on Campus owner representation.",
    "sourceIds": [
      "inv-vote-626892",
      "inv-history-2111-2025",
      "inv-ord-2111-2025"
    ],
    "locator": "2111-2025, Christopher Wyche, Affirmative. Recorded vote.",
    "period": "July 28, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 2111-2025 by a vote of 9–0.",
    "eventDay": "2025-07-28"
  },
  {
    "id": "roll-2111-2025-hardin",
    "source": "hardin",
    "target": "columbus-2111-2025",
    "type": "control",
    "label": "Voted yes on 2111-2025",
    "evidence": "Shannon Hardin voted yes on Campus owner representation.",
    "sourceIds": [
      "inv-vote-626892",
      "inv-history-2111-2025",
      "inv-ord-2111-2025"
    ],
    "locator": "2111-2025, Shannon G. Hardin, Affirmative. Recorded vote.",
    "period": "July 28, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 2111-2025 by a vote of 9–0.",
    "eventDay": "2025-07-28"
  },
  {
    "id": "award-2111-2025",
    "source": "columbus-2111-2025",
    "target": "pizzuti-solutions",
    "type": "contract",
    "label": "$1,838,701 authorized",
    "evidence": "Council authorized up to $1,838,701 for campus owner representation under 2111-2025. The ordinance gives spending authority. The ledger documents payments separately.",
    "sourceIds": [
      "inv-ord-2111-2025",
      "inv-history-2111-2025"
    ],
    "locator": "2111-2025, title, fiscal statement and authorizing sections",
    "period": "July 28, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "amount": 1838701,
    "amountLabel": "$1,838,701",
    "unit": "USD authorization ceiling",
    "amountIsUpperBound": true,
    "eventDay": "2025-07-28"
  },
  {
    "id": "purpose-2111-2025",
    "source": "columbus-2111-2025",
    "target": "public-safety-campus",
    "type": "control",
    "label": "Approved campus owner representation",
    "evidence": "The 2111-2025 authorization covers campus owner representation.",
    "sourceIds": [
      "inv-ord-2111-2025"
    ],
    "locator": "2111-2025, project description",
    "period": "July 28, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-07-28"
  },
  {
    "id": "adopt-2455-2025",
    "source": "council",
    "target": "columbus-2455-2025",
    "type": "control",
    "label": "Consent agenda passed 8–0",
    "evidence": "Council included 2455-2025 in a consent package that passed 8–0.",
    "sourceIds": [
      "inv-ord-2455-2025",
      "inv-vote-628880",
      "inv-history-2455-2025"
    ],
    "locator": "2455-2025, action history and recorded vote",
    "period": "September 29, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2025-09-29"
  },
  {
    "id": "roll-2455-2025-bankston",
    "source": "bankston",
    "target": "columbus-2455-2025",
    "type": "control",
    "label": "Consent vote including 2455-2025",
    "evidence": "Nicholas Bankston voted yes on the consent agenda that included Joseph garage reimbursement.",
    "sourceIds": [
      "inv-vote-628880",
      "inv-history-2455-2025",
      "inv-ord-2455-2025"
    ],
    "locator": "2455-2025, Nicholas Bankston, Affirmative. Consent agenda.",
    "period": "September 29, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2025-09-29"
  },
  {
    "id": "roll-2455-2025-otto-beatty-iii",
    "source": "otto-beatty-iii",
    "target": "columbus-2455-2025",
    "type": "control",
    "label": "Consent vote including 2455-2025",
    "evidence": "Otto Beatty III voted yes on the consent agenda that included Joseph garage reimbursement.",
    "sourceIds": [
      "inv-vote-628880",
      "inv-history-2455-2025",
      "inv-ord-2455-2025"
    ],
    "locator": "2455-2025, Otto Beatty III, Affirmative. Consent agenda.",
    "period": "September 29, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2025-09-29"
  },
  {
    "id": "roll-2455-2025-nancy-day-achauer",
    "source": "nancy-day-achauer",
    "target": "columbus-2455-2025",
    "type": "control",
    "label": "Consent vote including 2455-2025",
    "evidence": "Nancy Day-Achauer voted yes on the consent agenda that included Joseph garage reimbursement.",
    "sourceIds": [
      "inv-vote-628880",
      "inv-history-2455-2025",
      "inv-ord-2455-2025"
    ],
    "locator": "2455-2025, Nancy Day-Achauer, Affirmative. Consent agenda.",
    "period": "September 29, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2025-09-29"
  },
  {
    "id": "roll-2455-2025-dorans",
    "source": "dorans",
    "target": "columbus-2455-2025",
    "type": "control",
    "label": "Consent vote including 2455-2025",
    "evidence": "Rob Dorans voted yes on the consent agenda that included Joseph garage reimbursement.",
    "sourceIds": [
      "inv-vote-628880",
      "inv-history-2455-2025",
      "inv-ord-2455-2025"
    ],
    "locator": "2455-2025, Rob Dorans, Affirmative. Consent agenda.",
    "period": "September 29, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2025-09-29"
  },
  {
    "id": "roll-2455-2025-melissa-green",
    "source": "melissa-green",
    "target": "columbus-2455-2025",
    "type": "control",
    "label": "Consent vote including 2455-2025",
    "evidence": "Melissa Green voted yes on the consent agenda that included Joseph garage reimbursement.",
    "sourceIds": [
      "inv-vote-628880",
      "inv-history-2455-2025",
      "inv-ord-2455-2025"
    ],
    "locator": "2455-2025, Melissa Green, Affirmative. Consent agenda.",
    "period": "September 29, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2025-09-29"
  },
  {
    "id": "roll-2455-2025-emmanuel-remy",
    "source": "emmanuel-remy",
    "target": "columbus-2455-2025",
    "type": "control",
    "label": "Consent vote including 2455-2025",
    "evidence": "Emmanuel Remy voted yes on the consent agenda that included Joseph garage reimbursement.",
    "sourceIds": [
      "inv-vote-628880",
      "inv-history-2455-2025",
      "inv-ord-2455-2025"
    ],
    "locator": "2455-2025, Emmanuel V. Remy, Affirmative. Consent agenda.",
    "period": "September 29, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2025-09-29"
  },
  {
    "id": "roll-2455-2025-christopher-wyche",
    "source": "christopher-wyche",
    "target": "columbus-2455-2025",
    "type": "control",
    "label": "Consent vote including 2455-2025",
    "evidence": "Christopher Wyche voted yes on the consent agenda that included Joseph garage reimbursement.",
    "sourceIds": [
      "inv-vote-628880",
      "inv-history-2455-2025",
      "inv-ord-2455-2025"
    ],
    "locator": "2455-2025, Christopher Wyche, Affirmative. Consent agenda.",
    "period": "September 29, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2025-09-29"
  },
  {
    "id": "roll-2455-2025-hardin",
    "source": "hardin",
    "target": "columbus-2455-2025",
    "type": "control",
    "label": "Consent vote including 2455-2025",
    "evidence": "Shannon Hardin voted yes on the consent agenda that included Joseph garage reimbursement.",
    "sourceIds": [
      "inv-vote-628880",
      "inv-history-2455-2025",
      "inv-ord-2455-2025"
    ],
    "locator": "2455-2025, Shannon G. Hardin, Affirmative. Consent agenda.",
    "period": "September 29, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2025-09-29"
  },
  {
    "id": "garage-payoff-authority",
    "source": "columbus-2455-2025",
    "target": "joseph-garage",
    "type": "control",
    "label": "Authorized the TIF payoff",
    "evidence": "The ordinance lists $0 in the title. Section 2 authorizes payment to the developer or a designee from two tax increment financing funds.",
    "sourceIds": [
      "inv-ord-2455-2025"
    ],
    "locator": "2455-2025, title and § 2",
    "period": "September 29, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-09-29"
  },
  {
    "id": "adopt-1669-2026",
    "source": "council",
    "target": "columbus-1669-2026",
    "type": "control",
    "label": "Consent agenda passed 9–0",
    "evidence": "Council included 1669-2026 in a consent package that passed 9–0.",
    "sourceIds": [
      "inv-ord-1669-2026",
      "inv-vote-643065",
      "inv-history-1669-2026"
    ],
    "locator": "1669-2026, action history and recorded vote",
    "period": "June 29, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2026-06-29"
  },
  {
    "id": "roll-1669-2026-bankston",
    "source": "bankston",
    "target": "columbus-1669-2026",
    "type": "control",
    "label": "Consent vote including 1669-2026",
    "evidence": "Nicholas Bankston voted yes on the consent agenda that included Water distribution SCADA modification.",
    "sourceIds": [
      "inv-vote-643065",
      "inv-history-1669-2026",
      "inv-ord-1669-2026"
    ],
    "locator": "1669-2026, Nicholas Bankston, Affirmative. Consent agenda.",
    "period": "June 29, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2026-06-29"
  },
  {
    "id": "roll-1669-2026-lourdes-barroso-de-padilla",
    "source": "lourdes-barroso-de-padilla",
    "target": "columbus-1669-2026",
    "type": "control",
    "label": "Consent vote including 1669-2026",
    "evidence": "Lourdes Barroso de Padilla voted yes on the consent agenda that included Water distribution SCADA modification.",
    "sourceIds": [
      "inv-vote-643065",
      "inv-history-1669-2026",
      "inv-ord-1669-2026"
    ],
    "locator": "1669-2026, Lourdes Barroso De Padilla, Affirmative. Consent agenda.",
    "period": "June 29, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2026-06-29"
  },
  {
    "id": "roll-1669-2026-nancy-day-achauer",
    "source": "nancy-day-achauer",
    "target": "columbus-1669-2026",
    "type": "control",
    "label": "Consent vote including 1669-2026",
    "evidence": "Nancy Day-Achauer voted yes on the consent agenda that included Water distribution SCADA modification.",
    "sourceIds": [
      "inv-vote-643065",
      "inv-history-1669-2026",
      "inv-ord-1669-2026"
    ],
    "locator": "1669-2026, Nancy Day-Achauer, Affirmative. Consent agenda.",
    "period": "June 29, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2026-06-29"
  },
  {
    "id": "roll-1669-2026-dorans",
    "source": "dorans",
    "target": "columbus-1669-2026",
    "type": "control",
    "label": "Consent vote including 1669-2026",
    "evidence": "Rob Dorans voted yes on the consent agenda that included Water distribution SCADA modification.",
    "sourceIds": [
      "inv-vote-643065",
      "inv-history-1669-2026",
      "inv-ord-1669-2026"
    ],
    "locator": "1669-2026, Rob Dorans, Affirmative. Consent agenda.",
    "period": "June 29, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2026-06-29"
  },
  {
    "id": "roll-1669-2026-melissa-green",
    "source": "melissa-green",
    "target": "columbus-1669-2026",
    "type": "control",
    "label": "Consent vote including 1669-2026",
    "evidence": "Melissa Green voted yes on the consent agenda that included Water distribution SCADA modification.",
    "sourceIds": [
      "inv-vote-643065",
      "inv-history-1669-2026",
      "inv-ord-1669-2026"
    ],
    "locator": "1669-2026, Melissa Green, Affirmative. Consent agenda.",
    "period": "June 29, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2026-06-29"
  },
  {
    "id": "roll-1669-2026-emmanuel-remy",
    "source": "emmanuel-remy",
    "target": "columbus-1669-2026",
    "type": "control",
    "label": "Consent vote including 1669-2026",
    "evidence": "Emmanuel Remy voted yes on the consent agenda that included Water distribution SCADA modification.",
    "sourceIds": [
      "inv-vote-643065",
      "inv-history-1669-2026",
      "inv-ord-1669-2026"
    ],
    "locator": "1669-2026, Emmanuel V. Remy, Affirmative. Consent agenda.",
    "period": "June 29, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2026-06-29"
  },
  {
    "id": "roll-1669-2026-tiara-ross",
    "source": "tiara-ross",
    "target": "columbus-1669-2026",
    "type": "control",
    "label": "Consent vote including 1669-2026",
    "evidence": "Tiara Ross voted yes on the consent agenda that included Water distribution SCADA modification.",
    "sourceIds": [
      "inv-vote-643065",
      "inv-history-1669-2026",
      "inv-ord-1669-2026"
    ],
    "locator": "1669-2026, Tiara Ross, Affirmative. Consent agenda.",
    "period": "June 29, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2026-06-29"
  },
  {
    "id": "roll-1669-2026-christopher-wyche",
    "source": "christopher-wyche",
    "target": "columbus-1669-2026",
    "type": "control",
    "label": "Consent vote including 1669-2026",
    "evidence": "Christopher Wyche voted yes on the consent agenda that included Water distribution SCADA modification.",
    "sourceIds": [
      "inv-vote-643065",
      "inv-history-1669-2026",
      "inv-ord-1669-2026"
    ],
    "locator": "1669-2026, Christopher Wyche, Affirmative. Consent agenda.",
    "period": "June 29, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2026-06-29"
  },
  {
    "id": "roll-1669-2026-hardin",
    "source": "hardin",
    "target": "columbus-1669-2026",
    "type": "control",
    "label": "Consent vote including 1669-2026",
    "evidence": "Shannon Hardin voted yes on the consent agenda that included Water distribution SCADA modification.",
    "sourceIds": [
      "inv-vote-643065",
      "inv-history-1669-2026",
      "inv-ord-1669-2026"
    ],
    "locator": "1669-2026, Shannon G. Hardin, Affirmative. Consent agenda.",
    "period": "June 29, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council took one vote on the full consent agenda.",
    "eventDay": "2026-06-29"
  },
  {
    "id": "award-1669-2026",
    "source": "columbus-1669-2026",
    "target": "aecom-technical",
    "type": "contract",
    "label": "$772,868.22 authorized",
    "evidence": "Council authorized up to $772,868.22 for water distribution scada modification under 1669-2026. The ordinance gives spending authority. The ledger documents payments separately.",
    "sourceIds": [
      "inv-ord-1669-2026",
      "inv-history-1669-2026"
    ],
    "locator": "1669-2026, title, fiscal statement and authorizing sections",
    "period": "June 29, 2026",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "amount": 772868.22,
    "amountLabel": "$772,868.22",
    "unit": "USD authorization ceiling",
    "amountIsUpperBound": true,
    "eventDay": "2026-06-29"
  },
  {
    "id": "purpose-1669-2026",
    "source": "columbus-1669-2026",
    "target": "city-water-power",
    "type": "control",
    "label": "Approved water distribution scada modification",
    "evidence": "The 1669-2026 authorization covers water distribution scada modification.",
    "sourceIds": [
      "inv-ord-1669-2026"
    ],
    "locator": "1669-2026, project description",
    "period": "June 29, 2026",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2026-06-29"
  },
  {
    "id": "adopt-2586-2026",
    "source": "council",
    "target": "columbus-2586-2026",
    "type": "control",
    "label": "Council approval · 8–0",
    "evidence": "Council approved 2586-2026 by a vote of 8–0. Christopher Wyche made the motion and Nancy Day-Achauer seconded it.",
    "sourceIds": [
      "inv-ord-2586-2026",
      "inv-vote-647097",
      "inv-history-2586-2026"
    ],
    "locator": "2586-2026, action history and recorded vote",
    "period": "October 26, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2026-10-26"
  },
  {
    "id": "roll-2586-2026-bankston",
    "source": "bankston",
    "target": "columbus-2586-2026",
    "type": "control",
    "label": "Voted yes on 2586-2026",
    "evidence": "Nicholas Bankston voted yes on Lead service line management.",
    "sourceIds": [
      "inv-vote-647097",
      "inv-history-2586-2026",
      "inv-ord-2586-2026"
    ],
    "locator": "2586-2026, Nicholas Bankston, Affirmative. Recorded vote.",
    "period": "October 26, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 2586-2026 by a vote of 8–0.",
    "eventDay": "2026-10-26"
  },
  {
    "id": "roll-2586-2026-lourdes-barroso-de-padilla",
    "source": "lourdes-barroso-de-padilla",
    "target": "columbus-2586-2026",
    "type": "control",
    "label": "Voted yes on 2586-2026",
    "evidence": "Lourdes Barroso de Padilla voted yes on Lead service line management.",
    "sourceIds": [
      "inv-vote-647097",
      "inv-history-2586-2026",
      "inv-ord-2586-2026"
    ],
    "locator": "2586-2026, Lourdes Barroso De Padilla, Affirmative. Recorded vote.",
    "period": "October 26, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 2586-2026 by a vote of 8–0.",
    "eventDay": "2026-10-26"
  },
  {
    "id": "roll-2586-2026-nancy-day-achauer",
    "source": "nancy-day-achauer",
    "target": "columbus-2586-2026",
    "type": "control",
    "label": "Seconded 2586-2026",
    "evidence": "Nancy Day-Achauer seconded the motion and voted yes on Lead service line management.",
    "sourceIds": [
      "inv-vote-647097",
      "inv-history-2586-2026",
      "inv-ord-2586-2026"
    ],
    "locator": "2586-2026, Nancy Day-Achauer, Affirmative. Recorded vote.",
    "period": "October 26, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 2586-2026 by a vote of 8–0.",
    "eventDay": "2026-10-26"
  },
  {
    "id": "roll-2586-2026-melissa-green",
    "source": "melissa-green",
    "target": "columbus-2586-2026",
    "type": "control",
    "label": "Voted yes on 2586-2026",
    "evidence": "Melissa Green voted yes on Lead service line management.",
    "sourceIds": [
      "inv-vote-647097",
      "inv-history-2586-2026",
      "inv-ord-2586-2026"
    ],
    "locator": "2586-2026, Melissa Green, Affirmative. Recorded vote.",
    "period": "October 26, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 2586-2026 by a vote of 8–0.",
    "eventDay": "2026-10-26"
  },
  {
    "id": "roll-2586-2026-emmanuel-remy",
    "source": "emmanuel-remy",
    "target": "columbus-2586-2026",
    "type": "control",
    "label": "Voted yes on 2586-2026",
    "evidence": "Emmanuel Remy voted yes on Lead service line management.",
    "sourceIds": [
      "inv-vote-647097",
      "inv-history-2586-2026",
      "inv-ord-2586-2026"
    ],
    "locator": "2586-2026, Emmanuel V. Remy, Affirmative. Recorded vote.",
    "period": "October 26, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 2586-2026 by a vote of 8–0.",
    "eventDay": "2026-10-26"
  },
  {
    "id": "roll-2586-2026-tiara-ross",
    "source": "tiara-ross",
    "target": "columbus-2586-2026",
    "type": "control",
    "label": "Voted yes on 2586-2026",
    "evidence": "Tiara Ross voted yes on Lead service line management.",
    "sourceIds": [
      "inv-vote-647097",
      "inv-history-2586-2026",
      "inv-ord-2586-2026"
    ],
    "locator": "2586-2026, Tiara Ross, Affirmative. Recorded vote.",
    "period": "October 26, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 2586-2026 by a vote of 8–0.",
    "eventDay": "2026-10-26"
  },
  {
    "id": "roll-2586-2026-christopher-wyche",
    "source": "christopher-wyche",
    "target": "columbus-2586-2026",
    "type": "control",
    "label": "Moved approval of 2586-2026",
    "evidence": "Christopher Wyche moved to approve 2586-2026 and voted yes. Lead service line management.",
    "sourceIds": [
      "inv-vote-647097",
      "inv-history-2586-2026",
      "inv-ord-2586-2026"
    ],
    "locator": "2586-2026, Christopher Wyche, Affirmative. Recorded vote.",
    "period": "October 26, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 2586-2026 by a vote of 8–0.",
    "eventDay": "2026-10-26"
  },
  {
    "id": "roll-2586-2026-hardin",
    "source": "hardin",
    "target": "columbus-2586-2026",
    "type": "control",
    "label": "Voted yes on 2586-2026",
    "evidence": "Shannon Hardin voted yes on Lead service line management.",
    "sourceIds": [
      "inv-vote-647097",
      "inv-history-2586-2026",
      "inv-ord-2586-2026"
    ],
    "locator": "2586-2026, Shannon G. Hardin, Affirmative. Recorded vote.",
    "period": "October 26, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 2586-2026 by a vote of 8–0.",
    "eventDay": "2026-10-26"
  },
  {
    "id": "award-2586-2026",
    "source": "columbus-2586-2026",
    "target": "aecom-technical",
    "type": "contract",
    "label": "$10,000,000 authorized",
    "evidence": "Council authorized up to $10,000,000 for lead service line management under 2586-2026. The initial contract depends on financing. The $50 million estimate also assumes four future $10 million increases.",
    "sourceIds": [
      "inv-ord-2586-2026",
      "inv-history-2586-2026"
    ],
    "locator": "2586-2026, title, fiscal statement and authorizing sections",
    "period": "October 26, 2026",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "amount": 10000000,
    "amountLabel": "$10,000,000",
    "unit": "USD authorization ceiling",
    "amountIsUpperBound": true,
    "eventDay": "2026-10-26"
  },
  {
    "id": "purpose-2586-2026",
    "source": "columbus-2586-2026",
    "target": "lead-lines",
    "type": "control",
    "label": "Approved lead service line management",
    "evidence": "The 2586-2026 authorization covers lead service line management.",
    "sourceIds": [
      "inv-ord-2586-2026"
    ],
    "locator": "2586-2026, project description",
    "period": "October 26, 2026",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2026-10-26"
  },
  {
    "id": "adopt-3071-2026",
    "source": "council",
    "target": "columbus-3071-2026",
    "type": "control",
    "label": "Council approval · 8–0",
    "evidence": "Council approved 3071-2026 by a vote of 8–0. Christopher Wyche made the motion and Nancy Day-Achauer seconded it.",
    "sourceIds": [
      "inv-ord-3071-2026",
      "inv-vote-648413",
      "inv-history-3071-2026"
    ],
    "locator": "3071-2026, action history and recorded vote",
    "period": "November 23, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2026-11-23"
  },
  {
    "id": "roll-3071-2026-bankston",
    "source": "bankston",
    "target": "columbus-3071-2026",
    "type": "control",
    "label": "Voted yes on 3071-2026",
    "evidence": "Nicholas Bankston voted yes on Remote terminal unit replacement.",
    "sourceIds": [
      "inv-vote-648413",
      "inv-history-3071-2026",
      "inv-ord-3071-2026"
    ],
    "locator": "3071-2026, Nicholas Bankston, Affirmative. Recorded vote.",
    "period": "November 23, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 3071-2026 by a vote of 8–0.",
    "eventDay": "2026-11-23"
  },
  {
    "id": "roll-3071-2026-lourdes-barroso-de-padilla",
    "source": "lourdes-barroso-de-padilla",
    "target": "columbus-3071-2026",
    "type": "control",
    "label": "Voted yes on 3071-2026",
    "evidence": "Lourdes Barroso de Padilla voted yes on Remote terminal unit replacement.",
    "sourceIds": [
      "inv-vote-648413",
      "inv-history-3071-2026",
      "inv-ord-3071-2026"
    ],
    "locator": "3071-2026, Lourdes Barroso De Padilla, Affirmative. Recorded vote.",
    "period": "November 23, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 3071-2026 by a vote of 8–0.",
    "eventDay": "2026-11-23"
  },
  {
    "id": "roll-3071-2026-nancy-day-achauer",
    "source": "nancy-day-achauer",
    "target": "columbus-3071-2026",
    "type": "control",
    "label": "Seconded 3071-2026",
    "evidence": "Nancy Day-Achauer seconded the motion and voted yes on Remote terminal unit replacement.",
    "sourceIds": [
      "inv-vote-648413",
      "inv-history-3071-2026",
      "inv-ord-3071-2026"
    ],
    "locator": "3071-2026, Nancy Day-Achauer, Affirmative. Recorded vote.",
    "period": "November 23, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 3071-2026 by a vote of 8–0.",
    "eventDay": "2026-11-23"
  },
  {
    "id": "roll-3071-2026-dorans",
    "source": "dorans",
    "target": "columbus-3071-2026",
    "type": "control",
    "label": "Voted yes on 3071-2026",
    "evidence": "Rob Dorans voted yes on Remote terminal unit replacement.",
    "sourceIds": [
      "inv-vote-648413",
      "inv-history-3071-2026",
      "inv-ord-3071-2026"
    ],
    "locator": "3071-2026, Rob Dorans, Affirmative. Recorded vote.",
    "period": "November 23, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 3071-2026 by a vote of 8–0.",
    "eventDay": "2026-11-23"
  },
  {
    "id": "roll-3071-2026-melissa-green",
    "source": "melissa-green",
    "target": "columbus-3071-2026",
    "type": "control",
    "label": "Voted yes on 3071-2026",
    "evidence": "Melissa Green voted yes on Remote terminal unit replacement.",
    "sourceIds": [
      "inv-vote-648413",
      "inv-history-3071-2026",
      "inv-ord-3071-2026"
    ],
    "locator": "3071-2026, Melissa Green, Affirmative. Recorded vote.",
    "period": "November 23, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 3071-2026 by a vote of 8–0.",
    "eventDay": "2026-11-23"
  },
  {
    "id": "roll-3071-2026-emmanuel-remy",
    "source": "emmanuel-remy",
    "target": "columbus-3071-2026",
    "type": "control",
    "label": "Voted yes on 3071-2026",
    "evidence": "Emmanuel Remy voted yes on Remote terminal unit replacement.",
    "sourceIds": [
      "inv-vote-648413",
      "inv-history-3071-2026",
      "inv-ord-3071-2026"
    ],
    "locator": "3071-2026, Emmanuel V. Remy, Affirmative. Recorded vote.",
    "period": "November 23, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 3071-2026 by a vote of 8–0.",
    "eventDay": "2026-11-23"
  },
  {
    "id": "roll-3071-2026-tiara-ross",
    "source": "tiara-ross",
    "target": "columbus-3071-2026",
    "type": "control",
    "label": "Voted yes on 3071-2026",
    "evidence": "Tiara Ross voted yes on Remote terminal unit replacement.",
    "sourceIds": [
      "inv-vote-648413",
      "inv-history-3071-2026",
      "inv-ord-3071-2026"
    ],
    "locator": "3071-2026, Tiara Ross, Affirmative. Recorded vote.",
    "period": "November 23, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 3071-2026 by a vote of 8–0.",
    "eventDay": "2026-11-23"
  },
  {
    "id": "roll-3071-2026-christopher-wyche",
    "source": "christopher-wyche",
    "target": "columbus-3071-2026",
    "type": "control",
    "label": "Moved approval of 3071-2026",
    "evidence": "Christopher Wyche moved to approve 3071-2026 and voted yes. Remote terminal unit replacement.",
    "sourceIds": [
      "inv-vote-648413",
      "inv-history-3071-2026",
      "inv-ord-3071-2026"
    ],
    "locator": "3071-2026, Christopher Wyche, Affirmative. Recorded vote.",
    "period": "November 23, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 3071-2026 by a vote of 8–0.",
    "eventDay": "2026-11-23"
  },
  {
    "id": "award-3071-2026",
    "source": "columbus-3071-2026",
    "target": "aecom-technical",
    "type": "contract",
    "label": "$2,204,118.93 authorized",
    "evidence": "Council authorized up to $2,204,118.93 for remote terminal unit replacement under 3071-2026. The ordinance gives spending authority. The ledger documents payments separately.",
    "sourceIds": [
      "inv-ord-3071-2026",
      "inv-history-3071-2026"
    ],
    "locator": "3071-2026, title, fiscal statement and authorizing sections",
    "period": "November 23, 2026",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "amount": 2204118.93,
    "amountLabel": "$2,204,118.93",
    "unit": "USD authorization ceiling",
    "amountIsUpperBound": true,
    "eventDay": "2026-11-23"
  },
  {
    "id": "purpose-3071-2026",
    "source": "columbus-3071-2026",
    "target": "city-water-power",
    "type": "control",
    "label": "Approved remote terminal unit replacement",
    "evidence": "The 3071-2026 authorization covers remote terminal unit replacement.",
    "sourceIds": [
      "inv-ord-3071-2026"
    ],
    "locator": "3071-2026, project description",
    "period": "November 23, 2026",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2026-11-23"
  },
  {
    "id": "adopt-3431-2026",
    "source": "council",
    "target": "columbus-3431-2026",
    "type": "control",
    "label": "Council approval · 9–0",
    "evidence": "Council approved 3431-2026 by a vote of 9–0. Nicholas Bankston made the motion and Tiara Ross seconded it.",
    "sourceIds": [
      "inv-ord-3431-2026",
      "inv-vote-649390",
      "inv-history-3431-2026"
    ],
    "locator": "3431-2026, action history and recorded vote",
    "period": "December 14, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2026-12-14"
  },
  {
    "id": "roll-3431-2026-bankston",
    "source": "bankston",
    "target": "columbus-3431-2026",
    "type": "control",
    "label": "Moved approval of 3431-2026",
    "evidence": "Nicholas Bankston moved to approve 3431-2026 and voted yes. State Auto campus acquisition.",
    "sourceIds": [
      "inv-vote-649390",
      "inv-history-3431-2026",
      "inv-ord-3431-2026"
    ],
    "locator": "3431-2026, Nicholas Bankston, Affirmative. Recorded vote.",
    "period": "December 14, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 3431-2026 by a vote of 9–0.",
    "eventDay": "2026-12-14"
  },
  {
    "id": "roll-3431-2026-lourdes-barroso-de-padilla",
    "source": "lourdes-barroso-de-padilla",
    "target": "columbus-3431-2026",
    "type": "control",
    "label": "Voted yes on 3431-2026",
    "evidence": "Lourdes Barroso de Padilla voted yes on State Auto campus acquisition.",
    "sourceIds": [
      "inv-vote-649390",
      "inv-history-3431-2026",
      "inv-ord-3431-2026"
    ],
    "locator": "3431-2026, Lourdes Barroso De Padilla, Affirmative. Recorded vote.",
    "period": "December 14, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 3431-2026 by a vote of 9–0.",
    "eventDay": "2026-12-14"
  },
  {
    "id": "roll-3431-2026-nancy-day-achauer",
    "source": "nancy-day-achauer",
    "target": "columbus-3431-2026",
    "type": "control",
    "label": "Voted yes on 3431-2026",
    "evidence": "Nancy Day-Achauer voted yes on State Auto campus acquisition.",
    "sourceIds": [
      "inv-vote-649390",
      "inv-history-3431-2026",
      "inv-ord-3431-2026"
    ],
    "locator": "3431-2026, Nancy Day-Achauer, Affirmative. Recorded vote.",
    "period": "December 14, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 3431-2026 by a vote of 9–0.",
    "eventDay": "2026-12-14"
  },
  {
    "id": "roll-3431-2026-dorans",
    "source": "dorans",
    "target": "columbus-3431-2026",
    "type": "control",
    "label": "Voted yes on 3431-2026",
    "evidence": "Rob Dorans voted yes on State Auto campus acquisition.",
    "sourceIds": [
      "inv-vote-649390",
      "inv-history-3431-2026",
      "inv-ord-3431-2026"
    ],
    "locator": "3431-2026, Rob Dorans, Affirmative. Recorded vote.",
    "period": "December 14, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 3431-2026 by a vote of 9–0.",
    "eventDay": "2026-12-14"
  },
  {
    "id": "roll-3431-2026-melissa-green",
    "source": "melissa-green",
    "target": "columbus-3431-2026",
    "type": "control",
    "label": "Voted yes on 3431-2026",
    "evidence": "Melissa Green voted yes on State Auto campus acquisition.",
    "sourceIds": [
      "inv-vote-649390",
      "inv-history-3431-2026",
      "inv-ord-3431-2026"
    ],
    "locator": "3431-2026, Melissa Green, Affirmative. Recorded vote.",
    "period": "December 14, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 3431-2026 by a vote of 9–0.",
    "eventDay": "2026-12-14"
  },
  {
    "id": "roll-3431-2026-emmanuel-remy",
    "source": "emmanuel-remy",
    "target": "columbus-3431-2026",
    "type": "control",
    "label": "Voted yes on 3431-2026",
    "evidence": "Emmanuel Remy voted yes on State Auto campus acquisition.",
    "sourceIds": [
      "inv-vote-649390",
      "inv-history-3431-2026",
      "inv-ord-3431-2026"
    ],
    "locator": "3431-2026, Emmanuel V. Remy, Affirmative. Recorded vote.",
    "period": "December 14, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 3431-2026 by a vote of 9–0.",
    "eventDay": "2026-12-14"
  },
  {
    "id": "roll-3431-2026-tiara-ross",
    "source": "tiara-ross",
    "target": "columbus-3431-2026",
    "type": "control",
    "label": "Seconded 3431-2026",
    "evidence": "Tiara Ross seconded the motion and voted yes on State Auto campus acquisition.",
    "sourceIds": [
      "inv-vote-649390",
      "inv-history-3431-2026",
      "inv-ord-3431-2026"
    ],
    "locator": "3431-2026, Tiara Ross, Affirmative. Recorded vote.",
    "period": "December 14, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 3431-2026 by a vote of 9–0.",
    "eventDay": "2026-12-14"
  },
  {
    "id": "roll-3431-2026-christopher-wyche",
    "source": "christopher-wyche",
    "target": "columbus-3431-2026",
    "type": "control",
    "label": "Voted yes on 3431-2026",
    "evidence": "Christopher Wyche voted yes on State Auto campus acquisition.",
    "sourceIds": [
      "inv-vote-649390",
      "inv-history-3431-2026",
      "inv-ord-3431-2026"
    ],
    "locator": "3431-2026, Christopher Wyche, Affirmative. Recorded vote.",
    "period": "December 14, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 3431-2026 by a vote of 9–0.",
    "eventDay": "2026-12-14"
  },
  {
    "id": "roll-3431-2026-hardin",
    "source": "hardin",
    "target": "columbus-3431-2026",
    "type": "control",
    "label": "Voted yes on 3431-2026",
    "evidence": "Shannon Hardin voted yes on State Auto campus acquisition.",
    "sourceIds": [
      "inv-vote-649390",
      "inv-history-3431-2026",
      "inv-ord-3431-2026"
    ],
    "locator": "3431-2026, Shannon G. Hardin, Affirmative. Recorded vote.",
    "period": "December 14, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Council approved 3431-2026 by a vote of 9–0.",
    "eventDay": "2026-12-14"
  },
  {
    "id": "award-3431-2026",
    "source": "columbus-3431-2026",
    "target": "state-auto-mutual",
    "type": "contract",
    "label": "$20,000,000 authorized",
    "evidence": "Council authorized up to $20,000,000 for state auto campus acquisition under 3431-2026. The ceiling covers the property and acquisition costs and depends on bond proceeds.",
    "sourceIds": [
      "inv-ord-3431-2026",
      "inv-history-3431-2026"
    ],
    "locator": "3431-2026, title, fiscal statement and authorizing sections",
    "period": "December 14, 2026",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "amount": 20000000,
    "amountLabel": "$20,000,000",
    "unit": "USD authorization ceiling",
    "amountIsUpperBound": true,
    "eventDay": "2026-12-14"
  },
  {
    "id": "purpose-3431-2026",
    "source": "columbus-3431-2026",
    "target": "state-auto-campus",
    "type": "control",
    "label": "Approved state auto campus acquisition",
    "evidence": "The 3431-2026 authorization covers state auto campus acquisition.",
    "sourceIds": [
      "inv-ord-3431-2026"
    ],
    "locator": "3431-2026, project description",
    "period": "December 14, 2026",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2026-12-14"
  },
  {
    "id": "campus-architect",
    "source": "public-safety-campus",
    "target": "aecom",
    "type": "contract",
    "label": "Architect of record",
    "evidence": "AECOM was the firm the city selected for the architect of record role.",
    "sourceIds": [
      "inv-campus-design"
    ],
    "locator": "2669-2023, selection and award provisions",
    "period": "October 16, 2023",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2023-10-16"
  },
  {
    "id": "campus-builder",
    "source": "public-safety-campus",
    "target": "ck-construction",
    "type": "contract",
    "label": "Construction manager at risk",
    "evidence": "CK Construction was the firm the city selected for the construction manager at risk role.",
    "sourceIds": [
      "inv-ord-1550-2024"
    ],
    "locator": "1550-2024, selection and award provisions",
    "period": "June 24, 2024",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2024-06-24"
  },
  {
    "id": "campus-owner",
    "source": "public-safety-campus",
    "target": "pizzuti-solutions",
    "type": "contract",
    "label": "Owner’s representative",
    "evidence": "Pizzuti Solutions LLC was the firm the city selected for the owner’s representative role.",
    "sourceIds": [
      "inv-ord-2111-2025"
    ],
    "locator": "2111-2025, selection and award provisions",
    "period": "July 28, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-07-28"
  },
  {
    "id": "lead-plan-aecom-technical",
    "source": "lead-lines",
    "target": "aecom-technical",
    "type": "contract",
    "label": "Prime contractor and program manager",
    "evidence": "The city’s utilization schedule assigns $5,510,853.13 to AECOM Technical Services for prime contractor and program manager. The schedule identifies planned work and budget shares.",
    "sourceIds": [
      "inv-aecom-utilization",
      "inv-ord-2586-2026"
    ],
    "locator": "Prime and subcontractor utilization form, p. 1, AECOM Technical Services",
    "period": "October 26, 2026",
    "caseId": "cityhall",
    "status": "commitment",
    "historical": true,
    "amount": 5510853.13,
    "amountLabel": "$5,510,853.13",
    "unit": "USD planned share of the initial lead line contract",
    "amountIncludedIn": "award-2586-2026",
    "moneyKind": "allocation",
    "eventDay": "2026-10-26"
  },
  {
    "id": "lead-plan-hazen-sawyer",
    "source": "lead-lines",
    "target": "hazen-sawyer",
    "type": "contract",
    "label": "Data integration and permitting",
    "evidence": "The city’s utilization schedule assigns $1,390,308.26 to Hazen and Sawyer for data integration and permitting. The schedule identifies planned work and budget shares.",
    "sourceIds": [
      "inv-aecom-utilization",
      "inv-ord-2586-2026"
    ],
    "locator": "Prime and subcontractor utilization form, p. 1, Hazen and Sawyer",
    "period": "October 26, 2026",
    "caseId": "cityhall",
    "status": "commitment",
    "historical": true,
    "amount": 1390308.26,
    "amountLabel": "$1,390,308.26",
    "unit": "USD planned share of the initial lead line contract",
    "amountIncludedIn": "award-2586-2026",
    "moneyKind": "allocation",
    "eventDay": "2026-10-26"
  },
  {
    "id": "lead-plan-stantec",
    "source": "lead-lines",
    "target": "stantec",
    "type": "contract",
    "label": "GIS and staffing support",
    "evidence": "The city’s utilization schedule assigns $1,159,016.70 to Stantec for gis and staffing support. The schedule identifies planned work and budget shares.",
    "sourceIds": [
      "inv-aecom-utilization",
      "inv-ord-2586-2026"
    ],
    "locator": "Prime and subcontractor utilization form, p. 1, Stantec",
    "period": "October 26, 2026",
    "caseId": "cityhall",
    "status": "commitment",
    "historical": true,
    "amount": 1159016.7,
    "amountLabel": "$1,159,016.70",
    "unit": "USD planned share of the initial lead line contract",
    "amountIncludedIn": "award-2586-2026",
    "moneyKind": "allocation",
    "eventDay": "2026-10-26"
  },
  {
    "id": "lead-plan-gpd-group",
    "source": "lead-lines",
    "target": "gpd-group",
    "type": "contract",
    "label": "Data and contract documents",
    "evidence": "The city’s utilization schedule assigns $904,765.91 to GPD Group for data and contract documents. The schedule identifies planned work and budget shares.",
    "sourceIds": [
      "inv-aecom-utilization",
      "inv-ord-2586-2026"
    ],
    "locator": "Prime and subcontractor utilization form, p. 1, GPD Group",
    "period": "October 26, 2026",
    "caseId": "cityhall",
    "status": "commitment",
    "historical": true,
    "amount": 904765.91,
    "amountLabel": "$904,765.91",
    "unit": "USD planned share of the initial lead line contract",
    "amountIncludedIn": "award-2586-2026",
    "moneyKind": "allocation",
    "eventDay": "2026-10-26"
  },
  {
    "id": "lead-plan-coldwater-consulting",
    "source": "lead-lines",
    "target": "coldwater-consulting",
    "type": "contract",
    "label": "Environmental support",
    "evidence": "The city’s utilization schedule assigns $763,416 to Coldwater Consulting LLC for environmental support. The schedule identifies planned work and budget shares.",
    "sourceIds": [
      "inv-aecom-utilization",
      "inv-ord-2586-2026"
    ],
    "locator": "Prime and subcontractor utilization form, p. 1, Coldwater Consulting LLC",
    "period": "October 26, 2026",
    "caseId": "cityhall",
    "status": "commitment",
    "historical": true,
    "amount": 763416,
    "amountLabel": "$763,416",
    "unit": "USD planned share of the initial lead line contract",
    "amountIncludedIn": "award-2586-2026",
    "moneyKind": "allocation",
    "eventDay": "2026-10-26"
  },
  {
    "id": "lead-plan-murphyepson",
    "source": "lead-lines",
    "target": "murphyepson",
    "type": "contract",
    "label": "Public outreach",
    "evidence": "The city’s utilization schedule assigns $27,528 to MurphyEpson for public outreach. The schedule identifies planned work and budget shares.",
    "sourceIds": [
      "inv-aecom-utilization",
      "inv-ord-2586-2026"
    ],
    "locator": "Prime and subcontractor utilization form, p. 1, MurphyEpson",
    "period": "October 26, 2026",
    "caseId": "cityhall",
    "status": "commitment",
    "historical": true,
    "amount": 27528,
    "amountLabel": "$27,528",
    "unit": "USD planned share of the initial lead line contract",
    "amountIncludedIn": "award-2586-2026",
    "moneyKind": "allocation",
    "eventDay": "2026-10-26"
  },
  {
    "id": "lead-plan-dhdc-engineering",
    "source": "lead-lines",
    "target": "dhdc-engineering",
    "type": "contract",
    "label": "Subsurface investigation",
    "evidence": "The city’s utilization schedule assigns $244,112 to DHDC Engineering Consulting Services for subsurface investigation. The schedule identifies planned work and budget shares.",
    "sourceIds": [
      "inv-aecom-utilization",
      "inv-ord-2586-2026"
    ],
    "locator": "Prime and subcontractor utilization form, p. 1, DHDC Engineering Consulting Services",
    "period": "October 26, 2026",
    "caseId": "cityhall",
    "status": "commitment",
    "historical": true,
    "amount": 244112,
    "amountLabel": "$244,112",
    "unit": "USD planned share of the initial lead line contract",
    "amountIncludedIn": "award-2586-2026",
    "moneyKind": "allocation",
    "eventDay": "2026-10-26"
  },
  {
    "id": "proposal-2669-2023-architects-design-group",
    "source": "architects-design-group",
    "target": "columbus-2669-2023",
    "type": "affiliation",
    "label": "Submitted a proposal",
    "evidence": "The city listed Architects Design Group as a respondent for public safety campus design. It selected another firm.",
    "sourceIds": [
      "inv-campus-design"
    ],
    "locator": "2669-2023, bid information, respondent list",
    "period": "2023 selection",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true
  },
  {
    "id": "proposal-2669-2023-dlz",
    "source": "dlz",
    "target": "columbus-2669-2023",
    "type": "affiliation",
    "label": "Submitted a proposal",
    "evidence": "The city listed DLZ as a respondent for public safety campus design. It selected another firm.",
    "sourceIds": [
      "inv-campus-design"
    ],
    "locator": "2669-2023, bid information, respondent list",
    "period": "2023 selection",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true
  },
  {
    "id": "proposal-2669-2023-schooley-caldwell",
    "source": "schooley-caldwell",
    "target": "columbus-2669-2023",
    "type": "affiliation",
    "label": "Submitted a proposal",
    "evidence": "The city listed Schooley Caldwell Associates as a respondent for public safety campus design. It selected another firm.",
    "sourceIds": [
      "inv-campus-design"
    ],
    "locator": "2669-2023, bid information, respondent list",
    "period": "2023 selection",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true
  },
  {
    "id": "proposal-2669-2023-bowen-associates",
    "source": "bowen-associates",
    "target": "columbus-2669-2023",
    "type": "affiliation",
    "label": "Submitted a proposal",
    "evidence": "The city listed Bowen & Associates as a respondent for public safety campus design. It selected another firm.",
    "sourceIds": [
      "inv-campus-design"
    ],
    "locator": "2669-2023, bid information, respondent list",
    "period": "2023 selection",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true
  },
  {
    "id": "proposal-1550-2024-barton-smoot-team",
    "source": "barton-smoot-team",
    "target": "columbus-1550-2024",
    "type": "affiliation",
    "label": "Submitted a proposal",
    "evidence": "The city listed Barton-Mallow / Smoot as a respondent for campus construction management. It selected another firm.",
    "sourceIds": [
      "inv-ord-1550-2024"
    ],
    "locator": "1550-2024, bid information, respondent list",
    "period": "2024 selection",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true
  },
  {
    "id": "proposal-1550-2024-gilbane-building",
    "source": "gilbane-building",
    "target": "columbus-1550-2024",
    "type": "affiliation",
    "label": "Submitted a proposal",
    "evidence": "The city listed Gilbane Building Co. as a respondent for campus construction management. It selected another firm.",
    "sourceIds": [
      "inv-ord-1550-2024"
    ],
    "locator": "1550-2024, bid information, respondent list",
    "period": "2024 selection",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true
  },
  {
    "id": "proposal-1550-2024-elford",
    "source": "elford",
    "target": "columbus-1550-2024",
    "type": "affiliation",
    "label": "Submitted a proposal",
    "evidence": "The city listed Elford, Inc. as a respondent for campus construction management. It selected another firm.",
    "sourceIds": [
      "inv-ord-1550-2024"
    ],
    "locator": "1550-2024, bid information, respondent list",
    "period": "2024 selection",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true
  },
  {
    "id": "proposal-1550-2024-marker-inc",
    "source": "marker-inc",
    "target": "columbus-1550-2024",
    "type": "affiliation",
    "label": "Submitted a proposal",
    "evidence": "The city listed Marker Construction as a respondent for campus construction management. It selected another firm.",
    "sourceIds": [
      "inv-ord-1550-2024"
    ],
    "locator": "1550-2024, bid information, respondent list",
    "period": "2024 selection",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true
  },
  {
    "id": "proposal-2111-2025-athenian-group",
    "source": "athenian-group",
    "target": "columbus-2111-2025",
    "type": "affiliation",
    "label": "Submitted a proposal",
    "evidence": "The city listed Athenian Group LLC as a respondent for campus owner representation. It selected another firm.",
    "sourceIds": [
      "inv-ord-2111-2025"
    ],
    "locator": "2111-2025, bid information, respondent list",
    "period": "2025 selection",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true
  },
  {
    "id": "proposal-2111-2025-ljr-core-build",
    "source": "ljr-core-build",
    "target": "columbus-2111-2025",
    "type": "affiliation",
    "label": "Submitted a proposal",
    "evidence": "The city listed LJR Core Build Group LLC as a respondent for campus owner representation. It selected another firm.",
    "sourceIds": [
      "inv-ord-2111-2025"
    ],
    "locator": "2111-2025, bid information, respondent list",
    "period": "2025 selection",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true
  },
  {
    "id": "proposal-2111-2025-jll-americas",
    "source": "jll-americas",
    "target": "columbus-2111-2025",
    "type": "affiliation",
    "label": "Submitted a proposal",
    "evidence": "The city listed Jones Lang LaSalle Americas as a respondent for campus owner representation. It selected another firm.",
    "sourceIds": [
      "inv-ord-2111-2025"
    ],
    "locator": "2111-2025, bid information, respondent list",
    "period": "2025 selection",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true
  },
  {
    "id": "proposal-2111-2025-concord-addis",
    "source": "concord-addis",
    "target": "columbus-2111-2025",
    "type": "affiliation",
    "label": "Submitted a proposal",
    "evidence": "The city listed Concord Addis, LLC as a respondent for campus owner representation. It selected another firm.",
    "sourceIds": [
      "inv-ord-2111-2025"
    ],
    "locator": "2111-2025, bid information, respondent list",
    "period": "2025 selection",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true
  },
  {
    "id": "proposal-2111-2025-greer-construction",
    "source": "greer-construction",
    "target": "columbus-2111-2025",
    "type": "affiliation",
    "label": "Submitted a proposal",
    "evidence": "The city listed Greer Construction Co. as a respondent for campus owner representation. It selected another firm.",
    "sourceIds": [
      "inv-ord-2111-2025"
    ],
    "locator": "2111-2025, bid information, respondent list",
    "period": "2025 selection",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true
  },
  {
    "id": "proposal-2586-2026-cdm-smith",
    "source": "cdm-smith",
    "target": "columbus-2586-2026",
    "type": "affiliation",
    "label": "Submitted a proposal",
    "evidence": "The city listed CDM Smith, Inc. as a respondent for lead service line management. It selected another firm.",
    "sourceIds": [
      "inv-ord-2586-2026"
    ],
    "locator": "2586-2026, bid information, respondent list",
    "period": "2026 selection",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true
  },
  {
    "id": "proposal-2586-2026-black-veatch",
    "source": "black-veatch",
    "target": "columbus-2586-2026",
    "type": "affiliation",
    "label": "Submitted a proposal",
    "evidence": "The city listed Black & Veatch Corporation as a respondent for lead service line management. It selected another firm.",
    "sourceIds": [
      "inv-ord-2586-2026"
    ],
    "locator": "2586-2026, bid information, respondent list",
    "period": "2026 selection",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true
  },
  {
    "id": "proposal-2586-2026-jacobs-engineering",
    "source": "jacobs-engineering",
    "target": "columbus-2586-2026",
    "type": "affiliation",
    "label": "Submitted a proposal",
    "evidence": "The city listed Jacobs Engineering Group Inc. as a respondent for lead service line management. It selected another firm.",
    "sourceIds": [
      "inv-ord-2586-2026"
    ],
    "locator": "2586-2026, bid information, respondent list",
    "period": "2026 selection",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true
  },
  {
    "id": "proposal-2586-2026-arcadis-us",
    "source": "arcadis-us",
    "target": "columbus-2586-2026",
    "type": "affiliation",
    "label": "Submitted a proposal",
    "evidence": "The city listed Arcadis US, Inc. as a respondent for lead service line management. It selected another firm.",
    "sourceIds": [
      "inv-ord-2586-2026"
    ],
    "locator": "2586-2026, bid information, respondent list",
    "period": "2026 selection",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true
  },
  {
    "id": "proposal-2586-2026-geg-genuine",
    "source": "geg-genuine",
    "target": "columbus-2586-2026",
    "type": "affiliation",
    "label": "Submitted a proposal",
    "evidence": "The city listed GEG / Genuine LTD. as a respondent for lead service line management. It selected another firm.",
    "sourceIds": [
      "inv-ord-2586-2026"
    ],
    "locator": "2586-2026, bid information, respondent list",
    "period": "2026 selection",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true
  },
  {
    "id": "client-david-koren",
    "source": "axon",
    "target": "david-koren",
    "type": "lobbying",
    "label": "Registered agent · now inactive",
    "evidence": "The city lists October 26, 2020 as the hire date for David Koren. The city lists public safety and technology equipment. The client was active and the agent entry was non-active when checked.",
    "sourceIds": [
      "inv-city-agents-2026"
    ],
    "locator": "Search “Axon Entertprise, Inc.”, David Koren, hire date and agent status",
    "period": "October 26, 2020",
    "caseId": "alpr",
    "status": "registered",
    "historical": true,
    "eventDay": "2020-10-26"
  },
  {
    "id": "firm-david-koren",
    "source": "david-koren",
    "target": "strategic-impact",
    "type": "affiliation",
    "label": "Firm on the registration",
    "evidence": "David Koren listed Strategic Impact Consulting, LLC on the client record for Axon Enterprise.",
    "sourceIds": [
      "inv-city-agents-2026"
    ],
    "locator": "Search “Axon Entertprise, Inc.”, David Koren, hire date and agent status",
    "period": "Registration checked December 2026",
    "caseId": "alpr",
    "status": "registered",
    "historical": true
  },
  {
    "id": "client-brad-mclean",
    "source": "motorola-vigilant",
    "target": "brad-mclean",
    "type": "lobbying",
    "label": "Registered agent",
    "evidence": "The city lists August 15, 2026 as the hire date for Brad McLean. The city lists activities related to the public safety budget.",
    "sourceIds": [
      "inv-city-agents-2026"
    ],
    "locator": "Motorola Solutions / Vigilant client record, Brad McLean, hire date and agent status",
    "period": "August 15, 2026",
    "caseId": "alpr",
    "status": "registered",
    "historical": false,
    "eventDay": "2026-08-15"
  },
  {
    "id": "firm-brad-mclean",
    "source": "brad-mclean",
    "target": "northway-advisors",
    "type": "affiliation",
    "label": "Firm on the registration",
    "evidence": "Brad McLean listed Northway Advisors, LLC on the client record for Motorola Solutions / Vigilant.",
    "sourceIds": [
      "inv-city-agents-2026"
    ],
    "locator": "Motorola Solutions / Vigilant client record, Brad McLean, hire date and agent status",
    "period": "Registration checked December 2026",
    "caseId": "alpr",
    "status": "registered",
    "historical": false
  },
  {
    "id": "client-michael-coleman",
    "source": "cota",
    "target": "michael-coleman",
    "type": "lobbying",
    "label": "Registered agent · now inactive",
    "evidence": "The city lists August 14, 2024 as the hire date for Michael Coleman. The listed topic is LinkUS. The client was active and this agent entry was non-active when checked.",
    "sourceIds": [
      "inv-city-agents-2026"
    ],
    "locator": "COTA client record, Michael Coleman, hire date and agent status",
    "period": "August 14, 2024",
    "caseId": "cityhall",
    "status": "registered",
    "historical": true,
    "eventDay": "2024-08-14"
  },
  {
    "id": "firm-michael-coleman",
    "source": "michael-coleman",
    "target": "ice-miller",
    "type": "affiliation",
    "label": "Firm on the registration",
    "evidence": "Michael Coleman listed Ice Miller LLP on the client record for COTA.",
    "sourceIds": [
      "inv-city-agents-2026"
    ],
    "locator": "COTA client record, Michael Coleman, hire date and agent status",
    "period": "Registration checked December 2026",
    "caseId": "cityhall",
    "status": "registered",
    "historical": true
  },
  {
    "id": "client-ian-labitue",
    "source": "cota",
    "target": "ian-labitue",
    "type": "lobbying",
    "label": "Registered agent",
    "evidence": "The city lists August 14, 2024 as the hire date for Ian Labitue. The agent entry was active. The lookup displayed no specific topic.",
    "sourceIds": [
      "inv-city-agents-2026"
    ],
    "locator": "COTA client record, Ian Labitue, hire date and agent status",
    "period": "August 14, 2024",
    "caseId": "cityhall",
    "status": "registered",
    "historical": false,
    "eventDay": "2024-08-14"
  },
  {
    "id": "firm-ian-labitue",
    "source": "ian-labitue",
    "target": "aht",
    "type": "affiliation",
    "label": "Firm on the registration",
    "evidence": "Ian Labitue listed AHT on the client record for COTA.",
    "sourceIds": [
      "inv-city-agents-2026"
    ],
    "locator": "COTA client record, Ian Labitue, hire date and agent status",
    "period": "Registration checked December 2026",
    "caseId": "cityhall",
    "status": "registered",
    "historical": false
  },
  {
    "id": "client-patrick-harris",
    "source": "cota",
    "target": "patrick-harris",
    "type": "lobbying",
    "label": "Registered agent",
    "evidence": "The city lists January 1, 2018 as the hire date for Patrick Harris. The registration names COTA as both employer and client.",
    "sourceIds": [
      "inv-city-agents-2026"
    ],
    "locator": "COTA client record, Patrick Harris, hire date and agent status",
    "period": "January 1, 2018",
    "caseId": "cityhall",
    "status": "registered",
    "historical": false,
    "eventDay": "2018-01-01"
  },
  {
    "id": "firm-capobianco",
    "source": "capobianco",
    "target": "remington-road",
    "type": "affiliation",
    "label": "Firm on the city registration",
    "evidence": "Louis Capobianco listed Remington Road Group in the Flock Safety client record. The city entered the registration September 25, 2025. The listed hire came after the 2024 lease.",
    "sourceIds": [
      "inv-city-agents-2026"
    ],
    "locator": "Flock Safety, hire date and employer",
    "period": "September 15, 2025",
    "caseId": "alpr",
    "status": "registered",
    "historical": false,
    "eventDay": "2025-09-15",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "firm-george-mccue",
    "source": "george-mccue",
    "target": "mccue-advisors",
    "type": "affiliation",
    "label": "Firm on the city registration",
    "evidence": "George McCue listed McCue Advisors LLC in the Pizzuti Solutions client record. The registered topic concerns owner representation on the municipal court project.",
    "sourceIds": [
      "inv-city-agents-2026"
    ],
    "locator": "Pizzuti Solutions, hire date and employer",
    "period": "May 21, 2021",
    "caseId": "cityhall",
    "status": "registered",
    "historical": false,
    "eventDay": "2021-05-21"
  },
  {
    "id": "coleman-linkus",
    "source": "michael-coleman",
    "target": "linkus",
    "type": "lobbying",
    "label": "LinkUS named on COTA registration",
    "evidence": "COTA’s client record lists LinkUS as Coleman’s topic. The agent entry was non-active in the December lookup.",
    "sourceIds": [
      "inv-city-agents-2026"
    ],
    "locator": "Central Ohio Transit Authority, Michael Coleman, topic field",
    "period": "August 14, 2024",
    "caseId": "cityhall",
    "status": "registered",
    "historical": true,
    "eventDay": "2024-08-14"
  },
  {
    "id": "flock-remington",
    "source": "flock",
    "target": "remington-road",
    "type": "lobbying",
    "label": "Firm listed for Flock’s agent",
    "evidence": "The client register names Louis Capobianco of Remington Road Group. The hire date was September 15, 2025.",
    "sourceIds": [
      "inv-city-agents-2026",
      "inv-after-flock"
    ],
    "locator": "Flock Safety, client detail, agent and hire date",
    "period": "September 15, 2025",
    "caseId": "cityhall",
    "status": "registered",
    "historical": false,
    "eventDay": "2025-09-15",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "campaign-emmanuel-remy",
    "source": "emmanuel-remy",
    "target": "remy-fund",
    "type": "leadership",
    "label": "Candidate’s campaign committee",
    "evidence": "Emmanuel Remy for Columbus appears as the campaign committee for Emmanuel Remy in Columbus disclosures.",
    "sourceIds": [
      "inv-filing-6680",
      "inv-filing-6833",
      "inv-filing-6834"
    ],
    "locator": "Committee name in the municipal campaign filing",
    "period": "Campaign filings through December 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": false
  },
  {
    "id": "campaign-tiara-ross",
    "source": "tiara-ross",
    "target": "ross-fund",
    "type": "leadership",
    "label": "Candidate’s campaign committee",
    "evidence": "Tiara Ross for the People appears as the campaign committee for Tiara Ross in Columbus disclosures.",
    "sourceIds": [
      "inv-filing-6370"
    ],
    "locator": "Committee name in the municipal campaign filing",
    "period": "Campaign filings through December 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": false
  },
  {
    "id": "campaign-dorans",
    "source": "dorans",
    "target": "dorans-fund",
    "type": "leadership",
    "label": "Candidate’s campaign committee",
    "evidence": "Friends of Rob Dorans appears as the campaign committee for Rob Dorans in Columbus disclosures.",
    "sourceIds": [
      "inv-filing-4566",
      "inv-filing-4964",
      "inv-filing-6448"
    ],
    "locator": "Committee name in the municipal campaign filing",
    "period": "Campaign filings through December 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": false
  },
  {
    "id": "campaign-nancy-day-achauer",
    "source": "nancy-day-achauer",
    "target": "day-achauer-fund",
    "type": "leadership",
    "label": "Candidate’s campaign committee",
    "evidence": "Nancy Day-Achauer for Columbus appears as the campaign committee for Nancy Day-Achauer in Columbus disclosures.",
    "sourceIds": [
      "inv-filing-4814",
      "inv-filing-5554",
      "inv-filing-6713"
    ],
    "locator": "Committee name in the municipal campaign filing",
    "period": "Campaign filings through December 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": false
  },
  {
    "id": "campaign-shayla-favor",
    "source": "shayla-favor",
    "target": "favor-fund",
    "type": "leadership",
    "label": "Candidate’s campaign committee",
    "evidence": "Friends of Favor appears as the campaign committee for Shayla Favor in Columbus disclosures.",
    "sourceIds": [
      "inv-filing-5301"
    ],
    "locator": "Committee name in the municipal campaign filing",
    "period": "Campaign filings through December 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": false
  },
  {
    "id": "campaign-bankston",
    "source": "bankston",
    "target": "bankston-fund",
    "type": "leadership",
    "label": "Candidate’s campaign committee",
    "evidence": "Friends for Bankston appears as the campaign committee for Nicholas Bankston in Columbus disclosures.",
    "sourceIds": [
      "inv-filing-5513",
      "inv-filing-6570"
    ],
    "locator": "Committee name in the municipal campaign filing",
    "period": "Campaign filings through December 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": false
  },
  {
    "id": "aecom-pac-connected",
    "source": "aecom",
    "target": "aecom-pac",
    "type": "affiliation",
    "label": "FEC connected organization",
    "evidence": "The FEC lists AECOM as the connected organization for AECOM PAC, committee C00374447.",
    "sourceIds": [
      "inv-aecom-pac"
    ],
    "locator": "Committee information, connected organization",
    "period": "2026 filing cycle",
    "caseId": "cityhall",
    "status": "documented",
    "historical": false
  },
  {
    "id": "dlz-pac-identity",
    "source": "dlz",
    "target": "dlz-pac",
    "type": "affiliation",
    "label": "Company-named PAC",
    "evidence": "Campaign schedules use the DLZ name and committee identifier CP1884. The PAC made the reported contributions.",
    "sourceIds": [
      "inv-filing-4807",
      "inv-filing-5007",
      "inv-filing-5271"
    ],
    "locator": "Contributor name and PAC ID CP1884",
    "period": "2023–2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true
  },
  {
    "id": "levy-linkus",
    "source": "moving-central-ohio",
    "target": "linkus",
    "type": "endorsement",
    "label": "Campaigned for the transit levy",
    "evidence": "Moving Central Ohio Forward supported the 2024 levy for transit expansion. The campaign and the transit authority have separate accounts.",
    "sourceIds": [
      "inv-transit-levy"
    ],
    "locator": "Campaign name and levy description",
    "period": "2024",
    "caseId": "cityhall",
    "status": "reported",
    "historical": true
  },
  {
    "id": "employer-brian-kooperman",
    "source": "brian-kooperman",
    "target": "kmcy",
    "type": "affiliation",
    "label": "Employer listed in the filing",
    "evidence": "The fundraising schedule identified the law firm as Brian Kooperman’s employer. The contribution came from the individual.",
    "sourceIds": [
      "inv-filing-6092"
    ],
    "locator": "June 5, 2025 event, contributor and employer columns",
    "period": "June 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true
  },
  {
    "id": "employer-matthew-roberts",
    "source": "matthew-roberts",
    "target": "kmcy",
    "type": "affiliation",
    "label": "Employer listed in the filing",
    "evidence": "The fundraising schedule identified the law firm as Matthew Roberts’s employer. The contribution came from the individual.",
    "sourceIds": [
      "inv-filing-6092"
    ],
    "locator": "June 5, 2025 event, contributor and employer columns",
    "period": "June 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true
  },
  {
    "id": "employer-ryan-crossley",
    "source": "ryan-crossley",
    "target": "kmcy",
    "type": "affiliation",
    "label": "Employer listed in the filing",
    "evidence": "The fundraising schedule identified the law firm as Ryan Crossley’s employer. The contribution came from the individual.",
    "sourceIds": [
      "inv-filing-6092"
    ],
    "locator": "June 5, 2025 event, contributor and employer columns",
    "period": "June 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true
  },
  {
    "id": "employer-todd-yaross",
    "source": "todd-yaross",
    "target": "kmcy",
    "type": "affiliation",
    "label": "Employer listed in the filing",
    "evidence": "The fundraising schedule identified the law firm as Todd Yaross’s employer. The contribution came from the individual.",
    "sourceIds": [
      "inv-filing-6092"
    ],
    "locator": "June 5, 2025 event, contributor and employer columns",
    "period": "June 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true
  },
  {
    "id": "fundraiser-committee",
    "source": "ginther-fund",
    "target": "ginther-june-event",
    "type": "affiliation",
    "label": "Reported fundraising event",
    "evidence": "Friends for Ginther reported receipts tied to a June 5, 2025 campaign event.",
    "sourceIds": [
      "inv-filing-6092",
      "inv-filing-6378"
    ],
    "locator": "Event date, June 5, 2025",
    "period": "June 5, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2025-06-05"
  },
  {
    "id": "event-link-dlz-pac",
    "source": "dlz-pac",
    "target": "ginther-june-event",
    "type": "affiliation",
    "label": "Receipt linked to the fundraiser",
    "evidence": "The campaign attributed a $5,000 contribution from DLZ Corp Infrastructure Advocacy PAC to the June 5 event. It reported the receipt on June 2, 2025.",
    "sourceIds": [
      "inv-filing-6092"
    ],
    "locator": "31E, p. 1, event date and receipt date",
    "period": "June 2, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2025-06-02"
  },
  {
    "id": "event-link-sean-mentel",
    "source": "sean-mentel",
    "target": "ginther-june-event",
    "type": "affiliation",
    "label": "Receipt linked to the fundraiser",
    "evidence": "The campaign attributed a $3,400 contribution from Sean Mentel to the June 5 event. It reported the receipt on June 4, 2025.",
    "sourceIds": [
      "inv-filing-6092"
    ],
    "locator": "31E, p. 2, event date and receipt date",
    "period": "June 4, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2025-06-04"
  },
  {
    "id": "event-link-matthew-roberts",
    "source": "matthew-roberts",
    "target": "ginther-june-event",
    "type": "affiliation",
    "label": "Receipt linked to the fundraiser",
    "evidence": "The campaign attributed a $3,300 contribution from Matthew Roberts to the June 5 event. It reported the receipt on June 4, 2025.",
    "sourceIds": [
      "inv-filing-6092"
    ],
    "locator": "31E, p. 2, event date and receipt date",
    "period": "June 4, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2025-06-04"
  },
  {
    "id": "event-link-todd-yaross",
    "source": "todd-yaross",
    "target": "ginther-june-event",
    "type": "affiliation",
    "label": "Receipt linked to the fundraiser",
    "evidence": "The campaign attributed a $3,449.91 contribution from Todd Yaross to the June 5 event. It reported the receipt on June 5, 2025.",
    "sourceIds": [
      "inv-filing-6092"
    ],
    "locator": "31E, p. 2, event date and receipt date",
    "period": "June 5, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2025-06-05"
  },
  {
    "id": "event-link-ryan-crossley",
    "source": "ryan-crossley",
    "target": "ginther-june-event",
    "type": "affiliation",
    "label": "Receipt linked to the fundraiser",
    "evidence": "The campaign attributed a $3,300 contribution from Ryan Crossley to the June 5 event. It reported the receipt on June 5, 2025.",
    "sourceIds": [
      "inv-filing-6092"
    ],
    "locator": "31E, p. 2, event date and receipt date",
    "period": "June 5, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2025-06-05"
  },
  {
    "id": "event-link-pizzuti-pac",
    "source": "pizzuti-pac",
    "target": "ginther-june-event",
    "type": "affiliation",
    "label": "Receipt linked to the fundraiser",
    "evidence": "The campaign attributed a $10,000 contribution from Pizzuti PAC to the June 5 event. It reported the receipt on June 9, 2025.",
    "sourceIds": [
      "inv-filing-6092"
    ],
    "locator": "31E, p. 5, event date and receipt date",
    "period": "June 9, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2025-06-09"
  },
  {
    "id": "event-link-brian-kooperman",
    "source": "brian-kooperman",
    "target": "ginther-june-event",
    "type": "affiliation",
    "label": "Receipt linked to the fundraiser",
    "evidence": "The campaign attributed a $3,300 contribution from Brian Kooperman to the June 5 event. It reported the receipt on June 12, 2025.",
    "sourceIds": [
      "inv-filing-6092"
    ],
    "locator": "31E, p. 7, event date and receipt date",
    "period": "June 12, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2025-06-12"
  },
  {
    "id": "event-link-aecom-pac",
    "source": "aecom-pac",
    "target": "ginther-june-event",
    "type": "affiliation",
    "label": "Receipt linked to the fundraiser",
    "evidence": "The campaign attributed a $2,500 contribution from AECOM PAC to the June 5 event. It reported the receipt on July 1, 2025.",
    "sourceIds": [
      "inv-filing-6378"
    ],
    "locator": "31E, p. 1, event date and receipt date",
    "period": "July 1, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2025-07-01"
  },
  {
    "id": "filing-ginther-fund-remington-road-2023-01-05",
    "source": "ginther-fund",
    "target": "remington-road",
    "type": "money",
    "label": "$10,000 for consulting",
    "evidence": "Friends for Ginther reported paying Remington Road Group $10,000 for consulting.",
    "sourceIds": [
      "inv-filing-4460"
    ],
    "locator": "31B, p. 2, Friends for Ginther, 2023-01-05",
    "period": "January 5, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "amount": 10000,
    "amountLabel": "$10,000",
    "unit": "USD reported campaign expenditure",
    "moneyKind": "paid",
    "eventDay": "2023-01-05",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "filing-ginther-fund-remington-road-2023-01-05-food-reimbursement",
    "source": "ginther-fund",
    "target": "remington-road",
    "type": "money",
    "label": "$400 for food reimbursement",
    "evidence": "Friends for Ginther reported paying Remington Road Group $400 for food reimbursement.",
    "sourceIds": [
      "inv-filing-4460"
    ],
    "locator": "31B, p. 2, Friends for Ginther, 2023-01-05",
    "period": "January 5, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "amount": 400,
    "amountLabel": "$400",
    "unit": "USD reported campaign expenditure",
    "moneyKind": "paid",
    "eventDay": "2023-01-05",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "filing-ginther-fund-remington-road-2023-03-02",
    "source": "ginther-fund",
    "target": "remington-road",
    "type": "money",
    "label": "$10,000 for consulting",
    "evidence": "Friends for Ginther reported paying Remington Road Group $10,000 for consulting.",
    "sourceIds": [
      "inv-filing-4610"
    ],
    "locator": "31B, p. 1, Friends for Ginther, 2023-03-02",
    "period": "March 2, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "amount": 10000,
    "amountLabel": "$10,000",
    "unit": "USD reported campaign expenditure",
    "moneyKind": "paid",
    "eventDay": "2023-03-02",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "filing-ginther-fund-remington-road-2023-04-06",
    "source": "ginther-fund",
    "target": "remington-road",
    "type": "money",
    "label": "$10,000 for consulting",
    "evidence": "Friends for Ginther reported paying Remington Road Group $10,000 for consulting.",
    "sourceIds": [
      "inv-filing-4610"
    ],
    "locator": "31B, p. 12, Friends for Ginther, 2023-04-06",
    "period": "April 6, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "amount": 10000,
    "amountLabel": "$10,000",
    "unit": "USD reported campaign expenditure",
    "moneyKind": "paid",
    "eventDay": "2023-04-06",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "filing-ginther-fund-remington-road-2023-04-06-equipment-reimbursement",
    "source": "ginther-fund",
    "target": "remington-road",
    "type": "money",
    "label": "$322.45 for equipment reimbursement",
    "evidence": "Friends for Ginther reported paying Remington Road Group $322.45 for equipment reimbursement.",
    "sourceIds": [
      "inv-filing-4610"
    ],
    "locator": "31B, p. 12, Friends for Ginther, 2023-04-06",
    "period": "April 6, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "amount": 322.45,
    "amountLabel": "$322.45",
    "unit": "USD reported campaign expenditure",
    "moneyKind": "paid",
    "eventDay": "2023-04-06",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "filing-ginther-fund-remington-road-2023-05-02",
    "source": "ginther-fund",
    "target": "remington-road",
    "type": "money",
    "label": "$10,000 for consulting",
    "evidence": "Friends for Ginther reported paying Remington Road Group $10,000 for consulting.",
    "sourceIds": [
      "inv-filing-4780"
    ],
    "locator": "31B, p. 2, Friends for Ginther, 2023-05-02",
    "period": "May 2, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "amount": 10000,
    "amountLabel": "$10,000",
    "unit": "USD reported campaign expenditure",
    "moneyKind": "paid",
    "eventDay": "2023-05-02",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "filing-ginther-fund-remington-road-2023-06-01",
    "source": "ginther-fund",
    "target": "remington-road",
    "type": "money",
    "label": "$10,000 for consulting",
    "evidence": "Friends for Ginther reported paying Remington Road Group $10,000 for consulting.",
    "sourceIds": [
      "inv-filing-4780"
    ],
    "locator": "31B, p. 8, Friends for Ginther, 2023-06-01",
    "period": "June 1, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "amount": 10000,
    "amountLabel": "$10,000",
    "unit": "USD reported campaign expenditure",
    "moneyKind": "paid",
    "eventDay": "2023-06-01",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "filing-ginther-fund-remington-road-2023-07-13",
    "source": "ginther-fund",
    "target": "remington-road",
    "type": "money",
    "label": "$10,000 for consulting",
    "evidence": "Friends for Ginther reported paying Remington Road Group $10,000 for consulting.",
    "sourceIds": [
      "inv-filing-5011"
    ],
    "locator": "31B, p. 10, Friends for Ginther, 2023-07-13",
    "period": "July 13, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "amount": 10000,
    "amountLabel": "$10,000",
    "unit": "USD reported campaign expenditure",
    "moneyKind": "paid",
    "eventDay": "2023-07-13",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "filing-ginther-fund-remington-road-2023-08-03",
    "source": "ginther-fund",
    "target": "remington-road",
    "type": "money",
    "label": "$5,000 for consulting",
    "evidence": "Friends for Ginther reported paying Remington Road Group $5,000 for consulting.",
    "sourceIds": [
      "inv-filing-5011"
    ],
    "locator": "31B, p. 14, Friends for Ginther, 2023-08-03",
    "period": "August 3, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "amount": 5000,
    "amountLabel": "$5,000",
    "unit": "USD reported campaign expenditure",
    "moneyKind": "paid",
    "eventDay": "2023-08-03",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "filing-ginther-fund-remington-road-2023-11-10",
    "source": "ginther-fund",
    "target": "remington-road",
    "type": "money",
    "label": "$5,000 for consulting",
    "evidence": "Friends for Ginther reported paying Remington Road Group $5,000 for consulting.",
    "sourceIds": [
      "inv-filing-5376"
    ],
    "locator": "31B, p. 7, Friends for Ginther, 2023-11-10",
    "period": "November 10, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "amount": 5000,
    "amountLabel": "$5,000",
    "unit": "USD reported campaign expenditure",
    "moneyKind": "paid",
    "eventDay": "2023-11-10",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "filing-capobianco-hardin-fund-2024-02-12",
    "source": "capobianco",
    "target": "hardin-fund",
    "type": "money",
    "label": "$2,500 campaign contribution",
    "evidence": "Hardin campaign reported a $2,500 contribution from Louis Capobianco on February 12, 2024. This personal contribution predates Flock’s September 2025 hire.",
    "sourceIds": [
      "inv-filing-5964"
    ],
    "locator": "31A, p. 4, Louis Capobianco, 2024-02-12",
    "period": "February 12, 2024",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "amount": 2500,
    "amountLabel": "$2,500",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2024-02-12",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "filing-capobianco-ginther-fund-2024-02-13",
    "source": "capobianco",
    "target": "ginther-fund",
    "type": "money",
    "label": "$5,000 campaign contribution",
    "evidence": "Friends for Ginther reported a $5,000 contribution from Louis Capobianco on February 13, 2024. This personal contribution predates Flock’s September 2025 hire.",
    "sourceIds": [
      "inv-filing-5456"
    ],
    "locator": "31A, p. 1, Louis Capobianco, 2024-02-13",
    "period": "February 13, 2024",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "amount": 5000,
    "amountLabel": "$5,000",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2024-02-13",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "filing-capobianco-ginther-fund-2024-09-18",
    "source": "capobianco",
    "target": "ginther-fund",
    "type": "money",
    "label": "$2,587.75 campaign contribution",
    "evidence": "Friends for Ginther reported a $2,587.75 contribution from Louis Capobianco on September 18, 2024. This personal contribution predates Flock’s September 2025 hire.",
    "sourceIds": [
      "inv-filing-5573"
    ],
    "locator": "31A, p. 7, Louis Capobianco, 2024-09-18",
    "period": "September 18, 2024",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "amount": 2587.75,
    "amountLabel": "$2,587.75",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2024-09-18",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "filing-capobianco-hardin-fund-2024-10-15",
    "source": "capobianco",
    "target": "hardin-fund",
    "type": "money",
    "label": "$1,000 campaign contribution",
    "evidence": "Hardin campaign reported a $1,000 contribution from Louis Capobianco on October 15, 2024. This personal contribution predates Flock’s September 2025 hire.",
    "sourceIds": [
      "inv-filing-5653"
    ],
    "locator": "31A, p. 4, Louis Capobianco, 2024-10-15",
    "period": "October 15, 2024",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "amount": 1000,
    "amountLabel": "$1,000",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2024-10-15",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "filing-capobianco-hardin-fund-2025-04-15",
    "source": "capobianco",
    "target": "hardin-fund",
    "type": "money",
    "label": "$2,500 campaign contribution",
    "evidence": "Hardin campaign reported a $2,500 contribution from Louis Capobianco on April 15, 2025. This personal contribution predates Flock’s September 2025 hire.",
    "sourceIds": [
      "inv-filing-6432"
    ],
    "locator": "31E, p. 2, Louis Capobianco, 2025-04-15",
    "period": "April 15, 2025",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "amount": 2500,
    "amountLabel": "$2,500",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2025-04-15",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "filing-capobianco-ginther-fund-2025-07-08",
    "source": "capobianco",
    "target": "ginther-fund",
    "type": "money",
    "label": "$5,000 campaign contribution",
    "evidence": "Friends for Ginther reported a $5,000 contribution from Louis Capobianco on July 8, 2025. This personal contribution predates Flock’s September 2025 hire.",
    "sourceIds": [
      "inv-filing-6377"
    ],
    "locator": "31A, p. 1, Louis Capobianco, 2025-07-08",
    "period": "July 8, 2025",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "amount": 5000,
    "amountLabel": "$5,000",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2025-07-08",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "filing-capobianco-ross-fund-2025-10-23",
    "source": "capobianco",
    "target": "ross-fund",
    "type": "money",
    "label": "$2,500 campaign contribution",
    "evidence": "Tiara Ross for the People reported a $2,500 contribution from Louis Capobianco on October 23, 2025. The filing lists Remington Road Group as his employer.",
    "sourceIds": [
      "inv-filing-6370"
    ],
    "locator": "31A, p. 4, Louis Capobianco, 2025-10-23",
    "period": "October 23, 2025",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "amount": 2500,
    "amountLabel": "$2,500",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2025-10-23",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "filing-opportunity-city-pac-remington-road-2025-11-13",
    "source": "opportunity-city-pac",
    "target": "remington-road",
    "type": "money",
    "label": "$25,000 for consulting",
    "evidence": "Opportunity City PAC reported paying Remington Road Group $25,000 for consulting.",
    "sourceIds": [
      "inv-filing-6504"
    ],
    "locator": "31B, p. 2, Opportunity City PAC, 2025-11-13",
    "period": "November 13, 2025",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "amount": 25000,
    "amountLabel": "$25,000",
    "unit": "USD reported campaign expenditure",
    "moneyKind": "paid",
    "eventDay": "2025-11-13",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "filing-fop-education-fund-remy-fund-2026-03-26",
    "source": "fop-education-fund",
    "target": "remy-fund",
    "type": "money",
    "label": "$450 campaign contribution",
    "evidence": "Emmanuel Remy for Columbus reported a $450 contribution from FOP Political Education Fund on March 26, 2026.",
    "sourceIds": [
      "inv-filing-6680"
    ],
    "locator": "31A, p. 1, FOP Political Education Fund, 2026-03-26",
    "period": "March 26, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "amount": 450,
    "amountLabel": "$450",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2026-03-26",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "filing-fop-pce-remy-fund-2026-05-26",
    "source": "fop-pce",
    "target": "remy-fund",
    "type": "money",
    "label": "$450 campaign contribution",
    "evidence": "Emmanuel Remy for Columbus reported a $450 contribution from FOP PCE on May 26, 2026.",
    "sourceIds": [
      "inv-filing-6833"
    ],
    "locator": "31A, p. 1, FOP PCE, 2026-05-26",
    "period": "May 26, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "amount": 450,
    "amountLabel": "$450",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2026-05-26",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "filing-capobianco-remy-fund-2026-06-23",
    "source": "capobianco",
    "target": "remy-fund",
    "type": "money",
    "label": "$1,000 campaign contribution",
    "evidence": "Emmanuel Remy for Columbus reported a $1,000 contribution from Louis Capobianco on June 23, 2026. The filing assigns the receipt to the July 14, 2026 event. The filing lists Remington Road Group as his employer.",
    "sourceIds": [
      "inv-filing-6834"
    ],
    "locator": "31E, p. 1, Louis Capobianco, 2026-06-23",
    "period": "June 23, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "amount": 1000,
    "amountLabel": "$1,000",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2026-06-23",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "filing-sean-mentel-dorans-fund-2023-01-06",
    "source": "sean-mentel",
    "target": "dorans-fund",
    "type": "money",
    "label": "$500 campaign contribution",
    "evidence": "Friends of Rob Dorans reported a $500 contribution from Sean Mentel on January 6, 2023.",
    "sourceIds": [
      "inv-filing-4566"
    ],
    "locator": "31E, p. 1, Sean Mentel, 2023-01-06",
    "period": "January 6, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 500,
    "amountLabel": "$500",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2023-01-06"
  },
  {
    "id": "filing-sean-mentel-day-achauer-fund-2023-05-26",
    "source": "sean-mentel",
    "target": "day-achauer-fund",
    "type": "money",
    "label": "$250 campaign contribution",
    "evidence": "Nancy Day-Achauer for Columbus reported a $250 contribution from Sean Mentel on May 26, 2023.",
    "sourceIds": [
      "inv-filing-4814"
    ],
    "locator": "31A, p. 2, Sean Mentel, 2023-05-26",
    "period": "May 26, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 250,
    "amountLabel": "$250",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2023-05-26"
  },
  {
    "id": "filing-dlz-pac-hardin-fund-2023-06-01",
    "source": "dlz-pac",
    "target": "hardin-fund",
    "type": "money",
    "label": "$13,704 campaign contribution",
    "evidence": "Hardin campaign reported a $13,704 contribution from DLZ Corp Infrastructure Ohio PAC on June 1, 2023.",
    "sourceIds": [
      "inv-filing-4807"
    ],
    "locator": "31A, p. 4, DLZ Corp Infrastructure Ohio PAC, 2023-06-01, CP1884",
    "period": "June 1, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 13704,
    "amountLabel": "$13,704",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2023-06-01"
  },
  {
    "id": "filing-aecom-pac-ginther-fund-2023-06-13",
    "source": "aecom-pac",
    "target": "ginther-fund",
    "type": "money",
    "label": "$2,500 campaign contribution",
    "evidence": "Friends for Ginther reported a $2,500 contribution from AECOM PAC on June 13, 2023.",
    "sourceIds": [
      "inv-filing-5007"
    ],
    "locator": "31A, p. 1, AECOM PAC, 2023-06-13, C00374447",
    "period": "June 13, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 2500,
    "amountLabel": "$2,500",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2023-06-13"
  },
  {
    "id": "filing-pizzuti-pac-hardin-fund-2023-06-15",
    "source": "pizzuti-pac",
    "target": "hardin-fund",
    "type": "money",
    "label": "$500 campaign contribution",
    "evidence": "Hardin campaign reported a $500 contribution from Pizzuti PAC on June 15, 2023. The filing assigns the receipt to the June 14, 2023 event.",
    "sourceIds": [
      "inv-filing-5022"
    ],
    "locator": "31E, p. 5, Pizzuti PAC, 2023-06-15, OH1260",
    "period": "June 15, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 500,
    "amountLabel": "$500",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2023-06-15"
  },
  {
    "id": "filing-dlz-pac-ginther-fund-2023-07-06",
    "source": "dlz-pac",
    "target": "ginther-fund",
    "type": "money",
    "label": "$13,999.69 campaign contribution",
    "evidence": "Friends for Ginther reported a $13,999.69 contribution from DLZ Infrastructure Advocacy Ohio PAC on July 6, 2023.",
    "sourceIds": [
      "inv-filing-5007"
    ],
    "locator": "31A, p. 1, DLZ Infrastructure Advocacy Ohio PAC, 2023-07-06, CP1884",
    "period": "July 6, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 13999.69,
    "amountLabel": "$13,999.69",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2023-07-06"
  },
  {
    "id": "filing-sean-mentel-dorans-fund-2023-08-22",
    "source": "sean-mentel",
    "target": "dorans-fund",
    "type": "money",
    "label": "$2,500 campaign contribution",
    "evidence": "Friends of Rob Dorans reported a $2,500 contribution from Sean Mentel on August 22, 2023.",
    "sourceIds": [
      "inv-filing-4964"
    ],
    "locator": "31A, p. 2, Sean Mentel, 2023-08-22",
    "period": "August 22, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 2500,
    "amountLabel": "$2,500",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2023-08-22"
  },
  {
    "id": "filing-aecom-pac-ginther-fund-2023-09-07",
    "source": "aecom-pac",
    "target": "ginther-fund",
    "type": "money",
    "label": "$2,500 campaign contribution",
    "evidence": "Friends for Ginther reported a $2,500 contribution from AECOM PAC on September 7, 2023.",
    "sourceIds": [
      "inv-filing-5136"
    ],
    "locator": "31A, p. 1, AECOM PAC, 2023-09-07, C00374447",
    "period": "September 7, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 2500,
    "amountLabel": "$2,500",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2023-09-07"
  },
  {
    "id": "filing-sean-mentel-ginther-fund-2023-09-26",
    "source": "sean-mentel",
    "target": "ginther-fund",
    "type": "money",
    "label": "$10,000 campaign contribution",
    "evidence": "Friends for Ginther reported a $10,000 contribution from Sean Mentel on September 26, 2023.",
    "sourceIds": [
      "inv-filing-5136"
    ],
    "locator": "31A, p. 3, Sean Mentel, 2023-09-26",
    "period": "September 26, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 10000,
    "amountLabel": "$10,000",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2023-09-26"
  },
  {
    "id": "filing-aecom-pac-hardin-fund-2023-10-02",
    "source": "aecom-pac",
    "target": "hardin-fund",
    "type": "money",
    "label": "$2,500 campaign contribution",
    "evidence": "Hardin campaign reported a $2,500 contribution from AECOM PAC on October 2, 2023.",
    "sourceIds": [
      "inv-filing-5271"
    ],
    "locator": "31A, p. 5, AECOM PAC, 2023-10-02, C00374447",
    "period": "October 2, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 2500,
    "amountLabel": "$2,500",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2023-10-02"
  },
  {
    "id": "filing-dlz-pac-hardin-fund-2023-10-06",
    "source": "dlz-pac",
    "target": "hardin-fund",
    "type": "money",
    "label": "$4,000 campaign contribution",
    "evidence": "Hardin campaign reported a $4,000 contribution from DLZ Corp Infrastructure Advocacy Ohio PAC on October 6, 2023.",
    "sourceIds": [
      "inv-filing-5271"
    ],
    "locator": "31A, p. 6, DLZ Corp Infrastructure Advocacy Ohio PAC, 2023-10-06, CP1884",
    "period": "October 6, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 4000,
    "amountLabel": "$4,000",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2023-10-06"
  },
  {
    "id": "filing-sean-mentel-hardin-fund-2023-10-17",
    "source": "sean-mentel",
    "target": "hardin-fund",
    "type": "money",
    "label": "$2,500 campaign contribution",
    "evidence": "Hardin campaign reported a $2,500 contribution from Sean Mentel on October 17, 2023.",
    "sourceIds": [
      "inv-filing-5271"
    ],
    "locator": "31A, p. 10, Sean Mentel, 2023-10-17",
    "period": "October 17, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 2500,
    "amountLabel": "$2,500",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2023-10-17"
  },
  {
    "id": "filing-pizzuti-pac-1263-hardin-fund-2023-10-31",
    "source": "pizzuti-pac-1263",
    "target": "hardin-fund",
    "type": "money",
    "label": "$12,000 campaign contribution",
    "evidence": "Hardin campaign reported a $12,000 contribution from Pizzuti PAC on October 31, 2023. This row shows OH1263, while the other Pizzuti receipts show OH1260.",
    "sourceIds": [
      "inv-filing-5280"
    ],
    "locator": "31A, p. 6, Pizzuti PAC, 2023-10-31, OH1263",
    "period": "October 31, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 12000,
    "amountLabel": "$12,000",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2023-10-31"
  },
  {
    "id": "filing-pizzuti-pac-remy-fund-2023-11-01",
    "source": "pizzuti-pac",
    "target": "remy-fund",
    "type": "money",
    "label": "$1,500 campaign contribution",
    "evidence": "Emmanuel Remy for Columbus reported a $1,500 contribution from Pizzuti PAC on November 1, 2023.",
    "sourceIds": [
      "inv-filing-5277"
    ],
    "locator": "31A, p. 3, Pizzuti PAC, 2023-11-01, OH1260",
    "period": "November 1, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 1500,
    "amountLabel": "$1,500",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2023-11-01"
  },
  {
    "id": "filing-pizzuti-pac-favor-fund-2023-11-01",
    "source": "pizzuti-pac",
    "target": "favor-fund",
    "type": "money",
    "label": "$1,500 campaign contribution",
    "evidence": "Friends of Favor reported a $1,500 contribution from Pizzuti PAC on November 1, 2023.",
    "sourceIds": [
      "inv-filing-5301"
    ],
    "locator": "31A, p. 1, Pizzuti PAC, 2023-11-01, OH1260",
    "period": "November 1, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 1500,
    "amountLabel": "$1,500",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2023-11-01"
  },
  {
    "id": "filing-pizzuti-pac-hardin-fund-2024-03-13",
    "source": "pizzuti-pac",
    "target": "hardin-fund",
    "type": "money",
    "label": "$2,000 campaign contribution",
    "evidence": "Hardin campaign reported a $2,000 contribution from Pizzuti PAC on March 13, 2024.",
    "sourceIds": [
      "inv-filing-5964"
    ],
    "locator": "31A, p. 7, Pizzuti PAC, 2024-03-13, OH1260",
    "period": "March 13, 2024",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 2000,
    "amountLabel": "$2,000",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2024-03-13"
  },
  {
    "id": "filing-sean-mentel-bankston-fund-2024-06-13",
    "source": "sean-mentel",
    "target": "bankston-fund",
    "type": "money",
    "label": "$1,000 campaign contribution",
    "evidence": "Friends for Bankston reported a $1,000 contribution from Sean Mentel on June 13, 2024.",
    "sourceIds": [
      "inv-filing-5513"
    ],
    "locator": "31A, p. 3, Sean Mentel, 2024-06-13",
    "period": "June 13, 2024",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 1000,
    "amountLabel": "$1,000",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2024-06-13"
  },
  {
    "id": "filing-sean-mentel-hardin-fund-2024-08-07",
    "source": "sean-mentel",
    "target": "hardin-fund",
    "type": "money",
    "label": "$1,000 campaign contribution",
    "evidence": "Hardin campaign reported a $1,000 contribution from Sean Mentel on August 7, 2024. The filing assigns the receipt to the August 17, 2024 event.",
    "sourceIds": [
      "inv-filing-5970"
    ],
    "locator": "31E, p. 2, Sean Mentel, 2024-08-07",
    "period": "August 7, 2024",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 1000,
    "amountLabel": "$1,000",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2024-08-07"
  },
  {
    "id": "filing-pizzuti-pac-hardin-fund-2024-08-16",
    "source": "pizzuti-pac",
    "target": "hardin-fund",
    "type": "money",
    "label": "$2,500 campaign contribution",
    "evidence": "Hardin campaign reported a $2,500 contribution from Pizzuti PAC on August 16, 2024.",
    "sourceIds": [
      "inv-filing-5969"
    ],
    "locator": "31A, p. 8, Pizzuti PAC, 2024-08-16, OH1260",
    "period": "August 16, 2024",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 2500,
    "amountLabel": "$2,500",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2024-08-16"
  },
  {
    "id": "filing-sean-mentel-day-achauer-fund-2024-09-17",
    "source": "sean-mentel",
    "target": "day-achauer-fund",
    "type": "money",
    "label": "$500 campaign contribution",
    "evidence": "Nancy Day-Achauer for Columbus reported a $500 contribution from Sean Mentel on September 17, 2024. The filing assigns the receipt to the September 19, 2024 event.",
    "sourceIds": [
      "inv-filing-5554"
    ],
    "locator": "31E, p. 1, Sean Mentel, 2024-09-17",
    "period": "September 17, 2024",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 500,
    "amountLabel": "$500",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2024-09-17"
  },
  {
    "id": "filing-sean-mentel-remy-fund-2024-11-04",
    "source": "sean-mentel",
    "target": "remy-fund",
    "type": "money",
    "label": "$500 campaign contribution",
    "evidence": "Emmanuel Remy for Columbus reported a $500 contribution from Sean Mentel on November 4, 2024.",
    "sourceIds": [
      "inv-filing-5650"
    ],
    "locator": "31A, p. 7, Sean Mentel, 2024-11-04",
    "period": "November 4, 2024",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 500,
    "amountLabel": "$500",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2024-11-04"
  },
  {
    "id": "filing-sean-mentel-ginther-fund-2024-12-16",
    "source": "sean-mentel",
    "target": "ginther-fund",
    "type": "money",
    "label": "$5,000 campaign contribution",
    "evidence": "Friends for Ginther reported a $5,000 contribution from Sean Mentel on December 16, 2024.",
    "sourceIds": [
      "inv-filing-5635"
    ],
    "locator": "31A, p. 3, Sean Mentel, 2024-12-16",
    "period": "December 16, 2024",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 5000,
    "amountLabel": "$5,000",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2024-12-16"
  },
  {
    "id": "filing-sean-mentel-dorans-fund-2025-01-15",
    "source": "sean-mentel",
    "target": "dorans-fund",
    "type": "money",
    "label": "$500 campaign contribution",
    "evidence": "Friends of Rob Dorans reported a $500 contribution from Sean Mentel on January 15, 2025.",
    "sourceIds": [
      "inv-filing-6448"
    ],
    "locator": "31A, p. 1, Sean Mentel, 2025-01-15",
    "period": "January 15, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 500,
    "amountLabel": "$500",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2025-01-15"
  },
  {
    "id": "filing-aecom-pac-hardin-fund-2025-04-09",
    "source": "aecom-pac",
    "target": "hardin-fund",
    "type": "money",
    "label": "$2,500 campaign contribution",
    "evidence": "Hardin campaign reported a $2,500 contribution from AECOM PAC on April 9, 2025.",
    "sourceIds": [
      "inv-filing-6431"
    ],
    "locator": "31A, p. 2, AECOM PAC, 2025-04-09, C00374447",
    "period": "April 9, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 2500,
    "amountLabel": "$2,500",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2025-04-09"
  },
  {
    "id": "filing-sean-mentel-hardin-fund-2025-04-15",
    "source": "sean-mentel",
    "target": "hardin-fund",
    "type": "money",
    "label": "$500 campaign contribution",
    "evidence": "Hardin campaign reported a $500 contribution from Sean Mentel on April 15, 2025.",
    "sourceIds": [
      "inv-filing-6432"
    ],
    "locator": "31E, p. 2, Sean Mentel, 2025-04-15",
    "period": "April 15, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 500,
    "amountLabel": "$500",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2025-04-15"
  },
  {
    "id": "filing-pizzuti-pac-remy-fund-2025-05-27",
    "source": "pizzuti-pac",
    "target": "remy-fund",
    "type": "money",
    "label": "$500 campaign contribution",
    "evidence": "Emmanuel Remy for Columbus reported a $500 contribution from Pizzuti PAC on May 27, 2025.",
    "sourceIds": [
      "inv-filing-6040"
    ],
    "locator": "31A, p. 1, Pizzuti PAC, 2025-05-27, OH1260",
    "period": "May 27, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 500,
    "amountLabel": "$500",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2025-05-27"
  },
  {
    "id": "filing-dlz-pac-ginther-fund-2025-06-02",
    "source": "dlz-pac",
    "target": "ginther-fund",
    "type": "money",
    "label": "$5,000 campaign contribution",
    "evidence": "Friends for Ginther reported a $5,000 contribution from DLZ Corp Infrastructure Advocacy PAC on June 2, 2025. The filing assigns the receipt to the June 5, 2025 event.",
    "sourceIds": [
      "inv-filing-6092"
    ],
    "locator": "31E, p. 1, DLZ Corp Infrastructure Advocacy PAC, 2025-06-02, CP1884",
    "period": "June 2, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 5000,
    "amountLabel": "$5,000",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2025-06-02"
  },
  {
    "id": "filing-sean-mentel-ginther-fund-2025-06-04",
    "source": "sean-mentel",
    "target": "ginther-fund",
    "type": "money",
    "label": "$3,400 campaign contribution",
    "evidence": "Friends for Ginther reported a $3,400 contribution from Sean Mentel on June 4, 2025. The filing assigns the receipt to the June 5, 2025 event.",
    "sourceIds": [
      "inv-filing-6092"
    ],
    "locator": "31E, p. 2, Sean Mentel, 2025-06-04",
    "period": "June 4, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 3400,
    "amountLabel": "$3,400",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2025-06-04"
  },
  {
    "id": "filing-matthew-roberts-ginther-fund-2025-06-04",
    "source": "matthew-roberts",
    "target": "ginther-fund",
    "type": "money",
    "label": "$3,300 campaign contribution",
    "evidence": "Friends for Ginther reported a $3,300 contribution from Matthew Roberts on June 4, 2025. The filing assigns the receipt to the June 5, 2025 event.",
    "sourceIds": [
      "inv-filing-6092"
    ],
    "locator": "31E, p. 2, Matthew Roberts, 2025-06-04",
    "period": "June 4, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 3300,
    "amountLabel": "$3,300",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2025-06-04"
  },
  {
    "id": "filing-todd-yaross-ginther-fund-2025-06-05",
    "source": "todd-yaross",
    "target": "ginther-fund",
    "type": "money",
    "label": "$3,449.91 campaign contribution",
    "evidence": "Friends for Ginther reported a $3,449.91 contribution from Todd Yaross on June 5, 2025.",
    "sourceIds": [
      "inv-filing-6092"
    ],
    "locator": "31E, p. 2, Todd Yaross, 2025-06-05",
    "period": "June 5, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 3449.91,
    "amountLabel": "$3,449.91",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2025-06-05"
  },
  {
    "id": "filing-ryan-crossley-ginther-fund-2025-06-05",
    "source": "ryan-crossley",
    "target": "ginther-fund",
    "type": "money",
    "label": "$3,300 campaign contribution",
    "evidence": "Friends for Ginther reported a $3,300 contribution from Ryan Crossley on June 5, 2025.",
    "sourceIds": [
      "inv-filing-6092"
    ],
    "locator": "31E, p. 2, Ryan Crossley, 2025-06-05",
    "period": "June 5, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 3300,
    "amountLabel": "$3,300",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2025-06-05"
  },
  {
    "id": "filing-brian-kooperman-ginther-fund-2025-06-12",
    "source": "brian-kooperman",
    "target": "ginther-fund",
    "type": "money",
    "label": "$3,300 campaign contribution",
    "evidence": "Friends for Ginther reported a $3,300 contribution from Brian Kooperman on June 12, 2025. The filing assigns the receipt to the June 5, 2025 event.",
    "sourceIds": [
      "inv-filing-6092"
    ],
    "locator": "31E, p. 7, Brian Kooperman, 2025-06-12",
    "period": "June 12, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 3300,
    "amountLabel": "$3,300",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2025-06-12"
  },
  {
    "id": "filing-sean-mentel-bankston-fund-2025-07-01",
    "source": "sean-mentel",
    "target": "bankston-fund",
    "type": "money",
    "label": "$1,000 campaign contribution",
    "evidence": "Friends for Bankston reported a $1,000 contribution from Sean Mentel on July 1, 2025.",
    "sourceIds": [
      "inv-filing-6570"
    ],
    "locator": "31A, p. 1, Sean Mentel, 2025-07-01",
    "period": "July 1, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 1000,
    "amountLabel": "$1,000",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2025-07-01"
  },
  {
    "id": "filing-aecom-pac-ginther-fund-2025-07-01",
    "source": "aecom-pac",
    "target": "ginther-fund",
    "type": "money",
    "label": "$2,500 campaign contribution",
    "evidence": "Friends for Ginther reported a $2,500 contribution from AECOM PAC on July 1, 2025. The filing assigns the receipt to the June 5, 2025 event.",
    "sourceIds": [
      "inv-filing-6378"
    ],
    "locator": "31E, p. 1, AECOM PAC, 2025-07-01, C00374447",
    "period": "July 1, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 2500,
    "amountLabel": "$2,500",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2025-07-01"
  },
  {
    "id": "filing-ck-construction-opportunity-city-pac-2025-09-22",
    "source": "ck-construction",
    "target": "opportunity-city-pac",
    "type": "money",
    "label": "$25,000 campaign contribution",
    "evidence": "Opportunity City PAC reported a $25,000 contribution from CK Construction Group, Inc. on September 22, 2025.",
    "sourceIds": [
      "inv-filing-6358"
    ],
    "locator": "31A, p. 2, CK Construction Group, Inc., 2025-09-22",
    "period": "September 22, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 25000,
    "amountLabel": "$25,000",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2025-09-22"
  },
  {
    "id": "filing-pizzuti-opportunity-city-pac-2025-10-17",
    "source": "pizzuti",
    "target": "opportunity-city-pac",
    "type": "money",
    "label": "$25,000 campaign contribution",
    "evidence": "Opportunity City PAC reported a $25,000 contribution from The Pizzuti Companies on October 17, 2025.",
    "sourceIds": [
      "inv-filing-6444"
    ],
    "locator": "31A, p. 1, The Pizzuti Companies, 2025-10-17",
    "period": "October 17, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 25000,
    "amountLabel": "$25,000",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2025-10-17"
  },
  {
    "id": "filing-wsp-usa-opportunity-city-pac-2025-10-17",
    "source": "wsp-usa",
    "target": "opportunity-city-pac",
    "type": "money",
    "label": "$20,000 campaign contribution",
    "evidence": "Opportunity City PAC reported a $20,000 contribution from WSP USA Inc on October 17, 2025.",
    "sourceIds": [
      "inv-filing-6444"
    ],
    "locator": "31A, p. 1, WSP USA Inc, 2025-10-17",
    "period": "October 17, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 20000,
    "amountLabel": "$20,000",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2025-10-17"
  },
  {
    "id": "filing-sean-mentel-dorans-fund-2025-10-22",
    "source": "sean-mentel",
    "target": "dorans-fund",
    "type": "money",
    "label": "$500 campaign contribution",
    "evidence": "Friends of Rob Dorans reported a $500 contribution from Sean Mentel on October 22, 2025.",
    "sourceIds": [
      "inv-filing-6484"
    ],
    "locator": "31A, p. 1, Sean Mentel, 2025-10-22",
    "period": "October 22, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 500,
    "amountLabel": "$500",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2025-10-22"
  },
  {
    "id": "filing-sean-mentel-ross-fund-2025-10-22",
    "source": "sean-mentel",
    "target": "ross-fund",
    "type": "money",
    "label": "$500 campaign contribution",
    "evidence": "Tiara Ross for the People reported a $500 contribution from Sean Mentel on October 22, 2025.",
    "sourceIds": [
      "inv-filing-6370"
    ],
    "locator": "31A, p. 2, Sean Mentel, 2025-10-22",
    "period": "October 22, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 500,
    "amountLabel": "$500",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2025-10-22"
  },
  {
    "id": "filing-pizzuti-pac-hardin-fund-2025-10-28",
    "source": "pizzuti-pac",
    "target": "hardin-fund",
    "type": "money",
    "label": "$2,500 campaign contribution",
    "evidence": "Hardin campaign reported a $2,500 contribution from Pizzuti PAC on October 28, 2025. The filing assigns the receipt to the October 22, 2025 event.",
    "sourceIds": [
      "inv-filing-6882"
    ],
    "locator": "31E, p. 3, Pizzuti PAC, 2025-10-28, OH1260",
    "period": "October 28, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 2500,
    "amountLabel": "$2,500",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2025-10-28"
  },
  {
    "id": "filing-moving-central-ohio-opportunity-city-pac-2025-10-31",
    "source": "moving-central-ohio",
    "target": "opportunity-city-pac",
    "type": "money",
    "label": "$25,702.27 campaign contribution",
    "evidence": "Opportunity City PAC reported a $25,702.27 contribution from Moving Central Ohio Forward on October 31, 2025.",
    "sourceIds": [
      "inv-filing-6503"
    ],
    "locator": "31A, p. 1, Moving Central Ohio Forward, 2025-10-31, BI1890",
    "period": "October 31, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 25702.27,
    "amountLabel": "$25,702.27",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2025-10-31"
  },
  {
    "id": "filing-aecom-technology-opportunity-city-pac-2025-11-05",
    "source": "aecom-technology",
    "target": "opportunity-city-pac",
    "type": "money",
    "label": "$10,000 campaign contribution",
    "evidence": "Opportunity City PAC reported a $10,000 contribution from AECOM Technology Corporation on November 5, 2025.",
    "sourceIds": [
      "inv-filing-6503"
    ],
    "locator": "31A, p. 2, AECOM Technology Corporation, 2025-11-05",
    "period": "November 5, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 10000,
    "amountLabel": "$10,000",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2025-11-05"
  },
  {
    "id": "filing-pizzuti-pac-ginther-fund-2025-11-21",
    "source": "pizzuti-pac",
    "target": "ginther-fund",
    "type": "money",
    "label": "$6,615 campaign contribution",
    "evidence": "Friends for Ginther reported a $6,615 contribution from Pizzuti PAC on November 21, 2025. The filing assigns the receipt to the November 20, 2025 event.",
    "sourceIds": [
      "inv-filing-6553"
    ],
    "locator": "31E, p. 3, Pizzuti PAC, 2025-11-21, OH1260",
    "period": "November 21, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 6615,
    "amountLabel": "$6,615",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2025-11-21"
  },
  {
    "id": "filing-aecom-pac-ginther-fund-2025-12-15",
    "source": "aecom-pac",
    "target": "ginther-fund",
    "type": "money",
    "label": "$2,500 campaign contribution",
    "evidence": "Friends for Ginther reported a $2,500 contribution from AECOM PAC on December 15, 2025. The filing assigns the receipt to the November 20, 2025 event.",
    "sourceIds": [
      "inv-filing-6553"
    ],
    "locator": "31E, p. 9, AECOM PAC, 2025-12-15, C00374447",
    "period": "December 15, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 2500,
    "amountLabel": "$2,500",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2025-12-15"
  },
  {
    "id": "filing-sean-mentel-day-achauer-fund-2026-01-13",
    "source": "sean-mentel",
    "target": "day-achauer-fund",
    "type": "money",
    "label": "$500 campaign contribution",
    "evidence": "Nancy Day-Achauer for Columbus reported a $500 contribution from Sean Mentel on January 13, 2026. The filing assigns the receipt to the January 15, 2026 event.",
    "sourceIds": [
      "inv-filing-6713"
    ],
    "locator": "31E, p. 1, Sean Mentel, 2026-01-13",
    "period": "January 13, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 500,
    "amountLabel": "$500",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2026-01-13"
  },
  {
    "id": "filing-aecom-pac-hardin-fund-2026-02-03",
    "source": "aecom-pac",
    "target": "hardin-fund",
    "type": "money",
    "label": "$2,500 campaign contribution",
    "evidence": "Hardin campaign reported a $2,500 contribution from AECOM PAC on February 3, 2026.",
    "sourceIds": [
      "inv-filing-6698"
    ],
    "locator": "31A, p. 1, AECOM PAC, 2026-02-03, C00374447",
    "period": "February 3, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 2500,
    "amountLabel": "$2,500",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2026-02-03"
  },
  {
    "id": "filing-sean-mentel-ginther-fund-2026-04-15",
    "source": "sean-mentel",
    "target": "ginther-fund",
    "type": "money",
    "label": "$3,000 campaign contribution",
    "evidence": "Friends for Ginther reported a $3,000 contribution from Sean Mentel on April 15, 2026.",
    "sourceIds": [
      "inv-filing-6641"
    ],
    "locator": "31A, p. 7, Sean Mentel, 2026-04-15",
    "period": "April 15, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 3000,
    "amountLabel": "$3,000",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2026-04-15"
  },
  {
    "id": "filing-pizzuti-pac-ginther-fund-2026-07-29",
    "source": "pizzuti-pac",
    "target": "ginther-fund",
    "type": "money",
    "label": "$16,615 campaign contribution",
    "evidence": "Friends for Ginther reported a $16,615 contribution from Pizzuti PAC on July 29, 2026.",
    "sourceIds": [
      "inv-filing-6981"
    ],
    "locator": "31A, p. 7, Pizzuti PAC, 2026-07-29, OH1260",
    "period": "July 29, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 16615,
    "amountLabel": "$16,615",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2026-07-29"
  },
  {
    "id": "filing-aecom-pac-ginther-fund-2026-09-08",
    "source": "aecom-pac",
    "target": "ginther-fund",
    "type": "money",
    "label": "$5,000 campaign contribution",
    "evidence": "Friends for Ginther reported a $5,000 contribution from AECOM PAC on September 8, 2026. The filing assigns the receipt to the June 24, 2026 event.",
    "sourceIds": [
      "inv-filing-7009"
    ],
    "locator": "31E, p. 1, AECOM PAC, 2026-09-08, C00374447",
    "period": "September 8, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 5000,
    "amountLabel": "$5,000",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2026-09-08"
  },
  {
    "id": "filing-sean-mentel-ginther-fund-2026-10-08",
    "source": "sean-mentel",
    "target": "ginther-fund",
    "type": "money",
    "label": "$5,000 campaign contribution",
    "evidence": "Friends for Ginther reported a $5,000 contribution from Sean Mentel on October 8, 2026.",
    "sourceIds": [
      "inv-filing-7008"
    ],
    "locator": "31A, p. 9, Sean Mentel, 2026-10-08",
    "period": "October 8, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 5000,
    "amountLabel": "$5,000",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2026-10-08"
  },
  {
    "id": "city-appy142010145",
    "source": "city",
    "target": "axon",
    "type": "money",
    "label": "$4,417,018 cleared · PO575285",
    "evidence": "Columbus issued $4,417,018 to Axon Enterprise on July 24, 2026. The payment cleared August 4, 2026. Two invoices share this one payment. It covers the earlier equipment order and predates the December Axon vote.",
    "sourceIds": [
      "inv-ledger-vendortransactions-2026",
      "inv-ledger-bankcheques-2026",
      "inv-ledger-vendorinvoicejournals-2026"
    ],
    "locator": "PO575285 · INUS449679, INUS449700 · voucher APPY142010145 · register row 5638250420",
    "period": "August 4, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "amount": 4417018,
    "amountLabel": "$4,417,018",
    "unit": "USD cleared vendor payment",
    "moneyKind": "paid",
    "eventDay": "2026-08-04",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "city-appy141972452",
    "source": "city",
    "target": "flock",
    "type": "money",
    "label": "$114,000 cleared · PO483191",
    "evidence": "Columbus issued $114,000 to Flock Safety on May 1, 2026. The payment cleared May 8, 2026. This is one of two cleared payments against the $228,000 lease authorization. Together they total $135,937.",
    "sourceIds": [
      "inv-ledger-vendortransactions-2026",
      "inv-ledger-bankcheques-2026",
      "inv-ledger-vendorinvoicejournals-2026"
    ],
    "locator": "PO483191 · INV-88264 · voucher APPY141972452 · register row 5638228532",
    "period": "May 8, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "amount": 114000,
    "amountLabel": "$114,000",
    "unit": "USD cleared vendor payment",
    "moneyKind": "paid",
    "eventDay": "2026-05-08",
    "reportId": "flock-emergency"
  },
  {
    "id": "city-appy142077686",
    "source": "city",
    "target": "flock",
    "type": "money",
    "label": "$21,937 cleared · PO483191",
    "evidence": "Columbus issued $21,937 to Flock Safety on November 25, 2026. The payment cleared December 2, 2026. This is one of two cleared payments against the $228,000 lease authorization. Together they total $135,937.",
    "sourceIds": [
      "inv-ledger-vendortransactions-2026",
      "inv-ledger-bankcheques-2026",
      "inv-ledger-vendorinvoicejournals-2026"
    ],
    "locator": "PO483191 · INV105400 · voucher APPY142077686 · register row 5638282499",
    "period": "December 2, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "amount": 21937,
    "amountLabel": "$21,937",
    "unit": "USD cleared vendor payment",
    "moneyKind": "paid",
    "eventDay": "2026-12-02",
    "reportId": "flock-emergency"
  },
  {
    "id": "city-appy141635274",
    "source": "city",
    "target": "insight-public-sector",
    "type": "money",
    "label": "$244,800 cleared · PO418802",
    "evidence": "Columbus issued $244,800 to Insight Public Sector on November 20, 2024. The payment cleared November 26, 2024. Insight supplied the first Flock order. The city recorded $204,800 for the lease and $40,000 for implementation.",
    "sourceIds": [
      "inv-ledger-vendortransactions-2024",
      "inv-ledger-bankcheques-2024",
      "inv-ledger-vendorinvoicejournals-2024",
      "inv-ledger-purchaseorderlinesexpanded-2023"
    ],
    "locator": "PO418802 · 1101218226 · voucher APPY141635274 · register row 5638079293",
    "period": "November 26, 2024",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "amount": 244800,
    "amountLabel": "$244,800",
    "unit": "USD cleared vendor payment",
    "moneyKind": "paid",
    "eventDay": "2024-11-26",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "axon-paid-2022",
    "source": "city",
    "target": "axon",
    "type": "money",
    "label": "2022 · $2,238,621.19 cleared",
    "evidence": "The city issued 5 payments to Axon in 2022 totaling $2,238,621.19. The vendor account covers all products. We matched each payment to a cleared warrant.",
    "sourceIds": [
      "inv-ledger-vendortransactions-2022",
      "inv-ledger-bankcheques-2022"
    ],
    "locator": "Vendor 038851 · APPY141153727, APPY141160146, APPY141170152, APPY141184234, APPY141203023",
    "period": "October 7, 2022 through December 23, 2022",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "amount": 2238621.19,
    "amountLabel": "$2,238,621.19",
    "unit": "USD cleared payments by issue year",
    "moneyKind": "paid",
    "transactions": [
      {
        "issued": "2022-10-07",
        "cleared": "2022-10-17",
        "usd": "740556.73",
        "voucher": "APPY141153727",
        "payment_row": "5641080240",
        "bank_row": "5637855600"
      },
      {
        "issued": "2022-10-19",
        "cleared": "2022-10-27",
        "usd": "990.00",
        "voucher": "APPY141160146",
        "payment_row": "5641103287",
        "bank_row": "5637858628"
      },
      {
        "issued": "2022-11-04",
        "cleared": "2022-11-16",
        "usd": "1.00",
        "voucher": "APPY141170152",
        "payment_row": "5641138200",
        "bank_row": "5637863873"
      },
      {
        "issued": "2022-11-30",
        "cleared": "2022-12-07",
        "usd": "15960.00",
        "voucher": "APPY141184234",
        "payment_row": "5641183757",
        "bank_row": "5637869872"
      },
      {
        "issued": "2022-12-23",
        "cleared": "2023-01-04",
        "usd": "1481113.46",
        "voucher": "APPY141203023",
        "payment_row": "5641234111",
        "bank_row": "5637877235"
      }
    ],
    "reportId": "columbus-after-flock"
  },
  {
    "id": "axon-paid-2023",
    "source": "city",
    "target": "axon",
    "type": "money",
    "label": "2023 · $7,330,618.33 cleared",
    "evidence": "The city issued 5 payments to Axon in 2023 totaling $7,330,618.33. The vendor account covers all products. We matched each payment to a cleared warrant.",
    "sourceIds": [
      "inv-ledger-vendortransactions-2023",
      "inv-ledger-bankcheques-2023"
    ],
    "locator": "Vendor 038851 · APPY141291270, APPY141349914, APPY141353207, APPY141358232, APPY141365598",
    "period": "May 30, 2023 through September 14, 2023",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "amount": 7330618.33,
    "amountLabel": "$7,330,618.33",
    "unit": "USD cleared payments by issue year",
    "moneyKind": "paid",
    "transactions": [
      {
        "issued": "2023-05-30",
        "cleared": "2023-06-08",
        "usd": "3554672.32",
        "voucher": "APPY141291270",
        "payment_row": "5641490669",
        "bank_row": "5637914865"
      },
      {
        "issued": "2023-08-21",
        "cleared": "2023-08-30",
        "usd": "1515.81",
        "voucher": "APPY141349914",
        "payment_row": "5641655400",
        "bank_row": "5637945621"
      },
      {
        "issued": "2023-08-25",
        "cleared": "2023-09-07",
        "usd": "2736.00",
        "voucher": "APPY141353207",
        "payment_row": "5641664820",
        "bank_row": "5637947127"
      },
      {
        "issued": "2023-09-01",
        "cleared": "2023-09-12",
        "usd": "888668.08",
        "voucher": "APPY141358232",
        "payment_row": "5641679693",
        "bank_row": "5637949370"
      },
      {
        "issued": "2023-09-14",
        "cleared": "2023-09-21",
        "usd": "2883026.12",
        "voucher": "APPY141365598",
        "payment_row": "5641700869",
        "bank_row": "5637952310"
      }
    ],
    "reportId": "columbus-after-flock"
  },
  {
    "id": "axon-paid-2024",
    "source": "city",
    "target": "axon",
    "type": "money",
    "label": "2024 · $6,627,747.37 cleared",
    "evidence": "The city issued 9 payments to Axon in 2024 totaling $6,627,747.37. The vendor account covers all products. We matched each payment to a cleared warrant.",
    "sourceIds": [
      "inv-ledger-vendortransactions-2024",
      "inv-ledger-bankcheques-2024"
    ],
    "locator": "Vendor 038851 · APPY141436408, APPY141461733, APPY141478925, APPY141535015, APPY141561952, APPY141607859, APPY141614764, APPY141624127, APPY141649297",
    "period": "January 12, 2024 through December 11, 2024",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "amount": 6627747.37,
    "amountLabel": "$6,627,747.37",
    "unit": "USD cleared payments by issue year",
    "moneyKind": "paid",
    "transactions": [
      {
        "issued": "2024-01-12",
        "cleared": "2024-01-24",
        "usd": "1237086.06",
        "voucher": "APPY141436408",
        "payment_row": "5642021342",
        "bank_row": "5637984084"
      },
      {
        "issued": "2024-02-23",
        "cleared": "2024-03-05",
        "usd": "16069.81",
        "voucher": "APPY141461733",
        "payment_row": "5642153945",
        "bank_row": "5637993629"
      },
      {
        "issued": "2024-03-21",
        "cleared": "2024-04-03",
        "usd": "1762913.94",
        "voucher": "APPY141478925",
        "payment_row": "5642228461",
        "bank_row": "5638000394"
      },
      {
        "issued": "2024-06-07",
        "cleared": "2024-06-18",
        "usd": "375.00",
        "voucher": "APPY141535015",
        "payment_row": "5642473124",
        "bank_row": "5638025634"
      },
      {
        "issued": "2024-07-22",
        "cleared": "2024-08-01",
        "usd": "10767.80",
        "voucher": "APPY141561952",
        "payment_row": "5642702205",
        "bank_row": "5638040130"
      },
      {
        "issued": "2024-10-09",
        "cleared": "2024-10-17",
        "usd": "24000.00",
        "voucher": "APPY141607859",
        "payment_row": "5642914718",
        "bank_row": "5638063365"
      },
      {
        "issued": "2024-10-18",
        "cleared": "2024-10-30",
        "usd": "2883134.16",
        "voucher": "APPY141614764",
        "payment_row": "5642946190",
        "bank_row": "5638065987"
      },
      {
        "issued": "2024-11-01",
        "cleared": "2024-11-13",
        "usd": "398862.00",
        "voucher": "APPY141624127",
        "payment_row": "5642991543",
        "bank_row": "5638073425"
      },
      {
        "issued": "2024-12-11",
        "cleared": "2024-12-24",
        "usd": "294538.60",
        "voucher": "APPY141649297",
        "payment_row": "5643103413",
        "bank_row": "5638084736"
      }
    ],
    "reportId": "columbus-after-flock"
  },
  {
    "id": "axon-paid-2025",
    "source": "city",
    "target": "axon",
    "type": "money",
    "label": "2025 · $5,338,919.17 cleared",
    "evidence": "The city issued 10 payments to Axon in 2025 totaling $5,338,919.17. The vendor account covers all products. We matched each payment to a cleared warrant.",
    "sourceIds": [
      "inv-ledger-vendortransactions-2025",
      "inv-ledger-bankcheques-2025"
    ],
    "locator": "Vendor 038851 · APPY141677262, APPY141719729, APPY141730112, APPY141745033, APPY141785299, APPY141806316, APPY141849015, APPY141852728, APPY141883979, APPY141888871",
    "period": "February 3, 2025 through December 19, 2025",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "amount": 5338919.17,
    "amountLabel": "$5,338,919.17",
    "unit": "USD cleared payments by issue year",
    "moneyKind": "paid",
    "transactions": [
      {
        "issued": "2025-02-03",
        "cleared": "2025-02-12",
        "usd": "445315.62",
        "voucher": "APPY141677262",
        "payment_row": "5643229289",
        "bank_row": "5638099364"
      },
      {
        "issued": "2025-04-02",
        "cleared": "2025-04-10",
        "usd": "243.31",
        "voucher": "APPY141719729",
        "payment_row": "5643420140",
        "bank_row": "5638118882"
      },
      {
        "issued": "2025-04-14",
        "cleared": "2025-04-23",
        "usd": "16886.41",
        "voucher": "APPY141730112",
        "payment_row": "5643463944",
        "bank_row": "5638124135"
      },
      {
        "issued": "2025-05-02",
        "cleared": "2025-05-14",
        "usd": "69133.14",
        "voucher": "APPY141745033",
        "payment_row": "5643525257",
        "bank_row": "5638130870"
      },
      {
        "issued": "2025-07-07",
        "cleared": "2025-07-15",
        "usd": "194879.20",
        "voucher": "APPY141785299",
        "payment_row": "5643703738",
        "bank_row": "5638148889"
      },
      {
        "issued": "2025-08-11",
        "cleared": "2025-08-19",
        "usd": "4358686.52",
        "voucher": "APPY141806316",
        "payment_row": "5643797952",
        "bank_row": "5638160137"
      },
      {
        "issued": "2025-10-17",
        "cleared": "2025-10-27",
        "usd": "58331.46",
        "voucher": "APPY141849015",
        "payment_row": "5644005149",
        "bank_row": "5638176989"
      },
      {
        "issued": "2025-10-22",
        "cleared": "2025-10-31",
        "usd": "172000.00",
        "voucher": "APPY141852728",
        "payment_row": "5644018574",
        "bank_row": "5638177934"
      },
      {
        "issued": "2025-12-12",
        "cleared": "2025-12-26",
        "usd": "17381.11",
        "voucher": "APPY141883979",
        "payment_row": "5644160075",
        "bank_row": "5638190639"
      },
      {
        "issued": "2025-12-19",
        "cleared": "2025-12-29",
        "usd": "6062.40",
        "voucher": "APPY141888871",
        "payment_row": "5644186194",
        "bank_row": "5638193907"
      }
    ],
    "reportId": "columbus-after-flock"
  },
  {
    "id": "axon-paid-2026",
    "source": "city",
    "target": "axon",
    "type": "money",
    "label": "2026 · $91,672 cleared",
    "evidence": "Beyond the $4,417,018 equipment payment, 5 other cleared payments to Axon totaled $91,672 in this extract. The vendor account covers all products. We matched each payment to a cleared warrant.",
    "sourceIds": [
      "inv-ledger-vendortransactions-2026",
      "inv-ledger-bankcheques-2026"
    ],
    "locator": "Vendor 038851 · APPY141931227, APPY141937782, APPY141959220, APPY142064362, APPY142071593",
    "period": "March 16, 2026 through November 13, 2026",
    "caseId": "alpr",
    "status": "documented",
    "historical": true,
    "amount": 91672,
    "amountLabel": "$91,672",
    "unit": "USD cleared payments by issue year",
    "moneyKind": "paid",
    "transactions": [
      {
        "issued": "2026-03-16",
        "cleared": "2026-03-25",
        "usd": "48308.00",
        "voucher": "APPY141931227",
        "payment_row": "5644389005",
        "bank_row": "5638213761"
      },
      {
        "issued": "2026-03-25",
        "cleared": "2026-03-31",
        "usd": "1298.00",
        "voucher": "APPY141937782",
        "payment_row": "5644418043",
        "bank_row": "5638217123"
      },
      {
        "issued": "2026-06-10",
        "cleared": "2026-06-18",
        "usd": "816.00",
        "voucher": "APPY141959220",
        "payment_row": "5644680630",
        "bank_row": "5638238441"
      },
      {
        "issued": "2026-10-30",
        "cleared": "2026-11-09",
        "usd": "4410.00",
        "voucher": "APPY142064362",
        "payment_row": "5645237406",
        "bank_row": "5638276365"
      },
      {
        "issued": "2026-11-13",
        "cleared": "2026-11-24",
        "usd": "36840.00",
        "voucher": "APPY142071593",
        "payment_row": "5645282553",
        "bank_row": "5638279353"
      }
    ],
    "reportId": "columbus-after-flock"
  },
  {
    "id": "ledger-aecom-technical-2023-ach",
    "source": "city",
    "target": "aecom-technical",
    "type": "money",
    "label": "$1,231,958.98 · 2023 ACH postings",
    "evidence": "The city’s 2023 ACH postings include $1,231,958.98 for Public Utilities work billed by AECOM Technical Services, Inc.. The match covers 53 invoice entries.",
    "sourceIds": [
      "inv-ledger-vendortransactions-2023",
      "inv-ledger-vendorinvoicejournals-2023"
    ],
    "locator": "Vendor 010897 · APPY141209916, APPY141220025, APPY141230769, APPY141230770 and 40 other vouchers · PO152038, PO160968, PO230064",
    "period": "January 12, 2023 through December 22, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "This city account covers multiple utility projects. The entries do not identify an amount paid under the new lead service line award.",
    "amount": 1231958.98,
    "amountLabel": "$1,231,958.98",
    "unit": "USD invoice portions matched to ACH postings",
    "moneyKind": "paid",
    "transactions": [
      {
        "purchase_order": "PO230064",
        "invoice": "2000705582",
        "invoice_usd": "10401.84",
        "invoice_header": "5640398773",
        "payment_voucher": "APPY141209916",
        "payment_date": "2023-01-12",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO160968",
        "invoice": "2000705631",
        "invoice_usd": "18961.73",
        "invoice_header": "5640398825",
        "payment_voucher": "APPY141209916",
        "payment_date": "2023-01-12",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO152038",
        "invoice": "16-553-2000705355",
        "invoice_usd": "46823.43",
        "invoice_header": "5640429474",
        "payment_voucher": "APPY141220025",
        "payment_date": "2023-01-30",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO230064",
        "invoice": "2000717423",
        "invoice_usd": "6877.57",
        "invoice_header": "5640451541",
        "payment_voucher": "APPY141230769",
        "payment_date": "2023-02-16",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO302815",
        "invoice": "39-2000717569",
        "invoice_usd": "1717.77",
        "invoice_header": "5640470166",
        "payment_voucher": "APPY141230770",
        "payment_date": "2023-02-16",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO152038",
        "invoice": "17-553-2000715258",
        "invoice_usd": "30414.05",
        "invoice_header": "5640473491",
        "payment_voucher": "APPY141236506",
        "payment_date": "2023-02-28",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO324991",
        "invoice": "2000727585",
        "invoice_usd": "4970.53",
        "invoice_header": "5640509535",
        "payment_voucher": "APPY141243868",
        "payment_date": "2023-03-15",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO160968",
        "invoice": "2000727593",
        "invoice_usd": "38164.35",
        "invoice_header": "5640501614",
        "payment_voucher": "APPY141249613",
        "payment_date": "2023-03-23",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO160968",
        "invoice": "2000737662",
        "invoice_usd": "16535.50",
        "invoice_header": "5640542258",
        "payment_voucher": "APPY141252889",
        "payment_date": "2023-03-30",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO152038",
        "invoice": "18-553-2000726902",
        "invoice_usd": "28996.40",
        "invoice_header": "5640547943",
        "payment_voucher": "APPY141254548",
        "payment_date": "2023-03-31",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO302815",
        "invoice": "40-2000727641",
        "invoice_usd": "1134.73",
        "invoice_header": "5640546110",
        "payment_voucher": "APPY141256351",
        "payment_date": "2023-04-04",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO302815",
        "invoice": "10-2000738511",
        "invoice_usd": "330.60",
        "invoice_header": "5640559167",
        "payment_voucher": "APPY141259589",
        "payment_date": "2023-04-10",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO152038",
        "invoice": "19-553-2000737078",
        "invoice_usd": "24658.33",
        "invoice_header": "5640577407",
        "payment_voucher": "APPY141269033",
        "payment_date": "2023-04-24",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO160968",
        "invoice": "2000750683",
        "invoice_usd": "40606.54",
        "invoice_header": "5640603383",
        "payment_voucher": "APPY141279267",
        "payment_date": "2023-05-09",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO230064",
        "invoice": "2000750714",
        "invoice_usd": "16589.85",
        "invoice_header": "5640611949",
        "payment_voucher": "APPY141282856",
        "payment_date": "2023-05-15",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO369398",
        "invoice": "1-2000737427",
        "invoice_usd": "3080.85",
        "invoice_header": "5640609806",
        "payment_voucher": "APPY141282856",
        "payment_date": "2023-05-15",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO303737",
        "invoice": "25-2000743401-Final",
        "invoice_usd": "1159.83",
        "invoice_header": "5640609804",
        "payment_voucher": "APPY141282856",
        "payment_date": "2023-05-15",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO369398",
        "invoice": "2-2000748813",
        "invoice_usd": "10291.89",
        "invoice_header": "5640616769",
        "payment_voucher": "APPY141285353",
        "payment_date": "2023-05-19",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO152038",
        "invoice": "20-553-2000746742",
        "invoice_usd": "33599.62",
        "invoice_header": "5640620826",
        "payment_voucher": "APPY141285353",
        "payment_date": "2023-05-19",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO302815",
        "invoice": "2000753540",
        "invoice_usd": "4223.94",
        "invoice_header": "5640625905",
        "payment_voucher": "APPY141290304",
        "payment_date": "2023-05-26",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO160968",
        "invoice": "2000762236",
        "invoice_usd": "46303.67",
        "invoice_header": "5640648412",
        "payment_voucher": "APPY141296018",
        "payment_date": "2023-06-07",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO368937",
        "invoice": "1-2000760787",
        "invoice_usd": "33235.07",
        "invoice_header": "5640648246",
        "payment_voucher": "APPY141297581",
        "payment_date": "2023-06-09",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO324991",
        "invoice": "2000761991",
        "invoice_usd": "8347.88",
        "invoice_header": "5640658150",
        "payment_voucher": "APPY141303748",
        "payment_date": "2023-06-16",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO152038",
        "invoice": "21-553-2000759370",
        "invoice_usd": "5983.63",
        "invoice_header": "5640667424",
        "payment_voucher": "APPY141307514",
        "payment_date": "2023-06-26",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO369398",
        "invoice": "3-2000760790",
        "invoice_usd": "36882.41",
        "invoice_header": "5640667422",
        "payment_voucher": "APPY141307514",
        "payment_date": "2023-06-26",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO302815",
        "invoice": "2000761452",
        "invoice_usd": "3829.71",
        "invoice_header": "5640673934",
        "payment_voucher": "APPY141307515",
        "payment_date": "2023-06-26",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO160968",
        "invoice": "2000773355",
        "invoice_usd": "83244.57",
        "invoice_header": "5640678852",
        "payment_voucher": "APPY141314223",
        "payment_date": "2023-07-05",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO368937",
        "invoice": "2-2000771775",
        "invoice_usd": "27399.84",
        "invoice_header": "5640688768",
        "payment_voucher": "APPY141316075",
        "payment_date": "2023-07-10",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO369398",
        "invoice": "4-2000770666",
        "invoice_usd": "20966.89",
        "invoice_header": "5640709500",
        "payment_voucher": "APPY141326053",
        "payment_date": "2023-07-19",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO302815",
        "invoice": "2000775511",
        "invoice_usd": "16243.25",
        "invoice_header": "5640713596",
        "payment_voucher": "APPY141329097",
        "payment_date": "2023-07-25",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO296105",
        "invoice": "22-553-2000771885",
        "invoice_usd": "4917.17",
        "invoice_header": "5640706059",
        "payment_voucher": "APPY141329278",
        "payment_date": "2023-07-26",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO160968",
        "invoice": "2000785579",
        "invoice_usd": "105572.77",
        "invoice_header": "5640742187",
        "payment_voucher": "APPY141341933",
        "payment_date": "2023-08-11",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO368937",
        "invoice": "3-2000784616",
        "invoice_usd": "17257.38",
        "invoice_header": "5640742562",
        "payment_voucher": "APPY141345015",
        "payment_date": "2023-08-14",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO302815",
        "invoice": "14-2000785109",
        "invoice_usd": "56673.55",
        "invoice_header": "5640758915",
        "payment_voucher": "APPY141349735",
        "payment_date": "2023-08-21",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO296105",
        "invoice": "23-553-2000785572",
        "invoice_usd": "4127.98",
        "invoice_header": "5640761202",
        "payment_voucher": "APPY141352914",
        "payment_date": "2023-08-24",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO369398",
        "invoice": "5-2000782925",
        "invoice_usd": "41109.40",
        "invoice_header": "5640776285",
        "payment_voucher": "APPY141357795",
        "payment_date": "2023-08-31",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO368937",
        "invoice": "4-2000794950",
        "invoice_usd": "9713.88",
        "invoice_header": "5640779980",
        "payment_voucher": "APPY141361312",
        "payment_date": "2023-09-11",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO160968",
        "invoice": "2000796889",
        "invoice_usd": "58309.11",
        "invoice_header": "5640780031",
        "payment_voucher": "APPY141361312",
        "payment_date": "2023-09-11",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO246831",
        "invoice": "56-535-2000785552",
        "invoice_usd": "63651.80",
        "invoice_header": "5640788201",
        "payment_voucher": "APPY141363362",
        "payment_date": "2023-09-13",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO302815",
        "invoice": "15-2000797284",
        "invoice_usd": "11781.84",
        "invoice_header": "5640823681",
        "payment_voucher": "APPY141376267",
        "payment_date": "2023-10-02",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO302815",
        "invoice": "16-2000806124",
        "invoice_usd": "4269.64",
        "invoice_header": "5640823685",
        "payment_voucher": "APPY141376267",
        "payment_date": "2023-10-02",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO324991",
        "invoice": "2000806596",
        "invoice_usd": "10385.50",
        "invoice_header": "5640833445",
        "payment_voucher": "APPY141378639",
        "payment_date": "2023-10-05",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO160968",
        "invoice": "2000806788",
        "invoice_usd": "48941.31",
        "invoice_header": "5640822697",
        "payment_voucher": "APPY141378639",
        "payment_date": "2023-10-05",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO369398",
        "invoice": "6-2000797055",
        "invoice_usd": "52395.54",
        "invoice_header": "5640845078",
        "payment_voucher": "APPY141383756",
        "payment_date": "2023-10-13",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO369398",
        "invoice": "7-2000803887",
        "invoice_usd": "13521.75",
        "invoice_header": "5640861481",
        "payment_voucher": "APPY141391067",
        "payment_date": "2023-10-24",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO368937",
        "invoice": "5-2000818166",
        "invoice_usd": "32132.41",
        "invoice_header": "5640878257",
        "payment_voucher": "APPY141401292",
        "payment_date": "2023-11-13",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO160968",
        "invoice": "2000818576",
        "invoice_usd": "30041.25",
        "invoice_header": "5640883821",
        "payment_voucher": "APPY141407825",
        "payment_date": "2023-11-20",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO230064",
        "invoice": "2000825912",
        "invoice_usd": "5418.69",
        "invoice_header": "5640903118",
        "payment_voucher": "APPY141408526",
        "payment_date": "2023-11-22",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO324991",
        "invoice": "2000829018",
        "invoice_usd": "12818.04",
        "invoice_header": "5640912527",
        "payment_voucher": "APPY141414970",
        "payment_date": "2023-12-04",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO160968",
        "invoice": "2000828737",
        "invoice_usd": "10169.27",
        "invoice_header": "5640914076",
        "payment_voucher": "APPY141414970",
        "payment_date": "2023-12-04",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO368937",
        "invoice": "6-2000828343",
        "invoice_usd": "6004.98",
        "invoice_header": "5640915158",
        "payment_voucher": "APPY141416698",
        "payment_date": "2023-12-07",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO302815",
        "invoice": "17-2000820446",
        "invoice_usd": "10073.45",
        "invoice_header": "5640936029",
        "payment_voucher": "APPY141423807",
        "payment_date": "2023-12-18",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO302815",
        "invoice": "18-2000829915",
        "invoice_usd": "696.00",
        "invoice_header": "5640947693",
        "payment_voucher": "APPY141426350",
        "payment_date": "2023-12-22",
        "status": "ACH posted",
        "cleared_date": ""
      }
    ]
  },
  {
    "id": "ledger-aecom-technical-2023-cleared",
    "source": "city",
    "target": "aecom-technical",
    "type": "money",
    "label": "$105,669.27 · 2023 cleared checks",
    "evidence": "The city’s 2023 cleared checks include $105,669.27 for Public Utilities work billed by AECOM Technical Services, Inc.. The match covers 7 invoice entries.",
    "sourceIds": [
      "inv-ledger-vendortransactions-2023",
      "inv-ledger-vendorinvoicejournals-2023",
      "inv-ledger-bankcheques-2023"
    ],
    "locator": "Vendor 010897 · APPY141231056, APPY141246034, APPY141260462, APPY141264261 and 1 other vouchers · PO051374, PO160968, PO230064",
    "period": "February 17, 2023 through December 6, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "This city account covers multiple utility projects. The entries do not identify an amount paid under the new lead service line award.",
    "amount": 105669.27,
    "amountLabel": "$105,669.27",
    "unit": "USD invoice portions matched to cleared checks",
    "moneyKind": "paid",
    "transactions": [
      {
        "purchase_order": "PO051374",
        "invoice": "26-2000689280",
        "invoice_usd": "17978.52",
        "invoice_header": "5640465955",
        "payment_voucher": "APPY141231056",
        "payment_date": "2023-02-17",
        "status": "Cleared",
        "cleared_date": "2023-02-27"
      },
      {
        "purchase_order": "PO324991",
        "invoice": "2000719031-1",
        "invoice_usd": "33109.50",
        "invoice_header": "5640470543",
        "payment_voucher": "APPY141231056",
        "payment_date": "2023-02-17",
        "status": "Cleared",
        "cleared_date": "2023-02-27"
      },
      {
        "purchase_order": "PO160968",
        "invoice": "2000717459",
        "invoice_usd": "17982.54",
        "invoice_header": "5640455103",
        "payment_voucher": "APPY141231056",
        "payment_date": "2023-02-17",
        "status": "Cleared",
        "cleared_date": "2023-02-27"
      },
      {
        "purchase_order": "PO230064",
        "invoice": "2000727544",
        "invoice_usd": "6396.72",
        "invoice_header": "5640501611",
        "payment_voucher": "APPY141246034",
        "payment_date": "2023-03-17",
        "status": "Cleared",
        "cleared_date": "2023-03-24"
      },
      {
        "purchase_order": "PO051374",
        "invoice": "27-2000718919",
        "invoice_usd": "2910.20",
        "invoice_header": "5640553338",
        "payment_voucher": "APPY141260462",
        "payment_date": "2023-04-12",
        "status": "Cleared",
        "cleared_date": "2023-04-17"
      },
      {
        "purchase_order": "PO230064",
        "invoice": "2000737657",
        "invoice_usd": "20561.17",
        "invoice_header": "5640570713",
        "payment_voucher": "APPY141264261",
        "payment_date": "2023-04-17",
        "status": "Cleared",
        "cleared_date": "2023-04-21"
      },
      {
        "purchase_order": "PO051374",
        "invoice": "28-2000825917",
        "invoice_usd": "6730.62",
        "invoice_header": "5640905080",
        "payment_voucher": "APPY141415836",
        "payment_date": "2023-12-06",
        "status": "Cleared",
        "cleared_date": "2023-12-11"
      }
    ]
  },
  {
    "id": "ledger-pizzuti-short-north-holdings-2023-ach",
    "source": "city",
    "target": "pizzuti-short-north-holdings",
    "type": "money",
    "label": "$1,165,198.09 · 2023 ACH postings",
    "evidence": "The city’s 2023 ACH postings include $1,165,198.09 for Short North reimbursement entries billed by Pizzuti Short North Holdings LLC. The match covers 2 invoice entries.",
    "sourceIds": [
      "inv-ledger-vendortransactions-2023",
      "inv-ledger-vendorinvoicejournals-2023"
    ],
    "locator": "Vendor 021836 · APPY141269909, APPY141383737",
    "period": "April 25, 2023 through October 12, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "These earlier postings exclude the separate $6,360,532.32 payoff.",
    "amount": 1165198.09,
    "amountLabel": "$1,165,198.09",
    "unit": "USD invoice portions matched to ACH postings",
    "moneyKind": "paid",
    "transactions": [
      {
        "purchase_order": "",
        "invoice": "Short North 1st 2023",
        "invoice_usd": "628965.57",
        "invoice_header": "5640583898",
        "payment_voucher": "APPY141269909",
        "payment_date": "2023-04-25",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "",
        "invoice": "SNTIFPIZ2023F",
        "invoice_usd": "536232.52",
        "invoice_header": "5640844627",
        "payment_voucher": "APPY141383737",
        "payment_date": "2023-10-12",
        "status": "ACH posted",
        "cleared_date": ""
      }
    ]
  },
  {
    "id": "ledger-aecom-technical-2024-ach",
    "source": "city",
    "target": "aecom-technical",
    "type": "money",
    "label": "$818,672.65 · 2024 ACH postings",
    "evidence": "The city’s 2024 ACH postings include $818,672.65 for Public Utilities work billed by AECOM Technical Services, Inc.. The match covers 45 invoice entries.",
    "sourceIds": [
      "inv-ledger-vendortransactions-2024",
      "inv-ledger-vendorinvoicejournals-2024"
    ],
    "locator": "Vendor 010897 · APPY141445192, APPY141451662, APPY141456230, APPY141463911 and 22 other vouchers · PO160968, PO296105, PO302815",
    "period": "January 29, 2024 through December 19, 2024",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "This city account covers multiple utility projects. The entries do not identify an amount paid under the new lead service line award.",
    "amount": 818672.65,
    "amountLabel": "$818,672.65",
    "unit": "USD invoice portions matched to ACH postings",
    "moneyKind": "paid",
    "transactions": [
      {
        "purchase_order": "PO324991",
        "invoice": "2000847744",
        "invoice_usd": "31300.83",
        "invoice_header": "5640974987",
        "payment_voucher": "APPY141445192",
        "payment_date": "2024-01-29",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO160968",
        "invoice": "2000849303",
        "invoice_usd": "51117.10",
        "invoice_header": "5640985672",
        "payment_voucher": "APPY141451662",
        "payment_date": "2024-02-07",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO296105",
        "invoice": "24-553-2000834664",
        "invoice_usd": "424.95",
        "invoice_header": "5641001833",
        "payment_voucher": "APPY141456230",
        "payment_date": "2024-02-14",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO395417",
        "invoice": "57-535-2000834662",
        "invoice_usd": "13356.75",
        "invoice_header": "5641005615",
        "payment_voucher": "APPY141456230",
        "payment_date": "2024-02-14",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO369398",
        "invoice": "8-2000817150",
        "invoice_usd": "81798.52",
        "invoice_header": "5641023539",
        "payment_voucher": "APPY141463911",
        "payment_date": "2024-02-26",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO369398",
        "invoice": "9-2000827333",
        "invoice_usd": "50318.09",
        "invoice_header": "5641023541",
        "payment_voucher": "APPY141463911",
        "payment_date": "2024-02-26",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO302815",
        "invoice": "20-2000854109",
        "invoice_usd": "483.60",
        "invoice_header": "5641014441",
        "payment_voucher": "APPY141463911",
        "payment_date": "2024-02-26",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO160968",
        "invoice": "2000865243",
        "invoice_usd": "8140.56",
        "invoice_header": "5641048269",
        "payment_voucher": "APPY141475209",
        "payment_date": "2024-03-15",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO368937",
        "invoice": "7-2000852294",
        "invoice_usd": "15679.62",
        "invoice_header": "5641059333",
        "payment_voucher": "APPY141480511",
        "payment_date": "2024-03-25",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO324991",
        "invoice": "2000869340",
        "invoice_usd": "30723.57",
        "invoice_header": "5641064706",
        "payment_voucher": "APPY141480511",
        "payment_date": "2024-03-25",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO369398",
        "invoice": "10-2000839825",
        "invoice_usd": "26875.84",
        "invoice_header": "5641063029",
        "payment_voucher": "APPY141480511",
        "payment_date": "2024-03-25",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO368937",
        "invoice": "8-2000859159",
        "invoice_usd": "15700.38",
        "invoice_header": "5641059336",
        "payment_voucher": "APPY141480511",
        "payment_date": "2024-03-25",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO302815",
        "invoice": "19-2000842824",
        "invoice_usd": "7953.70",
        "invoice_header": "5641064486",
        "payment_voucher": "APPY141480511",
        "payment_date": "2024-03-25",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO369398",
        "invoice": "11-2000850444",
        "invoice_usd": "25564.70",
        "invoice_header": "5641063032",
        "payment_voucher": "APPY141480511",
        "payment_date": "2024-03-25",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO369398",
        "invoice": "12-2000860766",
        "invoice_usd": "7044.95",
        "invoice_header": "5641063034",
        "payment_voucher": "APPY141480511",
        "payment_date": "2024-03-25",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO160968",
        "invoice": "2000874034",
        "invoice_usd": "9621.96",
        "invoice_header": "5641084282",
        "payment_voucher": "APPY141492572",
        "payment_date": "2024-04-11",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO324991",
        "invoice": "2000885340",
        "invoice_usd": "5529.39",
        "invoice_header": "5641129739",
        "payment_voucher": "APPY141513406",
        "payment_date": "2024-05-09",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO160968",
        "invoice": "200088383825",
        "invoice_usd": "4224.42",
        "invoice_header": "5641126668",
        "payment_voucher": "APPY141513406",
        "payment_date": "2024-05-09",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO369398",
        "invoice": "14-2000884629",
        "invoice_usd": "502.80",
        "invoice_header": "5641146088",
        "payment_voucher": "APPY141522975",
        "payment_date": "2024-05-21",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO369398",
        "invoice": "13-2000874075",
        "invoice_usd": "70532.14",
        "invoice_header": "5641146086",
        "payment_voucher": "APPY141522975",
        "payment_date": "2024-05-21",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO160968",
        "invoice": "2000893566",
        "invoice_usd": "13072.86",
        "invoice_header": "5641176994",
        "payment_voucher": "APPY141534295",
        "payment_date": "2024-06-06",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO368937",
        "invoice": "9-2000881019",
        "invoice_usd": "26473.32",
        "invoice_header": "5641188562",
        "payment_voucher": "APPY141540532",
        "payment_date": "2024-06-14",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO160968",
        "invoice": "2000904938",
        "invoice_usd": "20632.08",
        "invoice_header": "5641227885",
        "payment_voucher": "APPY141553446",
        "payment_date": "2024-07-05",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO369398",
        "invoice": "15-2000893403",
        "invoice_usd": "22477.62",
        "invoice_header": "5641241964",
        "payment_voucher": "APPY141558512",
        "payment_date": "2024-07-15",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO324991",
        "invoice": "2000907093",
        "invoice_usd": "14364.91",
        "invoice_header": "5641235078",
        "payment_voucher": "APPY141558512",
        "payment_date": "2024-07-15",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO302815",
        "invoice": "20-2000901500",
        "invoice_usd": "2014.37",
        "invoice_header": "5641257613",
        "payment_voucher": "APPY141566994",
        "payment_date": "2024-08-01",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO160968",
        "invoice": "200917268",
        "invoice_usd": "16840.74",
        "invoice_header": "5641260534",
        "payment_voucher": "APPY141568429",
        "payment_date": "2024-08-05",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO324991",
        "invoice": "2000919092",
        "invoice_usd": "6201.73",
        "invoice_header": "5641286911",
        "payment_voucher": "APPY141576012",
        "payment_date": "2024-08-19",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO368937",
        "invoice": "2000902337",
        "invoice_usd": "6005.67",
        "invoice_header": "5641281927",
        "payment_voucher": "APPY141576012",
        "payment_date": "2024-08-19",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO368937",
        "invoice": "2000894057",
        "invoice_usd": "9945.39",
        "invoice_header": "5641295977",
        "payment_voucher": "APPY141581669",
        "payment_date": "2024-08-27",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO160968",
        "invoice": "2000928736",
        "invoice_usd": "21638.76",
        "invoice_header": "5641324139",
        "payment_voucher": "APPY141588502",
        "payment_date": "2024-09-09",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO369398",
        "invoice": "2000910481",
        "invoice_usd": "2791.80",
        "invoice_header": "5641314592",
        "payment_voucher": "APPY141588502",
        "payment_date": "2024-09-09",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO302815",
        "invoice": "22-2000916294",
        "invoice_usd": "5163.33",
        "invoice_header": "5641344715",
        "payment_voucher": "APPY141601663",
        "payment_date": "2024-09-30",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO368937",
        "invoice": "12-2000917274",
        "invoice_usd": "15899.37",
        "invoice_header": "5641377525",
        "payment_voucher": "APPY141611844",
        "payment_date": "2024-10-15",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO160968",
        "invoice": "2000938225",
        "invoice_usd": "7167.51",
        "invoice_header": "5641369937",
        "payment_voucher": "APPY141611844",
        "payment_date": "2024-10-15",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO324991",
        "invoice": "2000944733",
        "invoice_usd": "10412.06",
        "invoice_header": "5641397960",
        "payment_voucher": "APPY141621360",
        "payment_date": "2024-10-28",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO160968",
        "invoice": "2000948916",
        "invoice_usd": "22001.91",
        "invoice_header": "5641413074",
        "payment_voucher": "APPY141624312",
        "payment_date": "2024-11-01",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO368937",
        "invoice": "2000926891",
        "invoice_usd": "8809.53",
        "invoice_header": "5641398705",
        "payment_voucher": "APPY141633991",
        "payment_date": "2024-11-18",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO455185",
        "invoice": "200092400",
        "invoice_usd": "4251.60",
        "invoice_header": "5641463593",
        "payment_voucher": "APPY141645819",
        "payment_date": "2024-12-06",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO455185",
        "invoice": "2000934120",
        "invoice_usd": "78471.65",
        "invoice_header": "5641467629",
        "payment_voucher": "APPY141652402",
        "payment_date": "2024-12-16",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO160968",
        "invoice": "2000959987",
        "invoice_usd": "4491.90",
        "invoice_header": "5641458704",
        "payment_voucher": "APPY141652402",
        "payment_date": "2024-12-16",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO369398",
        "invoice": "200092435",
        "invoice_usd": "1199.26",
        "invoice_header": "5641463595",
        "payment_voucher": "APPY141652402",
        "payment_date": "2024-12-16",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO369398",
        "invoice": "19-2000940409",
        "invoice_usd": "11676.66",
        "invoice_header": "5641485502",
        "payment_voucher": "APPY141655618",
        "payment_date": "2024-12-19",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO455185",
        "invoice": "3-2000940331",
        "invoice_usd": "25563.78",
        "invoice_header": "5641485516",
        "payment_voucher": "APPY141655618",
        "payment_date": "2024-12-19",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO369398",
        "invoice": "18-2000934134",
        "invoice_usd": "4210.97",
        "invoice_header": "5641485498",
        "payment_voucher": "APPY141655618",
        "payment_date": "2024-12-19",
        "status": "ACH posted",
        "cleared_date": ""
      }
    ]
  },
  {
    "id": "ledger-aecom-ohio-2024-cleared",
    "source": "city",
    "target": "aecom-ohio",
    "type": "money",
    "label": "$2,879,978.10 · 2024 cleared checks",
    "evidence": "The city’s 2024 cleared checks include $2,879,978.10 for public safety campus work billed by AECOM Services of Ohio Inc.. The match covers 6 invoice entries.",
    "sourceIds": [
      "inv-ledger-vendortransactions-2024",
      "inv-ledger-vendorinvoicejournals-2024",
      "inv-ledger-bankcheques-2024"
    ],
    "locator": "Vendor 034998 · APPY141458482, APPY141478890, APPY141510547, APPY141547653 and 2 other vouchers · PO420234",
    "period": "February 16, 2024 through November 1, 2024",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Amounts reflect the invoice portions tied to this project. A single check can also pay for unrelated work.",
    "amount": 2879978.1,
    "amountLabel": "$2,879,978.10",
    "unit": "USD invoice portions matched to cleared checks",
    "moneyKind": "paid",
    "transactions": [
      {
        "purchase_order": "PO420234",
        "invoice": "2000849586",
        "invoice_usd": "134084.06",
        "invoice_header": "5641011193",
        "payment_voucher": "APPY141458482",
        "payment_date": "2024-02-16",
        "status": "Cleared",
        "cleared_date": "2024-02-26"
      },
      {
        "purchase_order": "PO420234",
        "invoice": "2000864251",
        "invoice_usd": "144222.26",
        "invoice_header": "5641054544",
        "payment_voucher": "APPY141478890",
        "payment_date": "2024-03-21",
        "status": "Cleared",
        "cleared_date": "2024-03-26"
      },
      {
        "purchase_order": "PO420234",
        "invoice": "2000881351",
        "invoice_usd": "268168.14",
        "invoice_header": "5641125660",
        "payment_voucher": "APPY141510547",
        "payment_date": "2024-05-06",
        "status": "Cleared",
        "cleared_date": "2024-05-10"
      },
      {
        "purchase_order": "PO420234",
        "invoice": "2000896804",
        "invoice_usd": "8023.63",
        "invoice_header": "5641207300",
        "payment_voucher": "APPY141547653",
        "payment_date": "2024-06-27",
        "status": "Cleared",
        "cleared_date": "2024-07-03"
      },
      {
        "purchase_order": "PO420234",
        "invoice": "2000918559",
        "invoice_usd": "644624.59",
        "invoice_header": "5641268244",
        "payment_voucher": "APPY141574798",
        "payment_date": "2024-08-16",
        "status": "Cleared",
        "cleared_date": "2024-08-26"
      },
      {
        "purchase_order": "PO420234",
        "invoice": "2000939225",
        "invoice_usd": "1680855.42",
        "invoice_header": "5641401507",
        "payment_voucher": "APPY141624111",
        "payment_date": "2024-11-01",
        "status": "Cleared",
        "cleared_date": "2024-11-08"
      }
    ]
  },
  {
    "id": "ledger-pizzuti-short-north-holdings-2024-ach",
    "source": "city",
    "target": "pizzuti-short-north-holdings",
    "type": "money",
    "label": "$1,317,077.53 · 2024 ACH postings",
    "evidence": "The city’s 2024 ACH postings include $1,317,077.53 for Short North reimbursement entries billed by Pizzuti Short North Holdings LLC. The match covers 2 invoice entries.",
    "sourceIds": [
      "inv-ledger-vendortransactions-2024",
      "inv-ledger-vendorinvoicejournals-2024"
    ],
    "locator": "Vendor 021836 · APPY141510399, APPY141611845",
    "period": "May 6, 2024 through October 15, 2024",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "These earlier postings exclude the separate $6,360,532.32 payoff.",
    "amount": 1317077.53,
    "amountLabel": "$1,317,077.53",
    "unit": "USD invoice portions matched to ACH postings",
    "moneyKind": "paid",
    "transactions": [
      {
        "purchase_order": "",
        "invoice": "SNTIFPIZ24s",
        "invoice_usd": "714791.77",
        "invoice_header": "5641125644",
        "payment_voucher": "APPY141510399",
        "payment_date": "2024-05-06",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "",
        "invoice": "SNTIFPIZ24F",
        "invoice_usd": "602285.76",
        "invoice_header": "5641380190",
        "payment_voucher": "APPY141611845",
        "payment_date": "2024-10-15",
        "status": "ACH posted",
        "cleared_date": ""
      }
    ]
  },
  {
    "id": "ledger-aecom-technical-2024-cleared",
    "source": "city",
    "target": "aecom-technical",
    "type": "money",
    "label": "$42,383.05 · 2024 cleared checks",
    "evidence": "The city’s 2024 cleared checks include $42,383.05 for Public Utilities work billed by AECOM Technical Services, Inc.. The match covers 3 invoice entries.",
    "sourceIds": [
      "inv-ledger-vendortransactions-2024",
      "inv-ledger-vendorinvoicejournals-2024",
      "inv-ledger-bankcheques-2024"
    ],
    "locator": "Vendor 010897 · APPY141513664, APPY141559828, APPY141599338 · PO051374",
    "period": "May 10, 2024 through September 26, 2024",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "This city account covers multiple utility projects. The entries do not identify an amount paid under the new lead service line award.",
    "amount": 42383.05,
    "amountLabel": "$42,383.05",
    "unit": "USD invoice portions matched to cleared checks",
    "moneyKind": "paid",
    "transactions": [
      {
        "purchase_order": "PO051374",
        "invoice": "2000874035",
        "invoice_usd": "25690.30",
        "invoice_header": "5641120534",
        "payment_voucher": "APPY141513664",
        "payment_date": "2024-05-10",
        "status": "Cleared",
        "cleared_date": "2024-05-20"
      },
      {
        "purchase_order": "PO051374",
        "invoice": "30-2000884418",
        "invoice_usd": "8246.35",
        "invoice_header": "5641238046",
        "payment_voucher": "APPY141559828",
        "payment_date": "2024-07-17",
        "status": "Cleared",
        "cleared_date": "2024-07-22"
      },
      {
        "purchase_order": "PO051374",
        "invoice": "2000906542",
        "invoice_usd": "8446.40",
        "invoice_header": "5641340216",
        "payment_voucher": "APPY141599338",
        "payment_date": "2024-09-26",
        "status": "Cleared",
        "cleared_date": "2024-10-01"
      }
    ]
  },
  {
    "id": "ledger-aecom-technical-2025-ach",
    "source": "city",
    "target": "aecom-technical",
    "type": "money",
    "label": "$1,529,717.41 · 2025 ACH postings",
    "evidence": "The city’s 2025 ACH postings include $1,529,717.41 for Public Utilities work billed by AECOM Technical Services, Inc.. The match covers 39 invoice entries.",
    "sourceIds": [
      "inv-ledger-vendortransactions-2025",
      "inv-ledger-vendorinvoicejournals-2025"
    ],
    "locator": "Vendor 010897 · APPY141662903, APPY141678639, APPY141680896, APPY141682506 and 23 other vouchers · PO160968, PO230064, PO302815",
    "period": "January 13, 2025 through December 4, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "This city account covers multiple utility projects. The entries do not identify an amount paid under the new lead service line award.",
    "amount": 1529717.41,
    "amountLabel": "$1,529,717.41",
    "unit": "USD invoice portions matched to ACH postings",
    "moneyKind": "paid",
    "transactions": [
      {
        "purchase_order": "PO368937",
        "invoice": "2000950823",
        "invoice_usd": "3929.22",
        "invoice_header": "5641507212",
        "payment_voucher": "APPY141662903",
        "payment_date": "2025-01-13",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO160968",
        "invoice": "2000970278",
        "invoice_usd": "5964.06",
        "invoice_header": "5641497503",
        "payment_voucher": "APPY141662903",
        "payment_date": "2025-01-13",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO368937",
        "invoice": "2000971032",
        "invoice_usd": "3110.01",
        "invoice_header": "5641510461",
        "payment_voucher": "APPY141662903",
        "payment_date": "2025-01-13",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO368937",
        "invoice": "2000935311",
        "invoice_usd": "12259.72",
        "invoice_header": "5641507208",
        "payment_voucher": "APPY141662903",
        "payment_date": "2025-01-13",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO455185",
        "invoice": "2000967787",
        "invoice_usd": "366444.26",
        "invoice_header": "5641550795",
        "payment_voucher": "APPY141678639",
        "payment_date": "2025-02-05",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO160968",
        "invoice": "2000983267",
        "invoice_usd": "11085.66",
        "invoice_header": "5641556181",
        "payment_voucher": "APPY141680896",
        "payment_date": "2025-02-07",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO455185",
        "invoice": "2000958939",
        "invoice_usd": "47514.46",
        "invoice_header": "5641553967",
        "payment_voucher": "APPY141682506",
        "payment_date": "2025-02-10",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO455185",
        "invoice": "2000952843",
        "invoice_usd": "58757.95",
        "invoice_header": "5641563580",
        "payment_voucher": "APPY141682506",
        "payment_date": "2025-02-10",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO302815",
        "invoice": "2000940984",
        "invoice_usd": "5669.30",
        "invoice_header": "5641575568",
        "payment_voucher": "APPY141686045",
        "payment_date": "2025-02-14",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO368937",
        "invoice": "17-2000985883",
        "invoice_usd": "5741.67",
        "invoice_header": "5641592337",
        "payment_voucher": "APPY141696725",
        "payment_date": "2025-03-03",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO160968",
        "invoice": "2000993457",
        "invoice_usd": "8212.76",
        "invoice_header": "5641604537",
        "payment_voucher": "APPY141699970",
        "payment_date": "2025-03-10",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO455185",
        "invoice": "2000979445",
        "invoice_usd": "105748.06",
        "invoice_header": "5641637708",
        "payment_voucher": "APPY141719504",
        "payment_date": "2025-04-02",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO368937",
        "invoice": "2000998182",
        "invoice_usd": "3914.73",
        "invoice_header": "5641648186",
        "payment_voucher": "APPY141723131",
        "payment_date": "2025-04-07",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO369398",
        "invoice": "2000998818",
        "invoice_usd": "38772.60",
        "invoice_header": "5641648456",
        "payment_voucher": "APPY141723131",
        "payment_date": "2025-04-07",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO455185",
        "invoice": "2000988699",
        "invoice_usd": "47041.16",
        "invoice_header": "5641648028",
        "payment_voucher": "APPY141723131",
        "payment_date": "2025-04-07",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO160968",
        "invoice": "2001003514",
        "invoice_usd": "5810.19",
        "invoice_header": "5641643450",
        "payment_voucher": "APPY141723131",
        "payment_date": "2025-04-07",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO160968",
        "invoice": "2001014056",
        "invoice_usd": "4466.85",
        "invoice_header": "5641693458",
        "payment_voucher": "APPY141747576",
        "payment_date": "2025-05-06",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO455185",
        "invoice": "2001011343",
        "invoice_usd": "97186.45",
        "invoice_header": "5641736245",
        "payment_voucher": "APPY141765533",
        "payment_date": "2025-06-04",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO230064",
        "invoice": "2001025879",
        "invoice_usd": "32051.31",
        "invoice_header": "5641763498",
        "payment_voucher": "APPY141776424",
        "payment_date": "2025-06-20",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO455185",
        "invoice": "2001023468",
        "invoice_usd": "65609.88",
        "invoice_header": "5641791253",
        "payment_voucher": "APPY141790014",
        "payment_date": "2025-07-14",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO455185",
        "invoice": "2001033232",
        "invoice_usd": "23225.40",
        "invoice_header": "5641791255",
        "payment_voucher": "APPY141790014",
        "payment_date": "2025-07-14",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO160968",
        "invoice": "2001036200",
        "invoice_usd": "6484.25",
        "invoice_header": "5641787474",
        "payment_voucher": "APPY141790014",
        "payment_date": "2025-07-14",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO368937",
        "invoice": "2001043347",
        "invoice_usd": "24740.59",
        "invoice_header": "5641811264",
        "payment_voucher": "APPY141797568",
        "payment_date": "2025-07-24",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO324991",
        "invoice": "2001046568",
        "invoice_usd": "14900.07",
        "invoice_header": "5641825225",
        "payment_voucher": "APPY141802687",
        "payment_date": "2025-08-04",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO506331",
        "invoice": "2001046469",
        "invoice_usd": "12672.24",
        "invoice_header": "5641831437",
        "payment_voucher": "APPY141803300",
        "payment_date": "2025-08-06",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO455185",
        "invoice": "2001047398",
        "invoice_usd": "61329.69",
        "invoice_header": "5641835112",
        "payment_voucher": "APPY141806114",
        "payment_date": "2025-08-11",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO230064",
        "invoice": "2001046371",
        "invoice_usd": "42718.26",
        "invoice_header": "5641844945",
        "payment_voucher": "APPY141809834",
        "payment_date": "2025-08-14",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO368937",
        "invoice": "2001057844",
        "invoice_usd": "2716.71",
        "invoice_header": "5641873875",
        "payment_voucher": "APPY141821405",
        "payment_date": "2025-09-05",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO160968",
        "invoice": "2001055923",
        "invoice_usd": "2182.16",
        "invoice_header": "5641864434",
        "payment_voucher": "APPY141821405",
        "payment_date": "2025-09-05",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO455185",
        "invoice": "14-2001056109",
        "invoice_usd": "44552.05",
        "invoice_header": "5641878846",
        "payment_voucher": "APPY141825154",
        "payment_date": "2025-09-10",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO455185",
        "invoice": "15-2001063563",
        "invoice_usd": "115554.04",
        "invoice_header": "5641908805",
        "payment_voucher": "APPY141839119",
        "payment_date": "2025-09-30",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO324991",
        "invoice": "2001069543",
        "invoice_usd": "9693.36",
        "invoice_header": "5641935739",
        "payment_voucher": "APPY141845400",
        "payment_date": "2025-10-10",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO160968",
        "invoice": "2001076487",
        "invoice_usd": "6144.85",
        "invoice_header": "5641960856",
        "payment_voucher": "APPY141857848",
        "payment_date": "2025-10-31",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO230064",
        "invoice": "2001072423",
        "invoice_usd": "26737.65",
        "invoice_header": "5641960843",
        "payment_voucher": "APPY141857848",
        "payment_date": "2025-10-31",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO506331",
        "invoice": "2001073053",
        "invoice_usd": "25792.32",
        "invoice_header": "5641948807",
        "payment_voucher": "APPY141857848",
        "payment_date": "2025-10-31",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO506331",
        "invoice": "2001079052",
        "invoice_usd": "79713.57",
        "invoice_header": "5641972395",
        "payment_voucher": "APPY141863832",
        "payment_date": "2025-11-10",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO455185",
        "invoice": "16-2001076699",
        "invoice_usd": "82723.66",
        "invoice_header": "5641977381",
        "payment_voucher": "APPY141866503",
        "payment_date": "2025-11-13",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO230064",
        "invoice": "2001082404",
        "invoice_usd": "16819.80",
        "invoice_header": "5641996782",
        "payment_voucher": "APPY141875623",
        "payment_date": "2025-12-01",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO160968",
        "invoice": "2001088940",
        "invoice_usd": "1726.44",
        "invoice_header": "5642007306",
        "payment_voucher": "APPY141878074",
        "payment_date": "2025-12-04",
        "status": "ACH posted",
        "cleared_date": ""
      }
    ]
  },
  {
    "id": "ledger-aecom-technical-2025-cleared",
    "source": "city",
    "target": "aecom-technical",
    "type": "money",
    "label": "$231,445.37 · 2025 cleared checks",
    "evidence": "The city’s 2025 cleared checks include $231,445.37 for Public Utilities work billed by AECOM Technical Services, Inc.. The match covers 9 invoice entries.",
    "sourceIds": [
      "inv-ledger-vendortransactions-2025",
      "inv-ledger-vendorinvoicejournals-2025",
      "inv-ledger-bankcheques-2025"
    ],
    "locator": "Vendor 010897 · APPY141684000, APPY141724496, APPY141744969, APPY141757317 and 5 other vouchers · PO051374",
    "period": "February 12, 2025 through December 15, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "This city account covers multiple utility projects. The entries do not identify an amount paid under the new lead service line award.",
    "amount": 231445.37,
    "amountLabel": "$231,445.37",
    "unit": "USD invoice portions matched to cleared checks",
    "moneyKind": "paid",
    "transactions": [
      {
        "purchase_order": "PO051374",
        "invoice": "2000967938",
        "invoice_usd": "12959.13",
        "invoice_header": "5641550076",
        "payment_voucher": "APPY141684000",
        "payment_date": "2025-02-12",
        "status": "Cleared",
        "cleared_date": "2025-02-24"
      },
      {
        "purchase_order": "PO051374",
        "invoice": "2000992257",
        "invoice_usd": "28417.14",
        "invoice_header": "5641656767",
        "payment_voucher": "APPY141724496",
        "payment_date": "2025-04-09",
        "status": "Cleared",
        "cleared_date": "2025-04-17"
      },
      {
        "purchase_order": "PO051374",
        "invoice": "2001003501",
        "invoice_usd": "17648.53",
        "invoice_header": "5641688230",
        "payment_voucher": "APPY141744969",
        "payment_date": "2025-05-02",
        "status": "Cleared",
        "cleared_date": "2025-05-12"
      },
      {
        "purchase_order": "PO051374",
        "invoice": "2001014036",
        "invoice_usd": "53552.38",
        "invoice_header": "5641711530",
        "payment_voucher": "APPY141757317",
        "payment_date": "2025-05-19",
        "status": "Cleared",
        "cleared_date": "2025-05-27"
      },
      {
        "purchase_order": "PO051374",
        "invoice": "2001023095",
        "invoice_usd": "16907.82",
        "invoice_header": "5641736300",
        "payment_voucher": "APPY141765718",
        "payment_date": "2025-06-04",
        "status": "Cleared",
        "cleared_date": "2025-06-13"
      },
      {
        "purchase_order": "PO051374",
        "invoice": "37-2001037264",
        "invoice_usd": "32710.87",
        "invoice_header": "5641861958",
        "payment_voucher": "APPY141819205",
        "payment_date": "2025-08-29",
        "status": "Cleared",
        "cleared_date": "2025-09-08"
      },
      {
        "purchase_order": "PO051374",
        "invoice": "38-2001045929",
        "invoice_usd": "17720.29",
        "invoice_header": "5641862849",
        "payment_voucher": "APPY141821644",
        "payment_date": "2025-09-05",
        "status": "Cleared",
        "cleared_date": "2025-09-12"
      },
      {
        "purchase_order": "PO051374",
        "invoice": "39-110163",
        "invoice_usd": "44592.67",
        "invoice_header": "5641886550",
        "payment_voucher": "APPY141829042",
        "payment_date": "2025-09-15",
        "status": "Cleared",
        "cleared_date": "2025-09-19"
      },
      {
        "purchase_order": "PO051374",
        "invoice": "40-2001088936",
        "invoice_usd": "6936.54",
        "invoice_header": "5642024309",
        "payment_voucher": "APPY141885250",
        "payment_date": "2025-12-15",
        "status": "Cleared",
        "cleared_date": "2025-12-22"
      }
    ]
  },
  {
    "id": "ledger-aecom-ohio-2025-cleared",
    "source": "city",
    "target": "aecom-ohio",
    "type": "money",
    "label": "$1,352,319.43 · 2025 cleared checks",
    "evidence": "The city’s 2025 cleared checks include $1,352,319.43 for public safety campus work billed by AECOM Services of Ohio Inc.. The match covers 5 invoice entries.",
    "sourceIds": [
      "inv-ledger-vendortransactions-2025",
      "inv-ledger-vendorinvoicejournals-2025",
      "inv-ledger-bankcheques-2025"
    ],
    "locator": "Vendor 034998 · APPY141698419, APPY141719724, APPY141788158, APPY141806310 and 1 other vouchers · PO420234",
    "period": "March 6, 2025 through October 10, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Amounts reflect the invoice portions tied to this project. A single check can also pay for unrelated work.",
    "amount": 1352319.43,
    "amountLabel": "$1,352,319.43",
    "unit": "USD invoice portions matched to cleared checks",
    "moneyKind": "paid",
    "transactions": [
      {
        "purchase_order": "PO420234",
        "invoice": "2000992578",
        "invoice_usd": "41251.02",
        "invoice_header": "5641601323",
        "payment_voucher": "APPY141698419",
        "payment_date": "2025-03-06",
        "status": "Cleared",
        "cleared_date": "2025-03-13"
      },
      {
        "purchase_order": "PO420234",
        "invoice": "2001000024",
        "invoice_usd": "430375.53",
        "invoice_header": "5641641465",
        "payment_voucher": "APPY141719724",
        "payment_date": "2025-04-02",
        "status": "Cleared",
        "cleared_date": "2025-04-10"
      },
      {
        "purchase_order": "PO420234",
        "invoice": "2001035435",
        "invoice_usd": "285915.94",
        "invoice_header": "5641787136",
        "payment_voucher": "APPY141788158",
        "payment_date": "2025-07-11",
        "status": "Cleared",
        "cleared_date": "2025-07-18"
      },
      {
        "purchase_order": "PO420234",
        "invoice": "2001045601",
        "invoice_usd": "239084.06",
        "invoice_header": "5641835904",
        "payment_voucher": "APPY141806310",
        "payment_date": "2025-08-11",
        "status": "Cleared",
        "cleared_date": "2025-08-18"
      },
      {
        "purchase_order": "PO420234",
        "invoice": "2001062678",
        "invoice_usd": "355692.88",
        "invoice_header": "5641931884",
        "payment_voucher": "APPY141845674",
        "payment_date": "2025-10-10",
        "status": "Cleared",
        "cleared_date": "2025-10-20"
      }
    ]
  },
  {
    "id": "ledger-pizzuti-short-north-holdings-2025-ach",
    "source": "city",
    "target": "pizzuti-short-north-holdings",
    "type": "money",
    "label": "$751,678.62 · 2025 ACH postings",
    "evidence": "The city’s 2025 ACH postings include $751,678.62 for Short North reimbursement entries billed by Pizzuti Short North Holdings LLC. The match covers 1 invoice entry.",
    "sourceIds": [
      "inv-ledger-vendortransactions-2025",
      "inv-ledger-vendorinvoicejournals-2025"
    ],
    "locator": "Vendor 021836 · APPY141741557",
    "period": "April 28, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "These earlier postings exclude the separate $6,360,532.32 payoff.",
    "amount": 751678.62,
    "amountLabel": "$751,678.62",
    "unit": "USD invoice portions matched to ACH postings",
    "moneyKind": "paid",
    "eventDay": "2025-04-28",
    "transactions": [
      {
        "purchase_order": "",
        "invoice": "SNTIFPIZ25S",
        "invoice_usd": "751678.62",
        "invoice_header": "5641682192",
        "payment_voucher": "APPY141741557",
        "payment_date": "2025-04-28",
        "status": "ACH posted",
        "cleared_date": ""
      }
    ]
  },
  {
    "id": "ledger-pizzuti-solutions-2025-cleared",
    "source": "city",
    "target": "pizzuti-solutions",
    "type": "money",
    "label": "$115,791 · 2025 cleared checks",
    "evidence": "The city’s 2025 cleared checks include $115,791 for public safety campus work billed by Pizzuti Solutions LLC. The match covers 3 invoice entries.",
    "sourceIds": [
      "inv-ledger-vendortransactions-2025",
      "inv-ledger-vendorinvoicejournals-2025",
      "inv-ledger-bankcheques-2025"
    ],
    "locator": "Vendor 008612 · APPY141845607, APPY141878273 · PO526789",
    "period": "October 10, 2025 through December 5, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Amounts reflect the invoice portions tied to this project. A single check can also pay for unrelated work.",
    "amount": 115791,
    "amountLabel": "$115,791",
    "unit": "USD invoice portions matched to cleared checks",
    "moneyKind": "paid",
    "transactions": [
      {
        "purchase_order": "PO526789",
        "invoice": "PO526789-01",
        "invoice_usd": "38597.00",
        "invoice_header": "5641932709",
        "payment_voucher": "APPY141845607",
        "payment_date": "2025-10-10",
        "status": "Cleared",
        "cleared_date": "2025-10-27"
      },
      {
        "purchase_order": "PO526789",
        "invoice": "PO526789-02",
        "invoice_usd": "38597.00",
        "invoice_header": "5642004136",
        "payment_voucher": "APPY141878273",
        "payment_date": "2025-12-05",
        "status": "Cleared",
        "cleared_date": "2025-12-12"
      },
      {
        "purchase_order": "PO526789",
        "invoice": "PO526789-03",
        "invoice_usd": "38597.00",
        "invoice_header": "5642004138",
        "payment_voucher": "APPY141878273",
        "payment_date": "2025-12-05",
        "status": "Cleared",
        "cleared_date": "2025-12-12"
      }
    ]
  },
  {
    "id": "ledger-aecom-technical-2026-ach",
    "source": "city",
    "target": "aecom-technical",
    "type": "money",
    "label": "$2,178,826.65 · 2026 ACH postings",
    "evidence": "The city’s 2026 ACH postings include $2,178,826.65 for Public Utilities work billed by AECOM Technical Services, Inc.. The match covers 46 invoice entries.",
    "sourceIds": [
      "inv-ledger-vendortransactions-2026",
      "inv-ledger-vendorinvoicejournals-2026"
    ],
    "locator": "Vendor 010897 · APPY141894570, APPY141894586, APPY141896260, APPY141900841 and 31 other vouchers · PO160968, PO230064, PO302815",
    "period": "January 8, 2026 through November 25, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "This city account covers multiple utility projects. The entries do not identify an amount paid under the new lead service line award.",
    "amount": 2178826.65,
    "amountLabel": "$2,178,826.65",
    "unit": "USD invoice portions matched to ACH postings",
    "moneyKind": "paid",
    "transactions": [
      {
        "purchase_order": "PO506331",
        "invoice": "2001094523",
        "invoice_usd": "33187.95",
        "invoice_header": "5642040055",
        "payment_voucher": "APPY141894570",
        "payment_date": "2026-01-08",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO521011",
        "invoice": "2001089268",
        "invoice_usd": "33517.59",
        "invoice_header": "5642040027",
        "payment_voucher": "APPY141894586",
        "payment_date": "2026-01-09",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO455185",
        "invoice": "18-2001099097",
        "invoice_usd": "1250.16",
        "invoice_header": "5642042424",
        "payment_voucher": "APPY141896260",
        "payment_date": "2026-01-12",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO455185",
        "invoice": "17-2001089338",
        "invoice_usd": "17286.35",
        "invoice_header": "5642042423",
        "payment_voucher": "APPY141896260",
        "payment_date": "2026-01-12",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO324991",
        "invoice": "2001092926",
        "invoice_usd": "73804.73",
        "invoice_header": "5642039209",
        "payment_voucher": "APPY141900841",
        "payment_date": "2026-01-20",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO521011",
        "invoice": "2001104570",
        "invoice_usd": "32398.55",
        "invoice_header": "5642080535",
        "payment_voucher": "APPY141904847",
        "payment_date": "2026-01-28",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO490925",
        "invoice": "2001107512",
        "invoice_usd": "27440.78",
        "invoice_header": "5642093161",
        "payment_voucher": "APPY141914510",
        "payment_date": "2026-02-17",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO455185",
        "invoice": "19-2001109841",
        "invoice_usd": "5179.49",
        "invoice_header": "5642101096",
        "payment_voucher": "APPY141914510",
        "payment_date": "2026-02-17",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO455185",
        "invoice": "20-2001117520",
        "invoice_usd": "26260.86",
        "invoice_header": "5642136824",
        "payment_voucher": "APPY141923582",
        "payment_date": "2026-03-03",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO521011",
        "invoice": "2001117873",
        "invoice_usd": "99847.21",
        "invoice_header": "5642152826",
        "payment_voucher": "APPY141929634",
        "payment_date": "2026-03-13",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO506331",
        "invoice": "2001125053",
        "invoice_usd": "18729.21",
        "invoice_header": "5642164646",
        "payment_voucher": "APPY141936703",
        "payment_date": "2026-03-23",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO490925",
        "invoice": "2001119780",
        "invoice_usd": "28332.44",
        "invoice_header": "5642162882",
        "payment_voucher": "APPY141936703",
        "payment_date": "2026-03-23",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO490925",
        "invoice": "2001129925",
        "invoice_usd": "24662.68",
        "invoice_header": "5642200577",
        "payment_voucher": "APPY141948922",
        "payment_date": "2026-04-09",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO521011",
        "invoice": "2001130679",
        "invoice_usd": "162888.94",
        "invoice_header": "5642205194",
        "payment_voucher": "APPY141957713",
        "payment_date": "2026-04-17",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO506331",
        "invoice": "2001131268",
        "invoice_usd": "16703.10",
        "invoice_header": "5642203161",
        "payment_voucher": "APPY141957713",
        "payment_date": "2026-04-17",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO455185",
        "invoice": "21-2001132380",
        "invoice_usd": "51764.07",
        "invoice_header": "5642220215",
        "payment_voucher": "APPY141967890",
        "payment_date": "2026-04-27",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO490925",
        "invoice": "2001137384",
        "invoice_usd": "29215.36",
        "invoice_header": "5642230325",
        "payment_voucher": "APPY141972129",
        "payment_date": "2026-05-01",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO455185",
        "invoice": "22-2001139930",
        "invoice_usd": "57361.28",
        "invoice_header": "5642256142",
        "payment_voucher": "APPY141977792",
        "payment_date": "2026-05-11",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO521011",
        "invoice": "2001138674",
        "invoice_usd": "74837.45",
        "invoice_header": "5642256605",
        "payment_voucher": "APPY141978336",
        "payment_date": "2026-05-14",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO230064",
        "invoice": "2001138037",
        "invoice_usd": "5065.16",
        "invoice_header": "5642255965",
        "payment_voucher": "APPY141978336",
        "payment_date": "2026-05-14",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO506331",
        "invoice": "2001146202",
        "invoice_usd": "9603.30",
        "invoice_header": "5642286418",
        "payment_voucher": "APPY141952807",
        "payment_date": "2026-06-04",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO160968",
        "invoice": "2001149302",
        "invoice_usd": "2116.47",
        "invoice_header": "5642300256",
        "payment_voucher": "APPY141966664",
        "payment_date": "2026-06-15",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO490925",
        "invoice": "2001148962",
        "invoice_usd": "15596.49",
        "invoice_header": "5642300323",
        "payment_voucher": "APPY141966664",
        "payment_date": "2026-06-15",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO455185",
        "invoice": "23-2001149428",
        "invoice_usd": "9840.03",
        "invoice_header": "5642349834",
        "payment_voucher": "APPY141981215",
        "payment_date": "2026-06-24",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO455185",
        "invoice": "24-2001156214",
        "invoice_usd": "10368.76",
        "invoice_header": "5642351507",
        "payment_voucher": "APPY141991702",
        "payment_date": "2026-06-30",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO521011",
        "invoice": "2001149861",
        "invoice_usd": "45572.08",
        "invoice_header": "5642357377",
        "payment_voucher": "APPY141996568",
        "payment_date": "2026-07-02",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO490925",
        "invoice": "2001161075",
        "invoice_usd": "31766.02",
        "invoice_header": "5642374074",
        "payment_voucher": "APPY142004183",
        "payment_date": "2026-07-14",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO506331",
        "invoice": "2001161151",
        "invoice_usd": "33509.55",
        "invoice_header": "5642366492",
        "payment_voucher": "APPY142004211",
        "payment_date": "2026-07-15",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO521011",
        "invoice": "2001159193",
        "invoice_usd": "50755.22",
        "invoice_header": "5642378599",
        "payment_voucher": "APPY142008356",
        "payment_date": "2026-07-21",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO506331",
        "invoice": "2001170353",
        "invoice_usd": "24211.74",
        "invoice_header": "5642406568",
        "payment_voucher": "APPY142019056",
        "payment_date": "2026-08-11",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO490925",
        "invoice": "2001170658",
        "invoice_usd": "33644.76",
        "invoice_header": "5642409620",
        "payment_voucher": "APPY142019056",
        "payment_date": "2026-08-11",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO521011",
        "invoice": "2001170509",
        "invoice_usd": "102028.57",
        "invoice_header": "5642417994",
        "payment_voucher": "APPY142024568",
        "payment_date": "2026-08-21",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO302815",
        "invoice": "2001167109",
        "invoice_usd": "14067.54",
        "invoice_header": "5642423841",
        "payment_voucher": "APPY142024568",
        "payment_date": "2026-08-21",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO455185",
        "invoice": "25-2001172557",
        "invoice_usd": "31118.35",
        "invoice_header": "5642425973",
        "payment_voucher": "APPY142024568",
        "payment_date": "2026-08-21",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO490925",
        "invoice": "2001180226",
        "invoice_usd": "10261.38",
        "invoice_header": "5642468920",
        "payment_voucher": "APPY142034356",
        "payment_date": "2026-09-08",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO506331",
        "invoice": "2001180213",
        "invoice_usd": "6347.34",
        "invoice_header": "5642463617",
        "payment_voucher": "APPY142034356",
        "payment_date": "2026-09-08",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO455185",
        "invoice": "26-2001179000",
        "invoice_usd": "34638.65",
        "invoice_header": "5642469521",
        "payment_voucher": "APPY142034917",
        "payment_date": "2026-09-09",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO521011",
        "invoice": "2001180946",
        "invoice_usd": "92583.79",
        "invoice_header": "5642489789",
        "payment_voucher": "APPY142041442",
        "payment_date": "2026-09-21",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO455185",
        "invoice": "27-2001187439",
        "invoice_usd": "54694.00",
        "invoice_header": "5642500361",
        "payment_voucher": "APPY142046654",
        "payment_date": "2026-09-29",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO506331",
        "invoice": "2001191065",
        "invoice_usd": "13234.08",
        "invoice_header": "5642518419",
        "payment_voucher": "APPY142050337",
        "payment_date": "2026-10-06",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO521011",
        "invoice": "2001192632",
        "invoice_usd": "505884.30",
        "invoice_header": "5642544265",
        "payment_voucher": "APPY142062183",
        "payment_date": "2026-10-27",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO506331",
        "invoice": "2001199525",
        "invoice_usd": "22868.67",
        "invoice_header": "5642557164",
        "payment_voucher": "APPY142065324",
        "payment_date": "2026-11-02",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO521011",
        "invoice": "2001199353",
        "invoice_usd": "127424.56",
        "invoice_header": "5642574547",
        "payment_voucher": "APPY142073430",
        "payment_date": "2026-11-16",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO490925",
        "invoice": "2001198904",
        "invoice_usd": "46027.79",
        "invoice_header": "5642582469",
        "payment_voucher": "APPY142076746",
        "payment_date": "2026-11-23",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO160968",
        "invoice": "2001204928",
        "invoice_usd": "8433.96",
        "invoice_header": "5642582498",
        "payment_voucher": "APPY142076746",
        "payment_date": "2026-11-23",
        "status": "ACH posted",
        "cleared_date": ""
      },
      {
        "purchase_order": "PO455185",
        "invoice": "28-2001202834",
        "invoice_usd": "22495.89",
        "invoice_header": "5642597452",
        "payment_voucher": "APPY142077818",
        "payment_date": "2026-11-25",
        "status": "ACH posted",
        "cleared_date": ""
      }
    ]
  },
  {
    "id": "ledger-pizzuti-solutions-2026-cleared",
    "source": "city",
    "target": "pizzuti-solutions",
    "type": "money",
    "label": "$38,597 · 2026 cleared checks",
    "evidence": "The city’s 2026 cleared checks include $38,597 for public safety campus work billed by Pizzuti Solutions LLC. The match covers 1 invoice entry.",
    "sourceIds": [
      "inv-ledger-vendortransactions-2026",
      "inv-ledger-vendorinvoicejournals-2026",
      "inv-ledger-bankcheques-2026"
    ],
    "locator": "Vendor 008612 · APPY141904109 · PO526789",
    "period": "January 26, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Amounts reflect the invoice portions tied to this project. A single check can also pay for unrelated work.",
    "amount": 38597,
    "amountLabel": "$38,597",
    "unit": "USD invoice portions matched to cleared checks",
    "moneyKind": "paid",
    "eventDay": "2026-01-26",
    "transactions": [
      {
        "purchase_order": "PO526789",
        "invoice": "PO526789-04",
        "invoice_usd": "38597.00",
        "invoice_header": "5642077137",
        "payment_voucher": "APPY141904109",
        "payment_date": "2026-01-26",
        "status": "Cleared",
        "cleared_date": "2026-02-06"
      }
    ]
  },
  {
    "id": "ledger-aecom-technical-2026-cleared",
    "source": "city",
    "target": "aecom-technical",
    "type": "money",
    "label": "$200,304.19 · 2026 cleared checks",
    "evidence": "The city’s 2026 cleared checks include $200,304.19 for Public Utilities work billed by AECOM Technical Services, Inc.. The match covers 7 invoice entries.",
    "sourceIds": [
      "inv-ledger-vendortransactions-2026",
      "inv-ledger-vendorinvoicejournals-2026",
      "inv-ledger-bankcheques-2026"
    ],
    "locator": "Vendor 010897 · APPY141914620, APPY141957852, APPY141978819, APPY141981639 and 3 other vouchers · PO051374",
    "period": "February 17, 2026 through November 6, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "This city account covers multiple utility projects. The entries do not identify an amount paid under the new lead service line award.",
    "amount": 200304.19,
    "amountLabel": "$200,304.19",
    "unit": "USD invoice portions matched to cleared checks",
    "moneyKind": "paid",
    "transactions": [
      {
        "purchase_order": "PO051374",
        "invoice": "41-2001111327",
        "invoice_usd": "42989.20",
        "invoice_header": "5642109498",
        "payment_voucher": "APPY141914620",
        "payment_date": "2026-02-17",
        "status": "Cleared",
        "cleared_date": "2026-02-23"
      },
      {
        "purchase_order": "PO051374",
        "invoice": "43-2001131263",
        "invoice_usd": "28046.15",
        "invoice_header": "5642202650",
        "payment_voucher": "APPY141957852",
        "payment_date": "2026-04-17",
        "status": "Cleared",
        "cleared_date": "2026-04-27"
      },
      {
        "purchase_order": "PO051374",
        "invoice": "44-2001140268",
        "invoice_usd": "19156.03",
        "invoice_header": "5642257182",
        "payment_voucher": "APPY141978819",
        "payment_date": "2026-05-18",
        "status": "Cleared",
        "cleared_date": "2026-05-26"
      },
      {
        "purchase_order": "PO051374",
        "invoice": "45-2001151998",
        "invoice_usd": "9858.92",
        "invoice_header": "5642330712",
        "payment_voucher": "APPY141981639",
        "payment_date": "2026-06-24",
        "status": "Cleared",
        "cleared_date": "2026-07-01"
      },
      {
        "purchase_order": "PO051374",
        "invoice": "46-2001165492",
        "invoice_usd": "43156.15",
        "invoice_header": "5642392838",
        "payment_voucher": "APPY142015442",
        "payment_date": "2026-08-05",
        "status": "Cleared",
        "cleared_date": "2026-08-10"
      },
      {
        "purchase_order": "PO051374",
        "invoice": "47-2001180211",
        "invoice_usd": "16637.99",
        "invoice_header": "5642471585",
        "payment_voucher": "APPY142037321",
        "payment_date": "2026-09-14",
        "status": "Cleared",
        "cleared_date": "2026-09-30"
      },
      {
        "purchase_order": "PO051374",
        "invoice": "48-2001198887",
        "invoice_usd": "40459.75",
        "invoice_header": "5642558258",
        "payment_voucher": "APPY142068754",
        "payment_date": "2026-11-06",
        "status": "Cleared",
        "cleared_date": "2026-11-16"
      }
    ]
  },
  {
    "id": "ledger-pizzuti-management-2026-cleared",
    "source": "city",
    "target": "pizzuti-management",
    "type": "money",
    "label": "$347,386.99 · 2026 cleared checks",
    "evidence": "The city’s 2026 cleared checks include $347,386.99 for public safety campus work billed by Pizzuti Management LLC. The match covers 9 invoice entries.",
    "sourceIds": [
      "inv-ledger-vendortransactions-2026",
      "inv-ledger-vendorinvoicejournals-2026",
      "inv-ledger-bankcheques-2026"
    ],
    "locator": "Vendor 054545 · APPY141918935, APPY141979277, APPY142007860, APPY142037386 and 2 other vouchers · PO551303",
    "period": "February 23, 2026 through November 6, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Amounts reflect the invoice portions tied to this project. A single check can also pay for unrelated work.",
    "amount": 347386.99,
    "amountLabel": "$347,386.99",
    "unit": "USD invoice portions matched to cleared checks",
    "moneyKind": "paid",
    "transactions": [
      {
        "purchase_order": "PO551303",
        "invoice": "PO526789-05",
        "invoice_usd": "38597.00",
        "invoice_header": "5642124866",
        "payment_voucher": "APPY141918935",
        "payment_date": "2026-02-23",
        "status": "Cleared",
        "cleared_date": "2026-03-02"
      },
      {
        "purchase_order": "PO551303",
        "invoice": "PO551303-06",
        "invoice_usd": "38597.00",
        "invoice_header": "5642246463",
        "payment_voucher": "APPY141979277",
        "payment_date": "2026-05-18",
        "status": "Cleared",
        "cleared_date": "2026-05-26"
      },
      {
        "purchase_order": "PO551303",
        "invoice": "PO551303-08",
        "invoice_usd": "38597.00",
        "invoice_header": "5642254710",
        "payment_voucher": "APPY141979277",
        "payment_date": "2026-05-18",
        "status": "Cleared",
        "cleared_date": "2026-05-26"
      },
      {
        "purchase_order": "PO551303",
        "invoice": "PO551303-10",
        "invoice_usd": "38597.00",
        "invoice_header": "5642381653",
        "payment_voucher": "APPY142007860",
        "payment_date": "2026-07-20",
        "status": "Cleared",
        "cleared_date": "2026-07-27"
      },
      {
        "purchase_order": "PO551303",
        "invoice": "PO551303-09",
        "invoice_usd": "38610.99",
        "invoice_header": "5642381648",
        "payment_voucher": "APPY142007860",
        "payment_date": "2026-07-20",
        "status": "Cleared",
        "cleared_date": "2026-07-27"
      },
      {
        "purchase_order": "PO551303",
        "invoice": "PO551303-11",
        "invoice_usd": "38597.00",
        "invoice_header": "5642474124",
        "payment_voucher": "APPY142037386",
        "payment_date": "2026-09-14",
        "status": "Cleared",
        "cleared_date": "2026-10-01"
      },
      {
        "purchase_order": "PO551303",
        "invoice": "PO551303-12",
        "invoice_usd": "38597.00",
        "invoice_header": "5642474125",
        "payment_voucher": "APPY142037386",
        "payment_date": "2026-09-14",
        "status": "Cleared",
        "cleared_date": "2026-10-01"
      },
      {
        "purchase_order": "PO551303",
        "invoice": "PO551303-13",
        "invoice_usd": "38597.00",
        "invoice_header": "5642537907",
        "payment_voucher": "APPY142058824",
        "payment_date": "2026-10-21",
        "status": "Cleared",
        "cleared_date": "2026-10-29"
      },
      {
        "purchase_order": "PO551303",
        "invoice": "PO551303-14",
        "invoice_usd": "38597.00",
        "invoice_header": "5642567259",
        "payment_voucher": "APPY142069048",
        "payment_date": "2026-11-06",
        "status": "Cleared",
        "cleared_date": "2026-11-19"
      }
    ]
  },
  {
    "id": "ledger-aecom-ohio-2026-cleared",
    "source": "city",
    "target": "aecom-ohio",
    "type": "money",
    "label": "$560,651.41 · 2026 cleared checks",
    "evidence": "The city’s 2026 cleared checks include $560,651.41 for public safety campus work billed by AECOM Services of Ohio Inc.. The match covers 2 invoice entries.",
    "sourceIds": [
      "inv-ledger-vendortransactions-2026",
      "inv-ledger-vendorinvoicejournals-2026",
      "inv-ledger-bankcheques-2026"
    ],
    "locator": "Vendor 034998 · APPY141999651, APPY142057594 · PO420234",
    "period": "July 8, 2026 through October 19, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Amounts reflect the invoice portions tied to this project. A single check can also pay for unrelated work.",
    "amount": 560651.41,
    "amountLabel": "$560,651.41",
    "unit": "USD invoice portions matched to cleared checks",
    "moneyKind": "paid",
    "transactions": [
      {
        "purchase_order": "PO420234",
        "invoice": "2001152682",
        "invoice_usd": "189653.56",
        "invoice_header": "5642361503",
        "payment_voucher": "APPY141999651",
        "payment_date": "2026-07-08",
        "status": "Cleared",
        "cleared_date": "2026-07-14"
      },
      {
        "purchase_order": "PO420234",
        "invoice": "2001189646",
        "invoice_usd": "370997.85",
        "invoice_header": "5642533933",
        "payment_voucher": "APPY142057594",
        "payment_date": "2026-10-19",
        "status": "Cleared",
        "cleared_date": "2026-10-26"
      }
    ]
  },
  {
    "id": "ledger-ck-construction-2026-cleared",
    "source": "city",
    "target": "ck-construction",
    "type": "money",
    "label": "$34,375 · 2026 cleared checks",
    "evidence": "The city’s 2026 cleared checks include $34,375 for public safety campus work billed by CK Construction. The match covers 1 invoice entry.",
    "sourceIds": [
      "inv-ledger-vendortransactions-2026",
      "inv-ledger-vendorinvoicejournals-2026",
      "inv-ledger-bankcheques-2026"
    ],
    "locator": "Vendor 006875 · APPY142077514 · PO528100",
    "period": "November 25, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "Amounts reflect the invoice portions tied to this project. A single check can also pay for unrelated work.",
    "amount": 34375,
    "amountLabel": "$34,375",
    "unit": "USD invoice portions matched to cleared checks",
    "moneyKind": "paid",
    "eventDay": "2026-11-25",
    "transactions": [
      {
        "purchase_order": "PO528100",
        "invoice": "81259-99-1",
        "invoice_usd": "34375.00",
        "invoice_header": "5642590717",
        "payment_voucher": "APPY142077514",
        "payment_date": "2026-11-25",
        "status": "Cleared",
        "cleared_date": "2026-12-02"
      }
    ]
  },
  {
    "id": "outstanding-appy141940562",
    "source": "city",
    "target": "aecom-technical",
    "type": "contract",
    "label": "$33,623.95 awaiting clearance evidence",
    "evidence": "The city recorded a warrant that covers this invoice. The checked bank register has no clearance date for it. It is excluded from the cleared totals.",
    "sourceIds": [
      "inv-ledger-vendortransactions-2026",
      "inv-ledger-vendorinvoicejournals-2026",
      "inv-ledger-bankcheques-2026"
    ],
    "locator": "APPY141940562 · 42-2001122175",
    "period": "March 30, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2026-03-30"
  },
  {
    "id": "outstanding-appy141968065",
    "source": "city",
    "target": "pizzuti-management",
    "type": "contract",
    "label": "$38,597 awaiting clearance evidence",
    "evidence": "The city recorded a warrant that covers this invoice. The checked bank register has no clearance date for it. It is excluded from the cleared totals.",
    "sourceIds": [
      "inv-ledger-vendortransactions-2026",
      "inv-ledger-vendorinvoicejournals-2026",
      "inv-ledger-bankcheques-2026"
    ],
    "locator": "APPY141968065 · PO551303-07",
    "period": "April 27, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2026-04-27"
  },
  {
    "id": "joseph-garage-payment",
    "source": "city",
    "target": "pizzuti-short-north-holdings",
    "type": "money",
    "label": "$6,360,532.32 garage payment",
    "evidence": "The city posted a single ACH payment to Pizzuti Short North Holdings LLC. It matched invoice SNTIFPIZ25F and charges to two tax increment financing funds.",
    "sourceIds": [
      "inv-ledger-vendortransactions-2025",
      "inv-ledger-vendorinvoicejournals-2025",
      "inv-ledger-expenseledgertransactions-2025"
    ],
    "locator": "Vendor 021836 · invoice SNTIFPIZ25F · APIN111407241 · APPY141848548",
    "period": "October 15, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "context": "The ordinance names Pizzuti Short North LLC and allows payment to a designee. The ledger identifies the payee.",
    "amount": 6360532.32,
    "amountLabel": "$6,360,532.32",
    "unit": "USD posted ACH payment",
    "moneyKind": "paid",
    "eventDay": "2025-10-15"
  },
  {
    "id": "joseph-garage-payee",
    "source": "joseph-garage",
    "target": "pizzuti-short-north-holdings",
    "type": "affiliation",
    "label": "Payee on the garage reimbursement",
    "evidence": "The accounting distributions and vendor ledger identify the payee on the October 2025 reimbursement.",
    "sourceIds": [
      "inv-ord-2455-2025",
      "inv-ledger-vendortransactions-2025",
      "inv-ledger-vendorinvoicejournals-2025",
      "inv-ledger-expenseledgertransactions-2025"
    ],
    "locator": "2455-2025, § 2. SNTIFPIZ25F and APPY141848548.",
    "period": "October 15, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2025-10-15"
  },
  {
    "id": "garage-ac-humko-tif",
    "source": "ac-humko-tif",
    "target": "joseph-garage",
    "type": "money",
    "label": "$5,725,364.06 fund share",
    "evidence": "The expense ledger charges this share of the garage payoff to AC Humko II TIF. It forms part of the October 15 payment.",
    "sourceIds": [
      "inv-ledger-expenseledgertransactions-2025",
      "inv-ord-2455-2025"
    ],
    "locator": "Expense ledger row 5669886380, October 9. Invoice SNTIFPIZ25F.",
    "period": "October 9, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 5725364.06,
    "amountLabel": "$5,725,364.06",
    "unit": "USD allocation within the garage payment",
    "amountIncludedIn": "joseph-garage-payment",
    "moneyKind": "allocation",
    "eventDay": "2025-10-09"
  },
  {
    "id": "garage-short-north-tif",
    "source": "short-north-tif",
    "target": "joseph-garage",
    "type": "money",
    "label": "$635,168.26 fund share",
    "evidence": "The expense ledger charges this share of the garage payoff to Short North TIF. It forms part of the October 15 payment.",
    "sourceIds": [
      "inv-ledger-expenseledgertransactions-2025",
      "inv-ord-2455-2025"
    ],
    "locator": "Expense ledger row 5669886379, October 9. Invoice SNTIFPIZ25F.",
    "period": "October 9, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 635168.26,
    "amountLabel": "$635,168.26",
    "unit": "USD allocation within the garage payment",
    "amountIncludedIn": "joseph-garage-payment",
    "moneyKind": "allocation",
    "eventDay": "2025-10-09"
  },
  {
    "id": "pizzuti-management-campus",
    "source": "pizzuti-management",
    "target": "public-safety-campus",
    "type": "contract",
    "label": "Campus work on PO551303",
    "evidence": "The ledger lists Pizzuti Management on PO551303 after the earlier orders to Pizzuti Solutions. The two payees have separate accounts.",
    "sourceIds": [
      "inv-ledger-purchaseorderlinesexpanded-2026",
      "inv-ledger-vendortransactions-2026",
      "inv-ledger-vendorinvoicejournals-2026"
    ],
    "locator": "PO526789, PO551303 and vendor accounts 008612 and 054545",
    "period": "2025–2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true
  },
  {
    "id": "aecom-ohio-campus",
    "source": "aecom-ohio",
    "target": "public-safety-campus",
    "type": "contract",
    "label": "Payee for campus design",
    "evidence": "The city’s campus invoice entries use PO420234 and vendor 034998. The order’s design authority comes from Council.",
    "sourceIds": [
      "inv-campus-design",
      "inv-ord-0284-2025",
      "inv-ledger-vendorinvoicejournals-2025"
    ],
    "locator": "PO420234, DAX 34998",
    "period": "2023–2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true
  },
  {
    "id": "langdon-trenton",
    "source": "david-langdon",
    "target": "trenton-community-alliance",
    "type": "leadership",
    "label": "Designated treasurer",
    "evidence": "The committee’s signed designation names David Langdon as treasurer.",
    "sourceIds": [
      "inv-trenton-treasurer"
    ],
    "locator": "Designation of Treasurer, signature and office",
    "period": "September 18, 2026",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "eventDay": "2026-09-18"
  },
  {
    "id": "langdon-grove",
    "source": "david-langdon",
    "target": "save-grove-city",
    "type": "leadership",
    "label": "Committee treasurer",
    "evidence": "Franklin County’s committee directory lists David Langdon as treasurer of Save Grove City.",
    "sourceIds": [
      "inv-grove-treasurer",
      "inv-grove-receipts"
    ],
    "locator": "Committee directory, Save Grove City, treasurer",
    "period": "2026 election",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true
  },
  {
    "id": "ashley-agc",
    "source": "andrea-ashley",
    "target": "agc-ohio",
    "type": "affiliation",
    "label": "Signed the amended donor form",
    "evidence": "Ashley signed the amended report for the contractor association on December 3.",
    "sourceIds": [
      "inv-agc-amendment"
    ],
    "locator": "Amended Form 30-B-1, p. 1, signature",
    "period": "December 3, 2026",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "eventDay": "2026-12-03"
  },
  {
    "id": "position-save-grove-city",
    "source": "save-grove-city",
    "target": "grove-28",
    "type": "opposition",
    "label": "Opposed Grove City Issue 28",
    "evidence": "Save Grove City campaigned against the proposed data center measure in the November 2026 election.",
    "sourceIds": [
      "inv-grove-receipts"
    ],
    "locator": "Pre-general report, committee and issue identification",
    "period": "November 2026 election",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true
  },
  {
    "id": "position-protect-grove-city",
    "source": "protect-grove-city",
    "target": "grove-28",
    "type": "endorsement",
    "label": "Supported Grove City Issue 28",
    "evidence": "Friends of Protect Grove City campaigned for the proposed data center measure in the November 2026 election.",
    "sourceIds": [
      "inv-protect-grove"
    ],
    "locator": "Pre-general report, committee and issue identification",
    "period": "November 2026 election",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true
  },
  {
    "id": "position-trenton-community-alliance",
    "source": "trenton-community-alliance",
    "target": "trenton-17",
    "type": "opposition",
    "label": "Opposed Trenton Issue 17",
    "evidence": "Trenton Community Alliance campaigned against the proposed data center measure in the November 2026 election.",
    "sourceIds": [
      "inv-trenton-receipts"
    ],
    "locator": "Pre-general report, committee and issue identification",
    "period": "November 2026 election",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true
  },
  {
    "id": "position-opportunity-bay",
    "source": "opportunity-bay",
    "target": "oregon-25",
    "type": "opposition",
    "label": "Opposed Oregon Issue 25",
    "evidence": "Opportunity on the Bay campaigned against the proposed data center measure in the November 2026 election.",
    "sourceIds": [
      "inv-oregon-amended"
    ],
    "locator": "Pre-general report, committee and issue identification",
    "period": "November 2026 election",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true
  },
  {
    "id": "position-building-future-ohio",
    "source": "building-future-ohio",
    "target": "oregon-25",
    "type": "opposition",
    "label": "Opposed Oregon Issue 25",
    "evidence": "Building Our Future Ohio campaigned against the proposed data center measure in the November 2026 election.",
    "sourceIds": [
      "inv-oregon-building"
    ],
    "locator": "Pre-general report, committee and issue identification",
    "period": "November 2026 election",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true
  },
  {
    "id": "grove-city-measure",
    "source": "city-of-grove-city",
    "target": "grove-28",
    "type": "affiliation",
    "label": "Local ballot measure",
    "evidence": "Grove City voters considered Issue 28 in the November 2026 election.",
    "sourceIds": [
      "inv-grove-receipts",
      "inv-protect-grove"
    ],
    "locator": "Grove City ballot committee reports",
    "period": "November 3, 2026",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "eventDay": "2026-11-03"
  },
  {
    "id": "ballot-ohio-chamber-of-commerce-save-grove-city",
    "source": "ohio-chamber-of-commerce",
    "target": "save-grove-city",
    "type": "money",
    "label": "$50,000 reported contribution",
    "evidence": "Save Grove City reported $50,000 from Ohio Chamber of Commerce. The two transfers were $40,000 on September 21 and $10,000 on October 5.",
    "sourceIds": [
      "inv-grove-receipts"
    ],
    "locator": "2026 pre-general report, contribution schedule, Ohio Chamber of Commerce",
    "period": "Through October 14, 2026",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "amount": 50000,
    "amountLabel": "$50,000",
    "unit": "USD reported campaign contributions",
    "moneyKind": "contribution"
  },
  {
    "id": "ballot-ohio-chamber-of-commerce-trenton-community-alliance",
    "source": "ohio-chamber-of-commerce",
    "target": "trenton-community-alliance",
    "type": "money",
    "label": "$100,000 reported contribution",
    "evidence": "Trenton Community Alliance reported $100,000 from Ohio Chamber of Commerce. The Chamber sent $10,000 on September 21 and $90,000 on October 5.",
    "sourceIds": [
      "inv-trenton-receipts"
    ],
    "locator": "2026 pre-general report, contribution schedule, Ohio Chamber of Commerce",
    "period": "Through October 14, 2026",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "amount": 100000,
    "amountLabel": "$100,000",
    "unit": "USD reported campaign contributions",
    "moneyKind": "contribution"
  },
  {
    "id": "ballot-general-contractors-ohio-save-grove-city",
    "source": "general-contractors-ohio",
    "target": "save-grove-city",
    "type": "money",
    "label": "$50,000 reported contribution",
    "evidence": "Save Grove City reported $50,000 from General Contractors of Ohio. The committee lists three contractor donors separately.",
    "sourceIds": [
      "inv-grove-receipts"
    ],
    "locator": "2026 pre-general report, contribution schedule, General Contractors of Ohio",
    "period": "Through October 14, 2026",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "amount": 50000,
    "amountLabel": "$50,000",
    "unit": "USD reported campaign contributions",
    "moneyKind": "contribution"
  },
  {
    "id": "ballot-ohio-contractors-association-save-grove-city",
    "source": "ohio-contractors-association",
    "target": "save-grove-city",
    "type": "money",
    "label": "$30,000 reported contribution",
    "evidence": "Save Grove City reported $30,000 from Ohio Contractors Association. The committee lists three contractor donors separately.",
    "sourceIds": [
      "inv-grove-receipts"
    ],
    "locator": "2026 pre-general report, contribution schedule, Ohio Contractors Association",
    "period": "Through October 14, 2026",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "amount": 30000,
    "amountLabel": "$30,000",
    "unit": "USD reported campaign contributions",
    "moneyKind": "contribution"
  },
  {
    "id": "ballot-agc-ohio-save-grove-city",
    "source": "agc-ohio",
    "target": "save-grove-city",
    "type": "money",
    "label": "$15,000 reported contribution",
    "evidence": "Save Grove City reported $15,000 from Associated General Contractors of Ohio. The committee lists three contractor donors separately.",
    "sourceIds": [
      "inv-grove-receipts"
    ],
    "locator": "2026 pre-general report, contribution schedule, Associated General Contractors of Ohio",
    "period": "Through October 14, 2026",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "amount": 15000,
    "amountLabel": "$15,000",
    "unit": "USD reported campaign contributions",
    "moneyKind": "contribution"
  },
  {
    "id": "ballot-modern-infrastructure-trenton-community-alliance",
    "source": "modern-infrastructure",
    "target": "trenton-community-alliance",
    "type": "money",
    "label": "$10,000 reported contribution",
    "evidence": "Trenton Community Alliance reported $10,000 from Modern Infrastructure Alliance Action Fund. The committee dated this receipt September 29.",
    "sourceIds": [
      "inv-trenton-receipts"
    ],
    "locator": "2026 pre-general report, contribution schedule, Modern Infrastructure Alliance Action Fund",
    "period": "September 29, 2026",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "amount": 10000,
    "amountLabel": "$10,000",
    "unit": "USD reported campaign contributions",
    "moneyKind": "contribution",
    "eventDay": "2026-09-29"
  },
  {
    "id": "agc-trenton",
    "source": "agc-ohio",
    "target": "trenton-community-alliance",
    "type": "money",
    "label": "$5,000 on the corrected report",
    "evidence": "The Alliance reported a $5,000 receipt on October 5. AGC’s original form showed $10,000. Its amended form reports one $5,000 electronic transfer on that date.",
    "sourceIds": [
      "inv-agc-amendment",
      "inv-trenton-receipts",
      "inv-agc-original"
    ],
    "locator": "Amended Form 30-B-1, p. 1. Recipient schedule, p. 2. Original donor form, p. 1.",
    "period": "October 5, 2026",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "context": "The filings agree on this transfer. They do not establish the full history of payments across reporting periods.",
    "amount": 5000,
    "amountLabel": "$5,000",
    "unit": "USD reported campaign contribution",
    "moneyKind": "contribution",
    "eventDay": "2026-10-05",
    "citations": [
      {
        "sourceId": "inv-agc-amendment",
        "locator": "Amended Form 30-B-1, p. 1, October 5 EFT"
      },
      {
        "sourceId": "inv-trenton-receipts",
        "locator": "Pre-general report, p. 2, October 5"
      },
      {
        "sourceId": "inv-agc-original",
        "locator": "Original Form 30-B-1, p. 1, superseded $10,000 entry",
        "role": "qualify"
      }
    ]
  },
  {
    "id": "ballot-agc-ohio-building-future-ohio",
    "source": "agc-ohio",
    "target": "building-future-ohio",
    "type": "money",
    "label": "$15,000 reported contribution",
    "evidence": "Building Our Future Ohio reported $15,000 from Associated General Contractors of Ohio. The committee reported $85,000 from four donors in all.",
    "sourceIds": [
      "inv-oregon-building"
    ],
    "locator": "2026 pre-general report, contribution schedule, Associated General Contractors of Ohio",
    "period": "Through October 14, 2026",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "amount": 15000,
    "amountLabel": "$15,000",
    "unit": "USD reported campaign contributions",
    "moneyKind": "contribution"
  },
  {
    "id": "ballot-agc-nwo-building-future-ohio",
    "source": "agc-nwo",
    "target": "building-future-ohio",
    "type": "money",
    "label": "$25,000 reported contribution",
    "evidence": "Building Our Future Ohio reported $25,000 from Associated General Contractors of NWO, Inc.. The committee reported $85,000 from four donors in all.",
    "sourceIds": [
      "inv-oregon-building"
    ],
    "locator": "2026 pre-general report, contribution schedule, Associated General Contractors of NWO, Inc.",
    "period": "Through October 14, 2026",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "amount": 25000,
    "amountLabel": "$25,000",
    "unit": "USD reported campaign contributions",
    "moneyKind": "contribution"
  },
  {
    "id": "ballot-midwest-carpenters-building-future-ohio",
    "source": "midwest-carpenters",
    "target": "building-future-ohio",
    "type": "money",
    "label": "$20,000 reported contribution",
    "evidence": "Building Our Future Ohio reported $20,000 from Central Midwest Regional Council of Carpenters. The committee reported $85,000 from four donors in all.",
    "sourceIds": [
      "inv-oregon-building"
    ],
    "locator": "2026 pre-general report, contribution schedule, Central Midwest Regional Council of Carpenters",
    "period": "Through October 14, 2026",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "amount": 20000,
    "amountLabel": "$20,000",
    "unit": "USD reported campaign contributions",
    "moneyKind": "contribution"
  },
  {
    "id": "ballot-labor-management-cooperation-building-future-ohio",
    "source": "labor-management-cooperation",
    "target": "building-future-ohio",
    "type": "money",
    "label": "$25,000 reported contribution",
    "evidence": "Building Our Future Ohio reported $25,000 from Labor Management Cooperation Committee Inc.. The committee reported $85,000 from four donors in all.",
    "sourceIds": [
      "inv-oregon-building"
    ],
    "locator": "2026 pre-general report, contribution schedule, Labor Management Cooperation Committee Inc.",
    "period": "Through October 14, 2026",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "amount": 25000,
    "amountLabel": "$25,000",
    "unit": "USD reported campaign contributions",
    "moneyKind": "contribution"
  },
  {
    "id": "ballot-vantage-management-opportunity-bay",
    "source": "vantage-management",
    "target": "opportunity-bay",
    "type": "money",
    "label": "$250,000 reported contribution",
    "evidence": "Opportunity on the Bay reported $250,000 from Vantage Data Centers Management Company, LLC. The amended filing records an October 6 wire.",
    "sourceIds": [
      "inv-oregon-amended"
    ],
    "locator": "2026 pre-general report, contribution schedule, Vantage Data Centers Management Company, LLC",
    "period": "October 6, 2026",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "amount": 250000,
    "amountLabel": "$250,000",
    "unit": "USD reported campaign contributions",
    "moneyKind": "contribution",
    "eventDay": "2026-10-06"
  },
  {
    "id": "ballot-vantage-management-opportunity-bay-inkind",
    "source": "vantage-management",
    "target": "opportunity-bay",
    "type": "sponsorship",
    "label": "$5,606.46 donated support",
    "evidence": "Opportunity on the Bay valued legal, treasury and marketing services from Vantage Data Centers Management Company, LLC at $5,606.46.",
    "sourceIds": [
      "inv-oregon-amended"
    ],
    "locator": "2026 pre-general report, in-kind schedule, Vantage Data Centers Management Company, LLC",
    "period": "Through October 14, 2026",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "amount": 5606.46,
    "amountLabel": "$5,606.46",
    "unit": "USD in-kind campaign support",
    "moneyKind": "none"
  },
  {
    "id": "ballot-building-future-ohio-opportunity-bay-inkind",
    "source": "building-future-ohio",
    "target": "opportunity-bay",
    "type": "sponsorship",
    "label": "$1,000 donated support",
    "evidence": "Opportunity on the Bay valued shared office space from Building Our Future Ohio at $1,000.",
    "sourceIds": [
      "inv-oregon-amended"
    ],
    "locator": "2026 pre-general report, in-kind schedule, Building Our Future Ohio",
    "period": "September 25, 2026",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "amount": 1000,
    "amountLabel": "$1,000",
    "unit": "USD in-kind campaign support",
    "moneyKind": "none",
    "eventDay": "2026-09-25"
  },
  {
    "id": "ballot-save-grove-city-redrock-strategies",
    "source": "save-grove-city",
    "target": "redrock-strategies",
    "type": "money",
    "label": "$50,080 reported spending",
    "evidence": "Save Grove City reported paying RedRock Strategies $50,080 for three charges covering mail, palm cards and consulting.",
    "sourceIds": [
      "inv-grove-receipts"
    ],
    "locator": "2026 pre-general report, expenditure schedule, RedRock Strategies",
    "period": "October 13, 2026",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "amount": 50080,
    "amountLabel": "$50,080",
    "unit": "USD reported campaign spending",
    "moneyKind": "paid",
    "eventDay": "2026-10-13"
  },
  {
    "id": "ballot-trenton-community-alliance-redrock-strategies",
    "source": "trenton-community-alliance",
    "target": "redrock-strategies",
    "type": "money",
    "label": "$50,070.40 reported spending",
    "evidence": "Trenton Community Alliance reported paying RedRock Strategies $50,070.40 for four charges covering mail, palm cards and digital advertising.",
    "sourceIds": [
      "inv-trenton-receipts"
    ],
    "locator": "2026 pre-general report, expenditure schedule, RedRock Strategies",
    "period": "October 9, 2026",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "amount": 50070.4,
    "amountLabel": "$50,070.40",
    "unit": "USD reported campaign spending",
    "moneyKind": "paid",
    "eventDay": "2026-10-09"
  },
  {
    "id": "ballot-save-grove-city-cygnal",
    "source": "save-grove-city",
    "target": "cygnal",
    "type": "money",
    "label": "$20,600 reported spending",
    "evidence": "Save Grove City reported paying Cygnal $20,600 for a political survey.",
    "sourceIds": [
      "inv-grove-receipts"
    ],
    "locator": "2026 pre-general report, expenditure schedule, Cygnal",
    "period": "Through October 14, 2026",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "amount": 20600,
    "amountLabel": "$20,600",
    "unit": "USD reported campaign spending",
    "moneyKind": "paid"
  },
  {
    "id": "ballot-save-grove-city-burges",
    "source": "save-grove-city",
    "target": "burges",
    "type": "money",
    "label": "$5,000 reported spending",
    "evidence": "Save Grove City reported paying Burges & Burges Strategists $5,000 for consulting.",
    "sourceIds": [
      "inv-grove-receipts"
    ],
    "locator": "2026 pre-general report, expenditure schedule, Burges & Burges Strategists",
    "period": "Through October 14, 2026",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "amount": 5000,
    "amountLabel": "$5,000",
    "unit": "USD reported campaign spending",
    "moneyKind": "paid"
  },
  {
    "id": "ballot-save-grove-city-patriot-signage",
    "source": "save-grove-city",
    "target": "patriot-signage",
    "type": "money",
    "label": "$4,869.33 reported spending",
    "evidence": "Save Grove City reported paying Patriot Signage $4,869.33 for signage.",
    "sourceIds": [
      "inv-grove-receipts"
    ],
    "locator": "2026 pre-general report, expenditure schedule, Patriot Signage",
    "period": "Through October 14, 2026",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "amount": 4869.33,
    "amountLabel": "$4,869.33",
    "unit": "USD reported campaign spending",
    "moneyKind": "paid"
  },
  {
    "id": "ballot-save-grove-city-wright-graphic",
    "source": "save-grove-city",
    "target": "wright-graphic",
    "type": "money",
    "label": "$1,477.44 reported spending",
    "evidence": "Save Grove City reported paying Wright Graphic Design $1,477.44 for banners.",
    "sourceIds": [
      "inv-grove-receipts"
    ],
    "locator": "2026 pre-general report, expenditure schedule, Wright Graphic Design",
    "period": "Through October 14, 2026",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "amount": 1477.44,
    "amountLabel": "$1,477.44",
    "unit": "USD reported campaign spending",
    "moneyKind": "paid"
  },
  {
    "id": "ballot-protect-grove-city-vista-print",
    "source": "protect-grove-city",
    "target": "vista-print",
    "type": "money",
    "label": "$1,773.35 reported spending",
    "evidence": "Friends of Protect Grove City reported paying Vista Print $1,773.35 for yard signs.",
    "sourceIds": [
      "inv-protect-grove"
    ],
    "locator": "2026 pre-general report, expenditure schedule, Vista Print",
    "period": "Through October 14, 2026",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "amount": 1773.35,
    "amountLabel": "$1,773.35",
    "unit": "USD reported campaign spending",
    "moneyKind": "paid"
  },
  {
    "id": "ballot-protect-grove-city-staples",
    "source": "protect-grove-city",
    "target": "staples",
    "type": "money",
    "label": "$324 reported spending",
    "evidence": "Friends of Protect Grove City reported paying Staples $324 for four yard banners.",
    "sourceIds": [
      "inv-protect-grove"
    ],
    "locator": "2026 pre-general report, expenditure schedule, Staples",
    "period": "Through October 14, 2026",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "amount": 324,
    "amountLabel": "$324",
    "unit": "USD reported campaign spending",
    "moneyKind": "paid"
  },
  {
    "id": "ballot-opportunity-bay-link-public-affairs",
    "source": "opportunity-bay",
    "target": "link-public-affairs",
    "type": "money",
    "label": "$115,000 reported spending",
    "evidence": "Opportunity on the Bay reported paying Link Public Affairs $115,000 for campaign services.",
    "sourceIds": [
      "inv-oregon-amended"
    ],
    "locator": "2026 pre-general report, expenditure schedule, Link Public Affairs",
    "period": "October 7, 2026",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "amount": 115000,
    "amountLabel": "$115,000",
    "unit": "USD reported campaign spending",
    "moneyKind": "paid",
    "eventDay": "2026-10-07"
  },
  {
    "id": "ballot-building-future-ohio-thread-marketing",
    "source": "building-future-ohio",
    "target": "thread-marketing",
    "type": "money",
    "label": "$40,000 reported spending",
    "evidence": "Building Our Future Ohio reported paying Thread Marketing $40,000 for digital and connected-TV advertising.",
    "sourceIds": [
      "inv-oregon-building"
    ],
    "locator": "2026 pre-general report, expenditure schedule, Thread Marketing",
    "period": "October 14, 2026",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "amount": 40000,
    "amountLabel": "$40,000",
    "unit": "USD reported campaign spending",
    "moneyKind": "paid",
    "eventDay": "2026-10-14"
  },
  {
    "id": "hartman-parcel",
    "source": "magellan-enterprises",
    "target": "hartman-farm",
    "type": "ownership",
    "label": "Owns the Hartman Farm parcel",
    "evidence": "Franklin County identifies Magellan Enterprises as the parcel owner. Google’s name also appears on the tax bill.",
    "sourceIds": [
      "inv-hartman-tax-bill",
      "inv-hartman"
    ],
    "locator": "Parcel 510-180711-00, current owner and billing name",
    "period": "Tax year 2025",
    "caseId": "datacenters",
    "status": "documented",
    "historical": false,
    "reportId": "hartman-farm"
  },
  {
    "id": "google-hartman",
    "source": "google",
    "target": "hartman-farm",
    "type": "affiliation",
    "label": "Columbus data center campus",
    "evidence": "The state identifies Magellan as Google’s project company. The county tax record links Google to the Columbus parcel.",
    "sourceIds": [
      "inv-hartman",
      "inv-hartman-tax-bill"
    ],
    "locator": "State investment report linked in the opening section and county parcel record",
    "period": "2021–2026",
    "caseId": "datacenters",
    "status": "documented",
    "historical": false,
    "reportId": "hartman-farm"
  },
  {
    "id": "hartman-compensation",
    "source": "magellan-enterprises",
    "target": "hamilton-local",
    "type": "contract",
    "label": "School compensation condition",
    "evidence": "The district conditioned its approval on a separate agreement with a $600,000 annual base payment. The condition alone does not count as a paid receipt.",
    "sourceIds": [
      "inv-hartman-schools",
      "inv-hartman-incentive"
    ],
    "locator": "School resolution § 2 and city fact sheet p. 4",
    "period": "2021",
    "caseId": "datacenters",
    "status": "commitment",
    "historical": true,
    "amount": 600000,
    "amountLabel": "$600,000",
    "unit": "USD annual base under the compensation terms",
    "moneyKind": "conditional",
    "reportId": "hartman-farm"
  },
  {
    "id": "hartman-school-consent",
    "source": "hamilton-local",
    "target": "hartman-farm",
    "type": "control",
    "label": "School board consent",
    "evidence": "The school board required a compensation agreement before consenting to the proposed exemption.",
    "sourceIds": [
      "inv-hartman-schools"
    ],
    "locator": "Board resolution § 2",
    "period": "2021",
    "caseId": "datacenters",
    "status": "authorized",
    "historical": true,
    "reportId": "hartman-farm"
  },
  {
    "id": "hartman-neighborhood",
    "source": "far-south-area",
    "target": "hartman-farm",
    "type": "opposition",
    "label": "Advisory vote against rezoning",
    "evidence": "The commission voted 7–4 against the rezoning. Council retained the final decision.",
    "sourceIds": [
      "inv-hartman-rezoning",
      "inv-hartman"
    ],
    "locator": "Area commission letter, p. 10",
    "period": "2021",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "reportId": "hartman-farm"
  },
  {
    "id": "hartman-tax-payment",
    "source": "magellan-enterprises",
    "target": "county",
    "type": "money",
    "label": "$1,452,100.18 paid on the parcel",
    "evidence": "Franklin County’s bill shows that Magellan paid $1,452,100.18 in 2026 for the 2025 tax year. The exemption covered qualifying improvements.",
    "sourceIds": [
      "inv-hartman-tax-bill",
      "inv-hartman"
    ],
    "locator": "Parcel 510-180711-00, tax summary and payment history",
    "period": "2026",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "amount": 1452100.18,
    "amountLabel": "$1,452,100.18",
    "unit": "USD paid parcel charges",
    "moneyKind": "paid",
    "reportId": "hartman-farm"
  },
  {
    "id": "hartman-tax-share",
    "source": "county",
    "target": "hamilton-local",
    "type": "money",
    "label": "About $718,000 allocated to schools",
    "evidence": "The district’s share of the settled Hartman Farm bill was about $718,000. That share comes from the $1,452,100.18 total and is separate from the compensation agreement.",
    "sourceIds": [
      "inv-hartman",
      "inv-hartman-tax-bill"
    ],
    "locator": "Parcel charges, county allocation by taxing body",
    "period": "2025 tax bill, paid in 2026",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "amount": 718000,
    "amountLabel": "$718,000",
    "unit": "USD approximate share of paid charges",
    "amountIncludedIn": "hartman-tax-payment",
    "moneyKind": "allocation",
    "reportId": "hartman-farm"
  },
  {
    "id": "adopt-0520-2021",
    "source": "council",
    "target": "columbus-0520-2021",
    "type": "control",
    "label": "Council approval · 6–1",
    "evidence": "Council approved 0520-2021 by a vote of 6–1. Emmanuel V. Remy made the motion and Elizabeth Brown seconded it.",
    "sourceIds": [
      "hartman-cra-2021",
      "inv-hartman-roll-call"
    ],
    "locator": "0520-2021, action history and recorded vote",
    "period": "March 22, 2021",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "eventDay": "2021-03-22",
    "reportId": "hartman-farm"
  },
  {
    "id": "roll-0520-2021-elizabeth-brown",
    "source": "elizabeth-brown",
    "target": "columbus-0520-2021",
    "type": "control",
    "label": "Seconded 0520-2021",
    "evidence": "Elizabeth Brown seconded the motion and voted yes on the Hartman Farm tax exemption.",
    "sourceIds": [
      "inv-hartman-roll-call",
      "hartman-cra-2021"
    ],
    "locator": "0520-2021, Elizabeth Brown, Affirmative. Recorded vote.",
    "period": "March 22, 2021",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "context": "Council approved 0520-2021 by a vote of 6–1.",
    "eventDay": "2021-03-22",
    "reportId": "hartman-farm"
  },
  {
    "id": "roll-0520-2021-mitchell-j-brown",
    "source": "mitchell-j-brown",
    "target": "columbus-0520-2021",
    "type": "control",
    "label": "Voted yes on 0520-2021",
    "evidence": "Mitchell J. Brown voted yes on the Hartman Farm tax exemption.",
    "sourceIds": [
      "inv-hartman-roll-call",
      "hartman-cra-2021"
    ],
    "locator": "0520-2021, Mitchell Brown, Affirmative. Recorded vote.",
    "period": "March 22, 2021",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "context": "Council approved 0520-2021 by a vote of 6–1.",
    "eventDay": "2021-03-22",
    "reportId": "hartman-farm"
  },
  {
    "id": "roll-0520-2021-dorans",
    "source": "dorans",
    "target": "columbus-0520-2021",
    "type": "control",
    "label": "Voted yes on 0520-2021",
    "evidence": "Rob Dorans voted yes on the Hartman Farm tax exemption.",
    "sourceIds": [
      "inv-hartman-roll-call",
      "hartman-cra-2021"
    ],
    "locator": "0520-2021, Rob Dorans, Affirmative. Recorded vote.",
    "period": "March 22, 2021",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "context": "Council approved 0520-2021 by a vote of 6–1.",
    "eventDay": "2021-03-22",
    "reportId": "hartman-farm"
  },
  {
    "id": "roll-0520-2021-shayla-favor",
    "source": "shayla-favor",
    "target": "columbus-0520-2021",
    "type": "control",
    "label": "Voted no on 0520-2021",
    "evidence": "Shayla Favor voted no on the Hartman Farm tax exemption.",
    "sourceIds": [
      "inv-hartman-roll-call",
      "hartman-cra-2021"
    ],
    "locator": "0520-2021, Shayla Favor, Negative. Recorded vote.",
    "period": "March 22, 2021",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "context": "Council approved 0520-2021 by a vote of 6–1.",
    "eventDay": "2021-03-22",
    "reportId": "hartman-farm"
  },
  {
    "id": "roll-0520-2021-emmanuel-remy",
    "source": "emmanuel-remy",
    "target": "columbus-0520-2021",
    "type": "control",
    "label": "Moved approval of 0520-2021",
    "evidence": "Emmanuel Remy moved to approve 0520-2021 and voted yes. the Hartman Farm tax exemption.",
    "sourceIds": [
      "inv-hartman-roll-call",
      "hartman-cra-2021"
    ],
    "locator": "0520-2021, Emmanuel V. Remy, Affirmative. Recorded vote.",
    "period": "March 22, 2021",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "context": "Council approved 0520-2021 by a vote of 6–1.",
    "eventDay": "2021-03-22",
    "reportId": "hartman-farm"
  },
  {
    "id": "roll-0520-2021-priscilla-tyson",
    "source": "priscilla-tyson",
    "target": "columbus-0520-2021",
    "type": "control",
    "label": "Voted yes on 0520-2021",
    "evidence": "Priscilla Tyson voted yes on the Hartman Farm tax exemption.",
    "sourceIds": [
      "inv-hartman-roll-call",
      "hartman-cra-2021"
    ],
    "locator": "0520-2021, Priscilla Tyson, Affirmative. Recorded vote.",
    "period": "March 22, 2021",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "context": "Council approved 0520-2021 by a vote of 6–1.",
    "eventDay": "2021-03-22",
    "reportId": "hartman-farm"
  },
  {
    "id": "roll-0520-2021-hardin",
    "source": "hardin",
    "target": "columbus-0520-2021",
    "type": "control",
    "label": "Voted yes on 0520-2021",
    "evidence": "Shannon Hardin voted yes on the Hartman Farm tax exemption.",
    "sourceIds": [
      "inv-hartman-roll-call",
      "hartman-cra-2021"
    ],
    "locator": "0520-2021, Shannon G. Hardin, Affirmative. Recorded vote.",
    "period": "March 22, 2021",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "context": "Council approved 0520-2021 by a vote of 6–1.",
    "eventDay": "2021-03-22",
    "reportId": "hartman-farm"
  },
  {
    "id": "hartman-ordinance-site",
    "source": "columbus-0520-2021",
    "target": "hartman-farm",
    "type": "influence",
    "label": "Exemption on new construction",
    "evidence": "The city approved an exemption tied to at least $300 million in investment and 20 new full-time jobs.",
    "sourceIds": [
      "inv-hartman-roll-call",
      "inv-hartman-incentive"
    ],
    "locator": "0520-2021, title and project terms",
    "period": "March 22, 2021",
    "caseId": "datacenters",
    "status": "authorized",
    "historical": true,
    "eventDay": "2021-03-22",
    "reportId": "hartman-farm"
  },
  {
    "id": "new-albany-water",
    "source": "new-albany-city",
    "target": "city",
    "type": "contract",
    "label": "Water, sewer and revenue sharing",
    "evidence": "The 2022 agreement calls for Columbus to receive 26% of qualifying net municipal income tax in the expansion area for 40 years. Earlier agreements also remain in effect.",
    "sourceIds": [
      "inv-new-albany-terms"
    ],
    "locator": "2165-2022, development equity and service provisions",
    "period": "2022",
    "caseId": "datacenters",
    "status": "authorized",
    "historical": false
  },
  {
    "id": "new-albany-remittance-2023",
    "source": "new-albany-city",
    "target": "city",
    "type": "money",
    "label": "$1,521,819 shared in 2023",
    "evidence": "New Albany reported paying this amount to Columbus in pledged income taxes. The audit gives a district total without identifying individual companies.",
    "sourceIds": [
      "inv-new-albany-audit-2023"
    ],
    "locator": "PDF p. 140, Oak Grove II pledged revenues",
    "period": "2023",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "amount": 1521819,
    "amountLabel": "$1,521,819",
    "unit": "USD reported revenue sharing",
    "moneyKind": "paid"
  },
  {
    "id": "new-albany-remittance-2024",
    "source": "new-albany-city",
    "target": "city",
    "type": "money",
    "label": "$1,980,614 shared in 2024",
    "evidence": "New Albany reported paying this amount to Columbus in pledged income taxes. The audit gives a district total without identifying individual companies.",
    "sourceIds": [
      "inv-new-albany-audit-2024"
    ],
    "locator": "Note 17(F), PDF p. 135, Oak Grove II pledged revenues",
    "period": "2024",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "amount": 1980614,
    "amountLabel": "$1,980,614",
    "unit": "USD reported revenue sharing",
    "moneyKind": "paid"
  },
  {
    "id": "new-albany-fund",
    "source": "new-albany-city",
    "target": "fund-2237",
    "type": "contract",
    "label": "Dedicated city fund for shared revenue",
    "evidence": "Columbus created the Neighborhood Economic Development Fund for revenue arising from agreements with New Albany.",
    "sourceIds": [
      "inv-fund-2237"
    ],
    "locator": "2994-2017, statement of purpose",
    "period": "2017",
    "caseId": "datacenters",
    "status": "documented",
    "historical": false
  },
  {
    "id": "water-project-city",
    "source": "city-water-power",
    "target": "home-road-water",
    "type": "control",
    "label": "New treatment capacity",
    "evidence": "Columbus authorized site preparation and construction management for the new treatment plant.",
    "sourceIds": [
      "inv-home-road-work",
      "inv-jacobs-water"
    ],
    "locator": "3267-2024 and 1555-2024, project descriptions",
    "period": "2024",
    "caseId": "datacenters",
    "status": "documented",
    "historical": false
  },
  {
    "id": "water-pledge",
    "source": "city-water-power",
    "target": "owda",
    "type": "contract",
    "label": "Water fees pledged for repayment",
    "evidence": "The repayment ordinance identifies water-service revenues as the source for paying back the project loan.",
    "sourceIds": [
      "inv-home-road-debt"
    ],
    "locator": "0859-2024, dedicated repayment source",
    "period": "2024",
    "caseId": "datacenters",
    "status": "authorized",
    "historical": false
  },
  {
    "id": "water-interest",
    "source": "owda",
    "target": "home-road-water",
    "type": "money",
    "label": "Authorized $10 million to lower interest costs",
    "evidence": "The authority approved Strategic Initiatives Fund money to reduce interest on fourth-plant borrowing. Projected lifetime savings measure a different part of the same financing decision.",
    "sourceIds": [
      "inv-owda-interest"
    ],
    "locator": "May meeting book, PDF pp. 8–10",
    "period": "May 2026",
    "caseId": "datacenters",
    "status": "authorized",
    "historical": true,
    "amount": 10000000,
    "amountLabel": "$10,000,000",
    "unit": "USD authorized interest support",
    "amountIsUpperBound": true
  },
  {
    "id": "home-site-cap",
    "source": "home-road-water",
    "target": "kokosing-industrial",
    "type": "contract",
    "label": "Site preparation contract",
    "evidence": "Council authorized up to $107,626,136.01 for site preparation. The loan register reports individual draws against this work.",
    "sourceIds": [
      "inv-home-road-work",
      "inv-owda-home-road"
    ],
    "locator": "3267-2024 and account 11177, contractor A",
    "period": "2024",
    "caseId": "datacenters",
    "status": "authorized",
    "historical": true,
    "amount": 107626136.01,
    "amountLabel": "$107,626,136.01",
    "unit": "USD contract ceiling",
    "amountIsUpperBound": true
  },
  {
    "id": "home-site-draws",
    "source": "owda",
    "target": "kokosing-industrial",
    "type": "money",
    "label": "18 dated draws for site preparation",
    "evidence": "Account 11177 lists $63,279,351.18 in posted disbursements with paid dates from May 15, 2025 through October 29, 2026 on the site preparation line.",
    "sourceIds": [
      "inv-owda-home-road",
      "inv-home-road-work"
    ],
    "locator": "Loan 11177, contractor line A, paid transactions",
    "period": "May 2025–October 2026",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "amount": 63279351.18,
    "amountLabel": "$63,279,351.18",
    "unit": "USD project disbursements on contractor line A",
    "moneyKind": "paid"
  },
  {
    "id": "jacobs-plant",
    "source": "home-road-water",
    "target": "jacobs-engineering",
    "type": "contract",
    "label": "Construction management",
    "evidence": "Columbus authorized Jacobs Engineering Group to manage construction of the fourth treatment plant.",
    "sourceIds": [
      "inv-jacobs-water"
    ],
    "locator": "1555-2024, title and scope",
    "period": "2024",
    "caseId": "datacenters",
    "status": "authorized",
    "historical": true,
    "amount": 45000000,
    "amountLabel": "$45,000,000",
    "unit": "USD spending authority",
    "amountIsUpperBound": true
  },
  {
    "id": "jacobs-water-cleared",
    "source": "city",
    "target": "jacobs-engineering",
    "type": "money",
    "label": "$485,861.12 construction management payment",
    "evidence": "City check 716422 cleared November 9 for invoice C6A32500-026 on the Home Road project. A reimbursement request to the state refers to the same cost.",
    "sourceIds": [
      "inv-jacobs-water",
      "inv-ledger-vendorinvoicejournals-2026",
      "inv-ledger-bankcheques-2026"
    ],
    "locator": "PO461007, invoice C6A32500-026 and check 716422",
    "period": "November 9, 2026",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "amount": 485861.12,
    "amountLabel": "$485,861.12",
    "unit": "USD cleared payment",
    "moneyKind": "paid",
    "eventDay": "2026-11-09"
  },
  {
    "id": "fund-2237-2026",
    "source": "fund-2237",
    "target": "one-columbus",
    "type": "money",
    "label": "Council reduced the grant to $700,000",
    "evidence": "Council amended a $1 million proposal and authorized $700,000 for One Columbus from Fund 2237.",
    "sourceIds": [
      "inv-one-columbus-2026",
      "inv-one-columbus-accounting"
    ],
    "locator": "2827-2026, November 16 amendment and revised accounting",
    "period": "November 16, 2026",
    "caseId": "datacenters",
    "status": "authorized",
    "historical": true,
    "amount": 700000,
    "amountLabel": "$700,000",
    "unit": "USD amended grant ceiling",
    "amountIsUpperBound": true,
    "eventDay": "2026-11-16"
  },
  {
    "id": "one-columbus-paid",
    "source": "city",
    "target": "one-columbus",
    "type": "money",
    "label": "2025 grant payment cleared",
    "evidence": "Check 667091 cleared December 9, 2025. The invoice charged $500,000 to Fund 2237 and $800,000 to the General Fund. Both portions belong to this one payment.",
    "sourceIds": [
      "inv-one-columbus-2025",
      "inv-ledger-vendortransactions-2025",
      "inv-ledger-bankcheques-2025",
      "inv-ledger-vendorinvoicejournals-2025"
    ],
    "locator": "PO537853, invoice 2025-OC-1697 and check 667091",
    "period": "December 9, 2025",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "amount": 1300000,
    "amountLabel": "$1,300,000",
    "unit": "USD cleared grant payment",
    "moneyKind": "paid",
    "eventDay": "2025-12-09"
  },
  {
    "id": "one-fund-share",
    "source": "fund-2237",
    "target": "one-columbus",
    "type": "money",
    "label": "Fund 2237 share of the 2025 grant",
    "evidence": "Columbus allocated $500,000 of its 2025 grant to the economic development fund. The other $800,000 came from the General Fund.",
    "sourceIds": [
      "inv-one-columbus-2025",
      "inv-ledger-vendorinvoicejournals-2025"
    ],
    "locator": "2100-2025, §§ 2–4 and invoice 2025-OC-1697",
    "period": "2025",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true,
    "amount": 500000,
    "amountLabel": "$500,000",
    "unit": "USD allocation within the grant payment",
    "amountIncludedIn": "one-columbus-paid",
    "moneyKind": "allocation"
  },
  {
    "id": "surcharge-rules",
    "source": "water-rate-review",
    "target": "water-surcharge",
    "type": "influence",
    "label": "A two-part test for commercial accounts",
    "evidence": "The proposal requires a monthly average of at least 100 CCF and a highest month of at least twice the average.",
    "sourceIds": [
      "inv-water-tariff"
    ],
    "locator": "Chapter 1105 proposal, pp. 2–4",
    "period": "November 2026 proposal",
    "caseId": "datacenters",
    "status": "commitment",
    "historical": false
  },
  {
    "id": "surcharge-accounts",
    "source": "large-water-users",
    "target": "water-surcharge",
    "type": "affiliation",
    "label": "Accounts in the city model",
    "evidence": "Utility staff modeled about 426 commercial accounts under the thresholds. An account’s billing history determines whether it qualifies.",
    "sourceIds": [
      "inv-water-hearing",
      "inv-water-tariff"
    ],
    "locator": "Customer and surcharge estimates, November 12 presentation",
    "period": "November 2026 model",
    "caseId": "datacenters",
    "status": "documented",
    "historical": false
  },
  {
    "id": "cmm-join",
    "source": "mckesson",
    "target": "covermymeds",
    "type": "affiliation",
    "label": "Parties to the same incentive agreement",
    "evidence": "The city names both McKesson and CoverMyMeds in the amendment to its Enterprise Zone Agreement.",
    "sourceIds": [
      "inv-cmm-eza"
    ],
    "locator": "1533-2025, title and parties",
    "period": "June 23, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": false,
    "eventDay": "2025-06-23"
  },
  {
    "id": "cmm-tirc",
    "source": "columbus-tirc",
    "target": "cmm-zone",
    "type": "control",
    "label": "Noncompliance finding for 2025",
    "evidence": "The review council recommended continuing the agreement and requesting a jobs plan within 60 days of receipt of a certified letter. City Council accepted the recommendations November 16.",
    "sourceIds": [
      "inv-tirc-2026",
      "inv-cmm-eza",
      "inv-tirc-resolution"
    ],
    "locator": "August 21 summary p. 2, EZA 023-19-03. Resolution 0252X-2026.",
    "period": "August 21, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2026-08-21"
  },
  {
    "id": "zone-party-mk1-property",
    "source": "mk1-property",
    "target": "cmm-zone",
    "type": "contract",
    "label": "Named in the enterprise zone agreement",
    "evidence": "MK 1 Property Company LLC is a named party in the city’s authorization to amend the property tax agreement.",
    "sourceIds": [
      "inv-cmm-eza"
    ],
    "locator": "1533-2025, title and parties",
    "period": "June 23, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-06-23"
  },
  {
    "id": "zone-party-mk2-property",
    "source": "mk2-property",
    "target": "cmm-zone",
    "type": "contract",
    "label": "Named in the enterprise zone agreement",
    "evidence": "MK 2 Property Company, LLC is a named party in the city’s authorization to amend the property tax agreement.",
    "sourceIds": [
      "inv-cmm-eza"
    ],
    "locator": "1533-2025, title and parties",
    "period": "June 23, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-06-23"
  },
  {
    "id": "zone-party-covermymeds",
    "source": "covermymeds",
    "target": "cmm-zone",
    "type": "contract",
    "label": "Named in the enterprise zone agreement",
    "evidence": "CoverMyMeds LLC is a named party in the city’s authorization to amend the property tax agreement.",
    "sourceIds": [
      "inv-cmm-eza"
    ],
    "locator": "1533-2025, title and parties",
    "period": "June 23, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-06-23"
  },
  {
    "id": "zone-party-mckesson",
    "source": "mckesson",
    "target": "cmm-zone",
    "type": "contract",
    "label": "Named in the enterprise zone agreement",
    "evidence": "McKesson Corporation is a named party in the city’s authorization to amend the property tax agreement.",
    "sourceIds": [
      "inv-cmm-eza"
    ],
    "locator": "1533-2025, title and parties",
    "period": "June 23, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-06-23"
  },
  {
    "id": "jgi-covermymeds",
    "source": "covermymeds",
    "target": "cmm-jobs",
    "type": "affiliation",
    "label": "Existing payroll entity",
    "evidence": "CoverMyMeds LLC was the existing participant in the jobs growth column.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "locator": "Exhibit A, row 1, JGI column. 1532-2025, §§ 1–3.",
    "period": "June 23, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-06-23"
  },
  {
    "id": "jgi-mckesson",
    "source": "mckesson",
    "target": "cmm-jobs",
    "type": "affiliation",
    "label": "Listed for addition",
    "evidence": "McKesson Corporation appears in the jobs growth column as a proposed addition. Council authorized the amendment subject to signatures.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "locator": "Exhibit A, row 2, JGI column. 1532-2025, §§ 1–3.",
    "period": "June 23, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-06-23"
  },
  {
    "id": "jgi-biologics-inc",
    "source": "biologics-inc",
    "target": "cmm-jobs",
    "type": "affiliation",
    "label": "Listed for addition",
    "evidence": "Biologics, Inc. appears in the jobs growth column as a proposed addition. Council authorized the amendment subject to signatures.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "locator": "Exhibit A, row 3, JGI column. 1532-2025, §§ 1–3.",
    "period": "June 23, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-06-23"
  },
  {
    "id": "jgi-covermymeds-pharmacy-llc",
    "source": "covermymeds-pharmacy-llc",
    "target": "cmm-jobs",
    "type": "affiliation",
    "label": "Listed for addition",
    "evidence": "CoverMyMeds Pharmacy LLC appears in the jobs growth column as a proposed addition. Council authorized the amendment subject to signatures.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "locator": "Exhibit A, row 4, JGI column. 1532-2025, §§ 1–3.",
    "period": "June 23, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-06-23"
  },
  {
    "id": "jgi-genospace-llc",
    "source": "genospace-llc",
    "target": "cmm-jobs",
    "type": "affiliation",
    "label": "Listed for addition",
    "evidence": "Genospace, LLC appears in the jobs growth column as a proposed addition. Council authorized the amendment subject to signatures.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "locator": "Exhibit A, row 5, JGI column. 1532-2025, §§ 1–3.",
    "period": "June 23, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-06-23"
  },
  {
    "id": "jgi-intrafusion-holding-corp",
    "source": "intrafusion-holding-corp",
    "target": "cmm-jobs",
    "type": "affiliation",
    "label": "Listed for addition",
    "evidence": "Intrafusion Holding Corp. appears in the jobs growth column as a proposed addition. Council authorized the amendment subject to signatures.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "locator": "Exhibit A, row 6, JGI column. 1532-2025, §§ 1–3.",
    "period": "June 23, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-06-23"
  },
  {
    "id": "jgi-macro-helix-llc",
    "source": "macro-helix-llc",
    "target": "cmm-jobs",
    "type": "affiliation",
    "label": "Listed for addition",
    "evidence": "Macro Helix LLC appears in the jobs growth column as a proposed addition. Council authorized the amendment subject to signatures.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "locator": "Exhibit A, row 7, JGI column. 1532-2025, §§ 1–3.",
    "period": "June 23, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-06-23"
  },
  {
    "id": "jgi-masters-drug-company-inc",
    "source": "masters-drug-company-inc",
    "target": "cmm-jobs",
    "type": "affiliation",
    "label": "Listed for addition",
    "evidence": "Masters Drug Company, Inc. appears in the jobs growth column as a proposed addition. Council authorized the amendment subject to signatures.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "locator": "Exhibit A, row 8, JGI column. 1532-2025, §§ 1–3.",
    "period": "June 23, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-06-23"
  },
  {
    "id": "jgi-mckesson-compile-inc",
    "source": "mckesson-compile-inc",
    "target": "cmm-jobs",
    "type": "affiliation",
    "label": "Listed for addition",
    "evidence": "McKesson Compile, Inc. appears in the jobs growth column as a proposed addition. Council authorized the amendment subject to signatures.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "locator": "Exhibit A, row 9, JGI column. 1532-2025, §§ 1–3.",
    "period": "June 23, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-06-23"
  },
  {
    "id": "jgi-mckesson-high-volume-solutions-inc",
    "source": "mckesson-high-volume-solutions-inc",
    "target": "cmm-jobs",
    "type": "affiliation",
    "label": "Listed for addition",
    "evidence": "McKesson High Volume Solutions Inc. appears in the jobs growth column as a proposed addition. Council authorized the amendment subject to signatures.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "locator": "Exhibit A, row 10, JGI column. 1532-2025, §§ 1–3.",
    "period": "June 23, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-06-23"
  },
  {
    "id": "jgi-mckesson-medical-surgical-inc",
    "source": "mckesson-medical-surgical-inc",
    "target": "cmm-jobs",
    "type": "affiliation",
    "label": "Listed for addition",
    "evidence": "McKesson Medical-Surgical Inc. appears in the jobs growth column as a proposed addition. Council authorized the amendment subject to signatures.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "locator": "Exhibit A, row 11, JGI column. 1532-2025, §§ 1–3.",
    "period": "June 23, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-06-23"
  },
  {
    "id": "jgi-mckesson-medical-surgical-minnesota-supply-inc",
    "source": "mckesson-medical-surgical-minnesota-supply-inc",
    "target": "cmm-jobs",
    "type": "affiliation",
    "label": "Listed for addition",
    "evidence": "McKesson Medical-Surgical Minnesota Supply Inc. appears in the jobs growth column as a proposed addition. Council authorized the amendment subject to signatures.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "locator": "Exhibit A, row 12, JGI column. 1532-2025, §§ 1–3.",
    "period": "June 23, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-06-23"
  },
  {
    "id": "jgi-mckesson-medical-surgical-supply-chain-services-llc",
    "source": "mckesson-medical-surgical-supply-chain-services-llc",
    "target": "cmm-jobs",
    "type": "affiliation",
    "label": "Listed for addition",
    "evidence": "McKesson Medical-Surgical Supply Chain Services LLC appears in the jobs growth column as a proposed addition. Council authorized the amendment subject to signatures.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "locator": "Exhibit A, row 13, JGI column. 1532-2025, §§ 1–3.",
    "period": "June 23, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-06-23"
  },
  {
    "id": "jgi-mckesson-pharmacy-systems-llc",
    "source": "mckesson-pharmacy-systems-llc",
    "target": "cmm-jobs",
    "type": "affiliation",
    "label": "Listed for addition",
    "evidence": "McKesson Pharmacy Systems LLC appears in the jobs growth column as a proposed addition. Council authorized the amendment subject to signatures.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "locator": "Exhibit A, row 14, JGI column. 1532-2025, §§ 1–3.",
    "period": "June 23, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-06-23"
  },
  {
    "id": "jgi-mckesson-plasma-and-biologics-llc",
    "source": "mckesson-plasma-and-biologics-llc",
    "target": "cmm-jobs",
    "type": "affiliation",
    "label": "Listed for addition",
    "evidence": "McKesson Plasma and Biologics LLC appears in the jobs growth column as a proposed addition. Council authorized the amendment subject to signatures.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "locator": "Exhibit A, row 15, JGI column. 1532-2025, §§ 1–3.",
    "period": "June 23, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-06-23"
  },
  {
    "id": "jgi-mckesson-sourcing-services-inc",
    "source": "mckesson-sourcing-services-inc",
    "target": "cmm-jobs",
    "type": "affiliation",
    "label": "Listed for addition",
    "evidence": "McKesson Sourcing Services Inc. appears in the jobs growth column as a proposed addition. Council authorized the amendment subject to signatures.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "locator": "Exhibit A, row 16, JGI column. 1532-2025, §§ 1–3.",
    "period": "June 23, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-06-23"
  },
  {
    "id": "jgi-mckesson-specialty-care-distribution-llc",
    "source": "mckesson-specialty-care-distribution-llc",
    "target": "cmm-jobs",
    "type": "affiliation",
    "label": "Listed for addition",
    "evidence": "McKesson Specialty Care Distribution LLC appears in the jobs growth column as a proposed addition. Council authorized the amendment subject to signatures.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "locator": "Exhibit A, row 17, JGI column. 1532-2025, §§ 1–3.",
    "period": "June 23, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-06-23"
  },
  {
    "id": "jgi-mckesson-specialty-health-pharmaceutical-biotech-solutions-llc",
    "source": "mckesson-specialty-health-pharmaceutical-biotech-solutions-llc",
    "target": "cmm-jobs",
    "type": "affiliation",
    "label": "Listed for addition",
    "evidence": "McKesson Specialty Health Pharmaceutical & Biotech Solutions, LLC appears in the jobs growth column as a proposed addition. Council authorized the amendment subject to signatures.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "locator": "Exhibit A, row 18, JGI column. 1532-2025, §§ 1–3.",
    "period": "June 23, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-06-23"
  },
  {
    "id": "jgi-mckesson-specialty-health-technology-products-llc",
    "source": "mckesson-specialty-health-technology-products-llc",
    "target": "cmm-jobs",
    "type": "affiliation",
    "label": "Listed for addition",
    "evidence": "McKesson Specialty Health Technology Products LLC appears in the jobs growth column as a proposed addition. Council authorized the amendment subject to signatures.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "locator": "Exhibit A, row 19, JGI column. 1532-2025, §§ 1–3.",
    "period": "June 23, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-06-23"
  },
  {
    "id": "jgi-ndchealth-corporation",
    "source": "ndchealth-corporation",
    "target": "cmm-jobs",
    "type": "affiliation",
    "label": "Listed for addition",
    "evidence": "NDCHealth Corporation appears in the jobs growth column as a proposed addition. Council authorized the amendment subject to signatures.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "locator": "Exhibit A, row 20, JGI column. 1532-2025, §§ 1–3.",
    "period": "June 23, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-06-23"
  },
  {
    "id": "jgi-ontada-llc",
    "source": "ontada-llc",
    "target": "cmm-jobs",
    "type": "affiliation",
    "label": "Listed for addition",
    "evidence": "Ontada, LLC appears in the jobs growth column as a proposed addition. Council authorized the amendment subject to signatures.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "locator": "Exhibit A, row 21, JGI column. 1532-2025, §§ 1–3.",
    "period": "June 23, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-06-23"
  },
  {
    "id": "jgi-rx-savings-llc",
    "source": "rx-savings-llc",
    "target": "cmm-jobs",
    "type": "affiliation",
    "label": "Listed for addition",
    "evidence": "Rx Savings, LLC appears in the jobs growth column as a proposed addition. Council authorized the amendment subject to signatures.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "locator": "Exhibit A, row 22, JGI column. 1532-2025, §§ 1–3.",
    "period": "June 23, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-06-23"
  },
  {
    "id": "jgi-rxc-acquisition-company",
    "source": "rxc-acquisition-company",
    "target": "cmm-jobs",
    "type": "affiliation",
    "label": "Listed for addition",
    "evidence": "RxC Acquisition Company appears in the jobs growth column as a proposed addition. Council authorized the amendment subject to signatures.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "locator": "Exhibit A, row 23, JGI column. 1532-2025, §§ 1–3.",
    "period": "June 23, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-06-23"
  },
  {
    "id": "jgi-rxcrossroads-3pl-llc",
    "source": "rxcrossroads-3pl-llc",
    "target": "cmm-jobs",
    "type": "affiliation",
    "label": "Listed for addition",
    "evidence": "RxCrossroads 3PL LLC appears in the jobs growth column as a proposed addition. Council authorized the amendment subject to signatures.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "locator": "Exhibit A, row 24, JGI column. 1532-2025, §§ 1–3.",
    "period": "June 23, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-06-23"
  },
  {
    "id": "jgi-scri-holdings-llc",
    "source": "scri-holdings-llc",
    "target": "cmm-jobs",
    "type": "affiliation",
    "label": "Listed for addition",
    "evidence": "SCRI Holdings LLC appears in the jobs growth column as a proposed addition. Council authorized the amendment subject to signatures.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "locator": "Exhibit A, row 25, JGI column. 1532-2025, §§ 1–3.",
    "period": "June 23, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-06-23"
  },
  {
    "id": "jgi-strategic-health-alliance-ii-inc",
    "source": "strategic-health-alliance-ii-inc",
    "target": "cmm-jobs",
    "type": "affiliation",
    "label": "Listed for addition",
    "evidence": "Strategic Health Alliance II, Inc. appears in the jobs growth column as a proposed addition. Council authorized the amendment subject to signatures.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "locator": "Exhibit A, row 26, JGI column. 1532-2025, §§ 1–3.",
    "period": "June 23, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-06-23"
  },
  {
    "id": "jgi-us-oncology-corporate-inc",
    "source": "us-oncology-corporate-inc",
    "target": "cmm-jobs",
    "type": "affiliation",
    "label": "Listed for addition",
    "evidence": "US Oncology Corporate, Inc. appears in the jobs growth column as a proposed addition. Council authorized the amendment subject to signatures.",
    "sourceIds": [
      "inv-mckesson-exhibit",
      "inv-cmm-jobs"
    ],
    "locator": "Exhibit A, row 27, JGI column. 1532-2025, §§ 1–3.",
    "period": "June 23, 2025",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2025-06-23"
  },
  {
    "id": "jobs-appy141126045",
    "source": "city",
    "target": "covermymeds",
    "type": "money",
    "label": "$332,741.69 jobs incentive",
    "evidence": "The bank register shows clearance on August 25, 2022 for the payroll incentive. The property exemption uses a separate agreement.",
    "sourceIds": [
      "inv-ledger-vendortransactions-2022",
      "inv-ledger-bankcheques-2022",
      "inv-ledger-vendorinvoicejournals-2022",
      "inv-cmm-jobs"
    ],
    "locator": "PO338144 · JGICMM22 · APPY141126045",
    "period": "August 25, 2022",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 332741.69,
    "amountLabel": "$332,741.69",
    "unit": "USD cleared jobs incentive payment",
    "moneyKind": "paid",
    "eventDay": "2022-08-25"
  },
  {
    "id": "jobs-appy141378722",
    "source": "city",
    "target": "covermymeds",
    "type": "money",
    "label": "$595,468.96 jobs incentive",
    "evidence": "The bank register shows clearance on October 20, 2023 for the payroll incentive. The property exemption uses a separate agreement.",
    "sourceIds": [
      "inv-ledger-vendortransactions-2023",
      "inv-ledger-bankcheques-2023",
      "inv-ledger-vendorinvoicejournals-2023",
      "inv-cmm-jobs"
    ],
    "locator": "PO408019 · CMM23 · APPY141378722",
    "period": "October 20, 2023",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 595468.96,
    "amountLabel": "$595,468.96",
    "unit": "USD cleared jobs incentive payment",
    "moneyKind": "paid",
    "eventDay": "2023-10-20"
  },
  {
    "id": "jobs-appy141692839",
    "source": "city",
    "target": "covermymeds",
    "type": "money",
    "label": "$664,240.67 jobs incentive",
    "evidence": "The bank register shows clearance on March 7, 2025 for the payroll incentive. This replacement check covers the voided 2024 warrant.",
    "sourceIds": [
      "inv-ledger-vendortransactions-2025",
      "inv-ledger-bankcheques-2025",
      "inv-ledger-vendorinvoicejournals-2024",
      "inv-cmm-jobs"
    ],
    "locator": "PO460618 · JGICMM-24 · APPY141692839",
    "period": "March 7, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 664240.67,
    "amountLabel": "$664,240.67",
    "unit": "USD cleared jobs incentive payment",
    "moneyKind": "paid",
    "eventDay": "2025-03-07"
  },
  {
    "id": "jobs-appy141843799",
    "source": "city",
    "target": "covermymeds",
    "type": "money",
    "label": "$373,616.65 jobs incentive",
    "evidence": "The bank register shows clearance on November 25, 2025 for the payroll incentive. The property exemption uses a separate agreement.",
    "sourceIds": [
      "inv-ledger-vendortransactions-2025",
      "inv-ledger-bankcheques-2025",
      "inv-ledger-vendorinvoicejournals-2025",
      "inv-cmm-jobs"
    ],
    "locator": "PO532235 · JGI25CMM · APPY141843799",
    "period": "November 25, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 373616.65,
    "amountLabel": "$373,616.65",
    "unit": "USD cleared jobs incentive payment",
    "moneyKind": "paid",
    "eventDay": "2025-11-25"
  },
  {
    "id": "jobs-appy142017156",
    "source": "city",
    "target": "covermymeds",
    "type": "money",
    "label": "$390,572.75 jobs incentive",
    "evidence": "The bank register shows clearance on October 21, 2026 for the payroll incentive. The property exemption uses a separate agreement.",
    "sourceIds": [
      "inv-ledger-vendortransactions-2026",
      "inv-ledger-bankcheques-2026",
      "inv-ledger-vendorinvoicejournals-2026",
      "inv-cmm-jobs"
    ],
    "locator": "PO577817 · JGICMM25 · APPY142017156",
    "period": "October 21, 2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "amount": 390572.75,
    "amountLabel": "$390,572.75",
    "unit": "USD cleared jobs incentive payment",
    "moneyKind": "paid",
    "eventDay": "2026-10-21"
  },
  {
    "id": "flight-county",
    "source": "county",
    "target": "transatlantic-guarantee",
    "type": "partnership",
    "label": "Named in the revenue guarantee plan",
    "evidence": "Franklin County and One Columbus account for $2 million combined in the city’s description.",
    "sourceIds": [
      "inv-transatlantic"
    ],
    "locator": "3517-2026, background and funding terms",
    "period": "December 14, 2026",
    "caseId": "cityhall",
    "status": "commitment",
    "historical": false,
    "eventDay": "2026-12-14"
  },
  {
    "id": "flight-one-columbus",
    "source": "one-columbus",
    "target": "transatlantic-guarantee",
    "type": "partnership",
    "label": "Named in the revenue guarantee plan",
    "evidence": "One Columbus would receive city support and help coordinate funding.",
    "sourceIds": [
      "inv-transatlantic"
    ],
    "locator": "3517-2026, background and funding terms",
    "period": "December 14, 2026",
    "caseId": "cityhall",
    "status": "commitment",
    "historical": false,
    "eventDay": "2026-12-14"
  },
  {
    "id": "flight-jobsohio",
    "source": "jobsohio",
    "target": "transatlantic-guarantee",
    "type": "partnership",
    "label": "Named in the revenue guarantee plan",
    "evidence": "The JobsOhio guarantee covers a shortfall against a revenue target.",
    "sourceIds": [
      "inv-transatlantic"
    ],
    "locator": "3517-2026, background and funding terms",
    "period": "December 14, 2026",
    "caseId": "cityhall",
    "status": "commitment",
    "historical": false,
    "eventDay": "2026-12-14"
  },
  {
    "id": "flight-lufthansa",
    "source": "lufthansa",
    "target": "transatlantic-guarantee",
    "type": "partnership",
    "label": "Named in the revenue guarantee plan",
    "evidence": "The airline would receive support only if revenue fell below the contractual threshold.",
    "sourceIds": [
      "inv-transatlantic"
    ],
    "locator": "3517-2026, background and funding terms",
    "period": "December 14, 2026",
    "caseId": "cityhall",
    "status": "commitment",
    "historical": false,
    "eventDay": "2026-12-14"
  },
  {
    "id": "flight-city",
    "source": "city",
    "target": "one-columbus",
    "type": "contract",
    "label": "Up to $150,000 for the flight guarantee",
    "evidence": "Council authorized an initial installment from the Neighborhood Economic Development Fund. The full $450,000 city plan needs future appropriations.",
    "sourceIds": [
      "inv-transatlantic"
    ],
    "locator": "3517-2026, title and funding plan",
    "period": "December 14, 2026",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "amount": 150000,
    "amountLabel": "$150,000",
    "unit": "USD first installment ceiling",
    "amountIsUpperBound": true,
    "eventDay": "2026-12-14"
  },
  {
    "id": "platform-flock-os",
    "source": "flock",
    "target": "flock-os",
    "type": "affiliation",
    "label": "Named as the software supplier",
    "evidence": "Flock Safety supplies FlockOS, a product Axon identifies in its annual report.",
    "sourceIds": [
      "inv-axon-2025"
    ],
    "locator": "Item 1, Competition, Real Time Crime Center Platform",
    "period": "2025 annual report",
    "caseId": "alpr",
    "status": "documented",
    "historical": false,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "competes-flock-os",
    "source": "fusus",
    "target": "flock-os",
    "type": "affiliation",
    "label": "Competing real-time systems",
    "evidence": "Axon lists FlockOS as a competitor to Fusus in the market for real-time police operations software.",
    "sourceIds": [
      "inv-axon-2025"
    ],
    "locator": "Item 1, Competition, Real Time Crime Center Platform",
    "period": "2025 annual report",
    "caseId": "alpr",
    "status": "documented",
    "historical": false,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "platform-motorola-aware",
    "source": "motorola-vigilant",
    "target": "motorola-aware",
    "type": "affiliation",
    "label": "Named as the software supplier",
    "evidence": "Motorola Solutions / Vigilant supplies CommandCentral Aware, a product Axon identifies in its annual report.",
    "sourceIds": [
      "inv-axon-2025"
    ],
    "locator": "Item 1, Competition, Real Time Crime Center Platform",
    "period": "2025 annual report",
    "caseId": "alpr",
    "status": "documented",
    "historical": false,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "competes-motorola-aware",
    "source": "fusus",
    "target": "motorola-aware",
    "type": "affiliation",
    "label": "Competing real-time systems",
    "evidence": "Axon lists CommandCentral Aware as a competitor to Fusus in the market for real-time police operations software.",
    "sourceIds": [
      "inv-axon-2025"
    ],
    "locator": "Item 1, Competition, Real Time Crime Center Platform",
    "period": "2025 annual report",
    "caseId": "alpr",
    "status": "documented",
    "historical": false,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "competition-flock",
    "source": "axon",
    "target": "flock",
    "type": "affiliation",
    "label": "Competitors in plate readers",
    "evidence": "Axon identified Flock Safety as a competitor in automated license plate recognition in its 2025 annual filing.",
    "sourceIds": [
      "inv-axon-2025"
    ],
    "locator": "Item 1, Competition, license plate recognition",
    "period": "2025 annual report",
    "caseId": "alpr",
    "status": "documented",
    "historical": false,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "competition-motorola-vigilant",
    "source": "axon",
    "target": "motorola-vigilant",
    "type": "affiliation",
    "label": "Competitors in plate readers",
    "evidence": "Axon identified Motorola Solutions / Vigilant as a competitor in automated license plate recognition in its 2025 annual filing.",
    "sourceIds": [
      "inv-axon-2025"
    ],
    "locator": "Item 1, Competition, license plate recognition",
    "period": "2025 annual report",
    "caseId": "alpr",
    "status": "documented",
    "historical": false,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "steel-lodge",
    "source": "brian-steel",
    "target": "fop-lodge-9",
    "type": "leadership",
    "label": "Police union president",
    "evidence": "The September report identified Steel as president of Capital City Lodge 9 when it quoted him about the Flock pause.",
    "sourceIds": [
      "inv-flock-pause"
    ],
    "locator": "September 3 coverage, Brian Steel statement",
    "period": "September 3, 2026",
    "caseId": "alpr",
    "status": "reported",
    "historical": false,
    "eventDay": "2026-09-03",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "myers-funding",
    "source": "tim-myers",
    "target": "flock",
    "type": "influence",
    "label": "Explained expiring grant support",
    "evidence": "Myers told the hearing that grant dollars funded the readers and that renewal would require a new source of city money.",
    "sourceIds": [
      "inv-hearing"
    ],
    "locator": "Public Safety Committee testimony, August 10",
    "period": "August 10, 2026",
    "caseId": "alpr",
    "status": "reported",
    "historical": true,
    "eventDay": "2026-08-10",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "bryant-review",
    "source": "elaine-bryant",
    "target": "flock",
    "type": "influence",
    "label": "Discussed the police review",
    "evidence": "Bryant described learning about the flagged searches on September 1. The city suspended its program two days later.",
    "sourceIds": [
      "inv-flock-pause"
    ],
    "locator": "September 3 report on the police response",
    "period": "September 3, 2026",
    "caseId": "alpr",
    "status": "reported",
    "historical": true,
    "eventDay": "2026-09-03",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "roland-columbus",
    "source": "vaughn-roland",
    "target": "public-safety-committee",
    "type": "influence",
    "label": "Spoke for Flock at the hearing",
    "evidence": "Roland represented Flock in the August hearing and backed stronger safeguards for the system.",
    "sourceIds": [
      "inv-hearing"
    ],
    "locator": "August 10 testimony",
    "period": "August 10, 2026",
    "caseId": "alpr",
    "status": "reported",
    "historical": true,
    "eventDay": "2026-08-10",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "league-moore-remy",
    "source": "emmanuel-remy",
    "target": "shannon-moore",
    "type": "partnership",
    "label": "Discussed community demonstrations",
    "evidence": "Remy described conversations with Moore about public demonstrations of camera technology. Both appear on the National League of Cities roster.",
    "sourceIds": [
      "inv-nlc-body-cameras",
      "inv-council-dec14"
    ],
    "locator": "Council video, 4:41:32. Capstone report, printed p. 31.",
    "period": "December 14, 2026 account",
    "caseId": "alpr",
    "status": "acknowledged",
    "historical": true,
    "reportId": "columbus-after-flock"
  },
  {
    "id": "insight-police",
    "source": "columbus-police",
    "target": "insight-public-sector",
    "type": "contract",
    "label": "Police lease through Insight",
    "evidence": "Public Safety sought a two-year lease on behalf of Columbus police through the state purchasing contract.",
    "sourceIds": [
      "inv-insight-3173"
    ],
    "locator": "3173-2023, background and purchasing authority",
    "period": "November 20, 2023",
    "caseId": "alpr",
    "status": "authorized",
    "historical": true,
    "eventDay": "2023-11-20",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "council-remy-fusus",
    "source": "emmanuel-remy",
    "target": "fusus",
    "type": "influence",
    "label": "Expected rules before activation",
    "evidence": "Remy told Council that he expected privacy rules to be in place before the system went live. The ordinance allowed implementation work to start immediately.",
    "sourceIds": [
      "inv-council-dec14",
      "inv-axon-3360"
    ],
    "locator": "Council video, 4:22:25. Ordinance 3360-2026, p. 3.",
    "period": "December 14, 2026",
    "caseId": "alpr",
    "status": "acknowledged",
    "historical": true,
    "eventDay": "2026-12-14",
    "reportId": "columbus-after-flock"
  },
  {
    "id": "pizzuti-harmer",
    "source": "tom-harmer",
    "target": "pizzuti-solutions",
    "type": "leadership",
    "label": "Returned as senior vice president",
    "evidence": "Pizzuti Solutions announced Harmer’s appointment on August 4, 2025.",
    "sourceIds": [
      "inv-pizzuti-harmer"
    ],
    "locator": "Opening paragraphs",
    "period": "August 4, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2025-08-04"
  },
  {
    "id": "harmer-campus",
    "source": "tom-harmer",
    "target": "public-safety-campus",
    "type": "leadership",
    "label": "Named project executive",
    "evidence": "The company said Harmer would serve as project executive on the Columbus public safety campus.",
    "sourceIds": [
      "inv-pizzuti-harmer"
    ],
    "locator": "Paragraph naming the Public Safety Campus",
    "period": "August 4, 2025",
    "caseId": "cityhall",
    "status": "commitment",
    "historical": true,
    "eventDay": "2025-08-04"
  },
  {
    "id": "pizzuti-order-change",
    "source": "pizzuti-solutions",
    "target": "pizzuti-management",
    "type": "history",
    "label": "Successive campus vendor accounts",
    "evidence": "Columbus recorded the first campus payments under PO526789 to Pizzuti Solutions. PO551303 lists Pizzuti Management. The orders document a change of payee.",
    "sourceIds": [
      "inv-ledger-purchaseorderlinesexpanded-2026",
      "inv-ledger-vendortransactions-2025",
      "inv-ledger-vendortransactions-2026"
    ],
    "locator": "Orders PO526789 and PO551303, accounts 008612 and 054545",
    "period": "2025–2026",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true
  },
  {
    "id": "lead-aecom-city",
    "source": "city-water-power",
    "target": "aecom-technical",
    "type": "contract",
    "label": "Recommended lead program manager",
    "evidence": "The evaluation committee recommended AECOM Technical Services after reviewing six responsive proposals. Council’s initial $10 million authorization depended on financing.",
    "sourceIds": [
      "inv-ord-2586-2026",
      "inv-aecom-utilization"
    ],
    "locator": "2586-2026, bid information and utilization form",
    "period": "October 26, 2026",
    "caseId": "cityhall",
    "status": "authorized",
    "historical": true,
    "eventDay": "2026-10-26"
  },
  {
    "id": "sayre-city-seat",
    "source": "city",
    "target": "stephen-sayre",
    "type": "board",
    "label": "Appointed to represent Columbus",
    "evidence": "Council appointed the mayor’s deputy chief of staff to a city seat on COTA’s board.",
    "sourceIds": [
      "inv-ord-a0088-2025",
      "inv-cota-board"
    ],
    "locator": "A0088-2025 and COTA trustees, term 2025–2028",
    "period": "April 28, 2025",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true,
    "eventDay": "2025-04-28"
  },
  {
    "id": "mayor-office-mentel",
    "source": "city",
    "target": "sean-mentel",
    "type": "board",
    "label": "City appointee to the transit board",
    "evidence": "Council approved Mentel’s reappointment in April 2023. The current roster lists another Columbus term through 2029.",
    "sourceIds": [
      "inv-ord-a0111-2023",
      "inv-cota-board"
    ],
    "locator": "A0111-2023. Board roster, Sean Mentel.",
    "period": "2023 and 2026 terms",
    "caseId": "cityhall",
    "status": "documented",
    "historical": true
  },
  {
    "id": "trenton-challenge",
    "source": "prologis",
    "target": "trenton-17",
    "type": "opposition",
    "label": "Challenged the charter amendment",
    "evidence": "Prologis filed a federal lawsuit challenging the restriction after voters approved it. The filing establishes a challenge and leaves the outcome open.",
    "sourceIds": [
      "inv-trenton-case"
    ],
    "locator": "November 19 report, federal lawsuit",
    "period": "November 2026",
    "caseId": "datacenters",
    "status": "reported",
    "historical": true
  },
  {
    "id": "woodsdale-petition",
    "source": "woods-trenton",
    "target": "trenton-17",
    "type": "endorsement",
    "label": "Gathered petition signatures",
    "evidence": "Woodsdale and Trenton Environmental Resistance helped put the data center restriction on the ballot.",
    "sourceIds": [
      "inv-trenton-results"
    ],
    "locator": "Election results and petition history",
    "period": "2026 election",
    "caseId": "datacenters",
    "status": "reported",
    "historical": true
  },
  {
    "id": "pact-issue",
    "source": "pact-oregon",
    "target": "oregon-25",
    "type": "endorsement",
    "label": "Promoted a yes vote",
    "evidence": "PACT urged Oregon voters to support the charter amendment limiting data center size.",
    "sourceIds": [
      "inv-pact"
    ],
    "locator": "Issue 25 campaign statement and sponsor line",
    "period": "2026 election",
    "caseId": "datacenters",
    "status": "documented",
    "historical": true
  },
  {
    "id": "protect-petition",
    "source": "protect-grove-coalition",
    "target": "grove-28",
    "type": "endorsement",
    "label": "Organized for local restrictions",
    "evidence": "Residents formed the coalition to advocate for limits on data center development in Grove City.",
    "sourceIds": [
      "inv-data-center-ballots"
    ],
    "locator": "Grove City section, interviews with the organizers",
    "period": "2026 election",
    "caseId": "datacenters",
    "status": "reported",
    "historical": true
  },
  {
    "id": "headwaters-project",
    "source": "headwaters-development",
    "target": "city-of-grove-city",
    "type": "affiliation",
    "label": "Preliminary development plans",
    "evidence": "Headwaters submitted preliminary plans for a Grove City data center. The November 2 account described those plans as preliminary.",
    "sourceIds": [
      "inv-data-center-ballots"
    ],
    "locator": "Grove City section, development plans",
    "period": "November 2, 2026",
    "caseId": "datacenters",
    "status": "reported",
    "historical": true,
    "eventDay": "2026-11-02"
  },
  {
    "id": "petition-patricia-spillman",
    "source": "patricia-spillman",
    "target": "protect-grove-coalition",
    "type": "affiliation",
    "label": "Community organizer",
    "evidence": "Patricia Spillman helped form the residents’ coalition that advocated for restrictions in Grove City.",
    "sourceIds": [
      "inv-data-center-ballots"
    ],
    "locator": "Petition coverage, Patricia Spillman",
    "period": "2026 election",
    "caseId": "datacenters",
    "status": "reported",
    "historical": true
  },
  {
    "id": "petition-jen-belt",
    "source": "jen-belt",
    "target": "protect-grove-coalition",
    "type": "affiliation",
    "label": "Community organizer",
    "evidence": "Jen Belt helped form the residents’ coalition that advocated for restrictions in Grove City.",
    "sourceIds": [
      "inv-data-center-ballots"
    ],
    "locator": "Petition coverage, Jen Belt",
    "period": "2026 election",
    "caseId": "datacenters",
    "status": "reported",
    "historical": true
  },
  {
    "id": "petition-karen-church",
    "source": "karen-church",
    "target": "protect-grove-coalition",
    "type": "affiliation",
    "label": "Community organizer",
    "evidence": "Karen Church helped form the residents’ coalition that advocated for restrictions in Grove City.",
    "sourceIds": [
      "inv-data-center-ballots"
    ],
    "locator": "Petition coverage, Karen Church",
    "period": "2026 election",
    "caseId": "datacenters",
    "status": "reported",
    "historical": true
  },
  {
    "id": "petition-barry-blankenship",
    "source": "barry-blankenship",
    "target": "woods-trenton",
    "type": "affiliation",
    "label": "Community organizer",
    "evidence": "Barry Blankenship helped lead the Trenton group that gathered signatures for Issue 17.",
    "sourceIds": [
      "inv-trenton-results"
    ],
    "locator": "Petition coverage, Barry Blankenship",
    "period": "2026 election",
    "caseId": "datacenters",
    "status": "reported",
    "historical": true
  },
  ...lordstownConnections,
  ...contractConnections
];
