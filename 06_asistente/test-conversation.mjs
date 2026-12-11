import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {makeIndex,retrieve,resolveConversation} from '../docs/assistant-retrieval.mjs';
const corpus=JSON.parse(await readFile(new URL('../docs/assistant-corpus.json',import.meta.url),'utf8'));
const idx=makeIndex(corpus.documents);
const cases=[
  [
    "¿Y por qué?",
    "¿Cómo se ha calculado el PCA financiero?",
    "m-fin",
    true
  ],
  [
    "¿Puedes ampliarlo con más detalle?",
    "¿Cómo se ha calculado la vulnerabilidad socioeconómica?",
    "m-social",
    true
  ],
  [
    "¿Qué es el índice de Gini?",
    "¿Cómo se ha calculado el PCA financiero?",
    "dict-19",
    false
  ],
  [
    "¿Cuál es la capital de Francia?",
    "¿Cómo se ha calculado el PCA financiero?",
    null,
    false
  ],
  [
    "¿Qué limitaciones tiene?",
    "¿Por qué se eligieron cinco conglomerados?",
    "m-k",
    true
  ]
];
for(const [q,p,id,follow] of cases){const t=resolveConversation(q,p),hits=retrieve(idx,t.query);assert.equal(t.followUp,follow);assert.ok(id?hits.some(x=>x.id===id):hits.length===0);}
console.log('5 pruebas de contexto conversacional superadas');
