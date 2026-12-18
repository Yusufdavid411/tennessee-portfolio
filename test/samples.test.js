import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,stat} from 'node:fs/promises';
import {samples,types,filterSamples} from '../src/samples.js';
test('all 18 work samples have unique evidence files and valid categories',async ()=>{
 assert.equal(filterSamples('all').length,18);
 assert.equal(new Set(samples.map(x=>x.id)).size,18);
 for(const {id,kind,members} of samples) {
  assert(types[kind]);
  assert(members>0);
  assert((await stat(new URL('../public/assets/evidence-full/'+id+'.webp',import.meta.url))).size>50);
 }
});
test('role filters keep a narrow, mutually exclusive category',()=>{
 assert.deepEqual(Object.keys(types).map(k=>filterSamples(k).length),[18,8,6,2,2]);
 assert(filterSamples('admin').every(x=>x.kind==='admin'));
 assert.equal(filterSamples('not-a-category').length,0);
});

test('all gallery evidence files are portrait full-frame WebP screenshots',async ()=>{
 for(const {id} of samples){
  const file=await readFile(new URL('../public/assets/evidence-full/'+id+'.webp',import.meta.url));
  assert.equal(file.toString('ascii',0,4),'RIFF');
  assert.equal(file.toString('ascii',8,12),'WEBP');
  assert.equal(file.toString('ascii',12,16),'VP8L');
  const bits=file.readUInt32LE(21);
  const width=(bits&0x3fff)+1,height=((bits>>>14)&0x3fff)+1;
  assert(width>=480&&height>=1000&&height>width*1.8,id+': '+width+'×'+height);
 }
});
