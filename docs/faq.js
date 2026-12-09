/* ENDICEX · FAQ: búsqueda, filtros y recorrido local */
(function(){
  'use strict';
  function init(){
    const root=document.getElementById('guia-usuario');
    if(!root)return;
    const find=id=>document.getElementById(id);
    const groups=Array.from(root.querySelectorAll('.faq-group'));
    const items=Array.from(root.querySelectorAll('.faq-item'));
    const search=find('faq-search'),category=find('faq-category');
    const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
    const cache=new Map(items.map(item=>[item,normalize(item.textContent)]));
    function filter(){
      const tokens=normalize(search.value.trim()).split(/\s+/).filter(Boolean);
      let count=0;
      groups.forEach(group=>{
        const matches=category.value===''||category.value===group.dataset.faqCategory;
        let n=0;
        group.querySelectorAll('.faq-item').forEach(item=>{
          const show=matches&&tokens.every(token=>cache.get(item).includes(token));
          item.hidden=!show;if(show)n++;
        });
        group.hidden=n===0;count+=n;
      });
      find('faq-count').textContent=count+' '+(count===1?'pregunta disponible':'preguntas disponibles');
      find('faq-empty').hidden=count!==0;
    }
    search.addEventListener('input',filter);
    category.addEventListener('change',filter);
    find('faq-expand').addEventListener('click',()=>items.filter(item=>!item.hidden).forEach(item=>{item.open=true;}));
    find('faq-collapse').addEventListener('click',()=>items.forEach(item=>{item.open=false;}));
    const checks=Array.from(root.querySelectorAll('[data-faq-step]'));
    const storageKey='endicex-faq-progress-v1';
    let persistent=true;
    try{
      const saved=JSON.parse(localStorage.getItem(storageKey)||'[]');
      if(Array.isArray(saved))checks.forEach(c=>{c.checked=saved.includes(c.dataset.faqStep);});
    }catch(error){persistent=false;}
    function updateProgress(save){
      const completed=checks.filter(c=>c.checked).map(c=>c.dataset.faqStep);
      find('faq-progress').value=completed.length;
      find('faq-progress-text').textContent=completed.length+' de '+checks.length;
      if(save&&persistent){try{localStorage.setItem(storageKey,JSON.stringify(completed));}catch(error){persistent=false;}}
      find('faq-storage-note').textContent=persistent?'El progreso se guarda únicamente en este navegador; no se envía al servidor.':'El progreso se mantiene durante esta visita; el almacenamiento local no está disponible.';
    }
    checks.forEach(c=>{c.disabled=false;c.addEventListener('change',()=>updateProgress(true));});
    find('faq-reset').addEventListener('click',()=>{checks.forEach(c=>{c.checked=false;});updateProgress(true);});
    root.querySelectorAll('[data-faq-js]').forEach(el=>{el.hidden=false;});
    updateProgress(false);filter();
    function openHash(){const id=location.hash.slice(1);const item=items.find(el=>el.id===id);if(item){search.value='';category.value='';filter();item.open=true;item.scrollIntoView({block:'start'});}}
    window.addEventListener('hashchange',openHash);openHash();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
