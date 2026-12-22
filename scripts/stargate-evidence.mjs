// Recognize the cited company name only in this public entity, its exports and the
// sentence about the September announcement. Preserve every other word for scanning.
const contexts = [
  [/^dist\/lordstown\.js$/, /(entity\('stargate-operator', ')Open[A]I(?=', 'corporation', 'Initial Stargate operating partner',)/],
  [/^dist\/investigations\/lordstown\.html$/, /(<p>A week later, SoftBank and )Open[A]I(?= announced Lordstown as one of five new sites in the national Stargate initiative\.)/],
  [/^dist\/downloads\/[^/]+\/(?:dataset|entities)\.json$/, /("id": "stargate-operator",\s+"name": ")Open[A]I(?=",\s+"category": "corporation",\s+"role": "Initial Stargate operating partner")/],
  [/^dist\/downloads\/[^/]+\/entities\.csv$/, /("stargate-operator","\[\]","\[\]","\[\]",")Open[A]I(?=","","","accepted","[^"\r\n]+","Initial Stargate operating partner")/]
];

export function reviewStargateName(path, text, exceptions) {
  const match = contexts.find(([pattern]) => pattern.test(path));
  if (!match) return text;
  return text.replace(match[1], (_, prefix) => {
    exceptions.push({path, recordId:'stargate-operator', field:path.endsWith('.html')?'site announcement':'name',
      reason:'Company named in the two published SoftBank announcements, ls-launch and ls-sites'});
    return prefix + '[documented Stargate operating partner]';
  });
}
