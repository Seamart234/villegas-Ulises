/* incluir.js
   Inserta en la página los elementos que se crean por JavaScript:
   la mascota con su parpadeo (SVG) y el visor de imágenes ampliadas.
   Debe cargarse ANTES que interacciones.js. */

/* --- Mascota del hero: envoltorio + párpados --- */
(function(){
var c=document.querySelector('.c');if(!c)return;
var im=[].filter.call(c.children,function(e){var s=e.getAttribute('style')||'';return e.tagName==='IMG'&&/left:calc\(var\(--p\)\*722\)/.test(s)&&/top:calc\(var\(--p\)\*135\)/.test(s)})[0];if(!im)return;
var w=document.createElement('div');w.className='mm';w.style.cssText=im.style.cssText;
im.replaceWith(w);im.removeAttribute('style');im.style.cssText='display:block;width:100%';w.appendChild(im);
w.insertAdjacentHTML('beforeend','<svg viewBox="0 0 858 910" aria-hidden="true"><g class="lid"><circle cx="456" cy="280" r="106" fill="#fdf9fb"/><path d="M356 305Q456 350 556 305" fill="none" stroke="#5b0a20" stroke-width="11" stroke-linecap="round"/></g></svg>');
})();

(function(){
var s=document.querySelector('.mm svg');if(!s)return;
s.insertAdjacentHTML('beforeend','<g class="lid"><path d="M225 283L252 240L290 195L332 167L342 172L343 205L338 258L290 277L257 284Z" fill="#fdf9fb"/><path d="M227 281Q300 288 341 228" fill="none" stroke="#5b0a20" stroke-width="9" stroke-linecap="round"/></g>');
})();

/* --- Visor de imágenes (se crea el contenedor) --- */
(function(){
var c=document.querySelector('.c');if(!c)return;
var lb=document.createElement('div');lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Vista ampliada');
lb.innerHTML='<button class="lbx" aria-label="Cerrar">\u00d7</button><img alt=""><p class="lc"></p>';
document.body.appendChild(lb);
})();
