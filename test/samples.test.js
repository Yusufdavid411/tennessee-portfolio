import test from 'node:test';
import assert from 'node:assert/strict';
import {stat} from 'node:fs/promises';
import {samples,types,filterSamples} from '../src/samples.js';
test('all 18 work samples have unique evidence files and valid categories',async ()=>{
 assert.equal(filterSamples('all').length,18);
 assert.equal(new Set(samples.map(x=>x.id)).size,18);
 for(const {id,kind,members} of samples) {
  assert(types[kind]);
  assert(members>0);
  assert((await stat(new URL('../public/assets/evidence/'+id+'.webp',import.meta.url))).size>50);
 }
});
test('role filters keep a narrow, mutually exclusive category',()=>{
 assert.deepEqual(Object.keys(types).map(k=>filterSamples(k).length),[18,8,6,2,2]);
 assert(filterSamples('admin').every(x=>x.kind==='admin'));
 assert.equal(filterSamples('not-a-category').length,0);
});
