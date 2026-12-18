import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {samples} from '../src/samples.js';
import {groupAvatar} from '../src/project-avatars.js';
test('avatars use cropped group-header assets and no personal substitute for The 1%', async ()=>{
 assert.equal(samples.filter(({id})=>groupAvatar(id)).length,17);
 assert.equal(groupAvatar('one-percent'),null);
 assert.equal(groupAvatar('unknown'),null);
 for(const {id} of samples){
  const path=groupAvatar(id);
  if(!path)continue;
  assert.equal(path,'./assets/project-avatars/'+id+'.webp');
  const b=await readFile(new URL('../public/'+path.slice(2),import.meta.url));
  assert.equal(b.toString('ascii',8,16),'WEBPVP8L');
  const bits=b.readUInt32LE(21);
  const width=(bits&0x3fff)+1,height=((bits>>>14)&0x3fff)+1;
  assert.equal(width,height);
  assert(width>=55&&width<=120);
 }
});
