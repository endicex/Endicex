export function buildCorpus(faq,dictionary,notes){
 const base='https://github.com/endicex/Endicex/blob/main/';
 const clean=s=>s.replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replace(/[*`]/g,'').trim();
 const safe=links=>{const seen=new Set();return links.filter(l=>typeof l.url==='string'&&/^https:\/\/(github\.com\/endicex\/Endicex\/|raw\.githubusercontent\.com\/endicex\/Endicex\/|colab\.research\.google\.com\/github\/endicex\/Endicex\/)/.test(l.url)&&!seen.has(l.url)&&seen.add(l.url)).map(l=>({label:l.label,url:l.url}));};
 const documents=[];
 for(const g of faq.groups)for(const i of g.items)documents.push({id:'faq-'+i.id,title:i.question,keywords:g.category,text:clean(i.answer_markdown),links:safe([{label:'FAQ · pregunta '+i.id,url:base+'FAQ_ENDICEX.md'},...i.links])});
 for(const [i,v] of dictionary.variables.entries())documents.push({id:'dict-'+(i+1),title:v.nombre+' · '+v.campo,keywords:v.dimension+' '+(v.campo_web||''),text:[v.definicion,'Función: '+v.funcion,'Tratamiento: '+v.tratamiento,'Control: '+v.dominio_o_control,'Unidad: '+v.unidad,'Periodo: '+v.periodo,'Cobertura analítica: '+(v.cobertura??'según hoja'),'Estado: '+v.estado_metadato,'Archivo: '+v.archivo,'Hojas: '+v.hojas].join('\n'),links:safe([{label:'Diccionario de datos',url:base+'05_metadatos/ENDICEX_DATA_DICTIONARY.md'},...v.fuentes.map(f=>({label:f.archivo.split('/').pop(),url:f.url}))])});
 for(const n of notes)documents.push({...n,links:safe(n.links)});
 if(new Set(documents.map(d=>d.id)).size!==documents.length||documents.some(d=>!d.text||!d.links.length))throw Error('Corpus inválido');
 return {version:'1.0',source:'FAQ, diccionario y notas metodológicas; no registros individuales',documents};
}
