import test from 'node:test';
import assert from 'node:assert/strict';
import {brandGlyphs} from '../src/brand-glyphs.js';
import {projectLinks} from '../src/project-links.js';

test('all evidence social platforms have a genuine, distinct brand SVG path',()=>{
 assert.deepEqual(Object.keys(brandGlyphs),['Telegram','X','Instagram','TikTok']);
 assert.equal(new Set(Object.values(brandGlyphs).map(g=>g.path)).size,4);
 for(const links of Object.values(projectLinks).map(p=>p.links??[])){
  for(const [label] of links)assert(label==='Website'||brandGlyphs[label]?.path.startsWith('M'));
 }
});
test('Toby retains four destinations without a duplicate Telegram website',()=>{
 assert.deepEqual(projectLinks.toby.links.map(x=>x[0]),['Telegram','X','Instagram','TikTok']);
});
