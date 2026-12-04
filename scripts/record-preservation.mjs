// Old editions predate the additive issue properties. Every other field must match.
export function inheritedRecord(record,previous){
  if(!record)return record;
  const result={...record};
  if(record.originalType&&record.issues?.includes(record.type))result.type=record.originalType;
  for(const key of ['issues','issueRelationshipIds','issueSourceIds','originalType'])if(!Object.hasOwn(previous,key))delete result[key];
  return result;
}
