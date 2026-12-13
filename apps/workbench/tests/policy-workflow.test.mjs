import test from 'node:test';import assert from 'node:assert/strict';import {readFile} from 'node:fs/promises';import {inspectPolicyWorkflow} from '../src/policyWorkflow.mjs';
const raw=()=>readFile(new URL('../public/examples/syria-policy-workflow.json',import.meta.url),'utf8');
test('actual model recording opens with attributed quotations and pending human review',async()=>{const p=await inspectPolicyWorkflow(await raw());assert.equal(p.value.artifact.items.length,3);assert.equal(p.value.run.usage.prompt_tokens,2055);assert.equal(p.value.artifact.checks.semantic_entailment,'not_automatically_verified');assert.equal(p.raw,await raw());});
for(const [label,mutate] of [
 ['unrecognized format',v=>v.format='native-context'],['promoted review',v=>v.artifact.review_state='approved'],['changed source quote',v=>v.capsule.statements[0].quote='Altered evidence'],['dangling source edition',v=>v.capsule.statements[0].source_version='0'.repeat(64)],['invented citation',v=>v.artifact.items[0].evidence_ids[0]='missing'],['altered attached evidence',v=>v.artifact.items[0].evidence[0].quote='Altered attached text'],['lost condition',v=>v.artifact.items[0].evidence[0].qualifiers=[]],['unsafe source link',v=>v.capsule.sources[0].url='javascript:alert(1)'],['missing graph endpoint',v=>v.graph.edges[0].target='missing'],['false source checksum',v=>v.run.context_sha256='0'.repeat(64)]
])test('pipeline reader refuses '+label,async()=>{const v=JSON.parse(await raw());mutate(v);await assert.rejects(inspectPolicyWorkflow(JSON.stringify(v)));});
test('oversized import refuses rather than retaining a previous draft',async()=>{await assert.rejects(inspectPolicyWorkflow(' '.repeat(2*1024*1024+1)));});

import { unmatchedIntervals } from '../src/policyWorkflow.mjs';

test('the third paragraph 4 citation preserves six months but omits the election timetable', async () => {
  const recorded = await raw();
  const {value} = await inspectPolicyWorkflow(recorded);
  const before = JSON.stringify(value);
  const findings = value.artifact.items.map(unmatchedIntervals);
  assert.deepEqual(findings.slice(0, 2), [[], []]);
  const quote = value.artifact.items[2].evidence[0].quote;
  assert.deepEqual(findings[2], [{
    statementId: 'governance-process', phrase: 'within 18 months', offset: quote.indexOf('within 18 months')
  }]);
  assert.equal(JSON.stringify(value), before);
});

test('the comparison handles whitespace and case, respects units and keeps evidence separate', () => {
  const evidence = [
    {id: 'a', quote: 'Within a target of six months. Within 18 months. WITHIN 18 MONTHS.'},
    {id: 'b', quote: 'Within 18 months.'},
  ];
  const findings = unmatchedIntervals({text: 'Within a target of SIX\nmonths and within 18 days.', evidence});
  assert.deepEqual(findings.map(x => x.statementId), ['a','b']);
  assert.equal(unmatchedIntervals({text: 'Within a target of six months and WITHIN 18 MONTHS.', evidence}).length, 0);
});

test('unrelated dates are ignored and one item cannot cover another', () => {
  const evidence = [{id:'a', quote:'In 2015, within 8 days, on 15 May.'}];
  assert.equal(unmatchedIntervals({text:'Within 18 days.', evidence})[0].phrase, 'within 8 days');
  assert.deepEqual(unmatchedIntervals({text:'Within 8 days.', evidence}), []);
  assert.deepEqual(unmatchedIntervals({text:'Any', evidence:[{id:'b',quote:'On 12 May 2015.'}]}), []);
});
