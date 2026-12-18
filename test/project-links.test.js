import test from 'node:test';
import assert from 'node:assert/strict';
import {projectLinks} from '../src/project-links.js';
import {samples} from '../src/samples.js';

test('only gallery projects receive unique complete HTTPS links',()=>{
 const ids=new Set(samples.map(s=>s.id));
 assert.equal(Object.keys(projectLinks).length,12);
 assert.equal(Object.values(projectLinks).flatMap(v=>v.links??[]).length,15);
 for(const [id,{network,links=[]}] of Object.entries(projectLinks)){
  assert(ids.has(id));
  assert([undefined,'Solana','Ethereum'].includes(network));
  assert.equal(new Set(links.map(x=>x[1])).size,links.length);
  for(const [label,href] of links){
   const url=new URL(href);
   assert.equal(url.protocol,'https:');
   assert(!url.username&&!url.password&&!href.includes('…')&&!href.endsWith('...'));
   assert(label==='Website'||url.pathname!=='/');
  }
 }
});
test('visible examples are exact and truncated links are absent',()=>{
 assert.deepEqual(projectLinks.ggk,{network:'Solana',links:[['Telegram','https://t.me/ggk_portal']]});
 assert.deepEqual(projectLinks.copium.links,[['Telegram','https://t.me/CopiumCult'],['Website','https://Copiumcult.com']]);
 assert.deepEqual(projectLinks.mystery,{network:'Ethereum',links:[['X','https://x.com/mysteryridereth']]});
 assert.equal(projectLinks.toby.links.length,4);
});
