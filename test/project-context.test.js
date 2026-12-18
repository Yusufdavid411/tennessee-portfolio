import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {projectNotes,evidenceSlides} from '../src/project-context.js';
import {samples} from '../src/samples.js';

test('Mystery has two separate full screenshots in the intended order',async ()=>{
 const slides=evidenceSlides('mystery','Mystery');
 assert.equal(slides.length,2);
 assert.equal(slides[0].path,'./assets/evidence-full/mystery.webp');
 assert.equal(slides[1].path,'./assets/evidence-extra/mystery-market.webp');
 assert.match(slides[1].note,/not current prices or evidence/);
 const img=await readFile(new URL('../public/assets/evidence-extra/mystery-market.webp',import.meta.url));
 assert.equal(img.toString('ascii',8,12),'WEBP');
});
test('all other work samples keep one evidence image; unknown projects have no description',()=>{
 const ids=new Set(samples.map(s=>s.id));
 assert(Object.keys(projectNotes).every(id=>ids.has(id)));
 assert.equal(evidenceSlides('ggk','GGK').length,1);
 assert.equal(projectNotes['one-percent'],undefined);
 assert.match(projectNotes.ggk,/Solana/);
 assert.match(projectNotes.mystery,/Ethereum/);
});
