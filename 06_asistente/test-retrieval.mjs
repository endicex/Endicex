import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {makeIndex,retrieve,documentary,validateAnswer,contextFor} from '../docs/assistant-retrieval.mjs';
const read=async p=>JSON.parse(await fs.readFile(new URL(p,import.meta.url),'utf8'));
const corpus=await read('../docs/assistant-corpus.json'),evaluation=await read('./evaluation.json'),index=makeIndex(corpus.documents);
for(const c of evaluation.cases){const hits=retrieve(index,c.question);if(c.expected_document===null)assert.equal(hits.length,0,c.question);else assert.ok(hits.some(h=>h.id===c.expected_document),c.question+' => '+hits.map(h=>h.id));assert.equal(documentary(hits).mode,'documental');assert.ok(contextFor(hits).length<=4100);console.log(c.question+' → '+hits.map(h=>h.id).join(', '));}
const hits=retrieve(index,'PCA financiero');assert.ok(validateAnswer('Resultado [1]',hits));assert.ok(!validateAnswer('Resultado [99]',hits));assert.ok(!validateAnswer('Resultado sin referencias',hits));assert.ok(!validateAnswer('https://example.com [1]',hits));console.log('Pruebas superadas');

assert.ok(validateAnswer('La regresión logística es un método de clasificación.',[],{general:true}));
assert.ok(!validateAnswer('Según ENDICEX [1]',[],{general:true}));
assert.ok(!validateAnswer('https://example.com',[],{general:true}));
assert.ok(!validateAnswer('Sin referencias',hits,{general:true}));
console.log('Validación de orientación general superada');
