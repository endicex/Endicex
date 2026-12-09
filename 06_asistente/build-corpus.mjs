import fs from 'node:fs/promises';
import {buildCorpus} from './corpus-builder.mjs';
const root=new URL('../',import.meta.url),read=async p=>JSON.parse(await fs.readFile(new URL(p,root),'utf8'));
const corpus=buildCorpus(await read('docs/faq.json'),await read('docs/data-dictionary.json'),await read('06_asistente/methodology-notes.json'));
await fs.writeFile(new URL('docs/assistant-corpus.json',root),JSON.stringify(corpus,null,2)+'\n');
console.log(corpus.documents.length+' documentos preparados');
