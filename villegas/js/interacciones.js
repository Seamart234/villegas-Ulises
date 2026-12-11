/* interacciones.js
   Animaciones y comportamiento: aparición al hacer scroll, efectos de hover,
   clic en fotos para ampliar y parpadeo de la mascota.
   Se carga DESPUÉS de incluir.js. */

/* --- Opiniones: aparición al hacer scroll --- */
(function(){
var c=document.querySelector('.c');if(!c)return;
if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var els=[].filter.call(c.children,function(e){var m=(e.getAttribute('style')||'').match(/top:calc\(var\(--p\)\*(\d+)/);var t=m?+m[1]:0;return t>=2780&&t<3140});
els.forEach(function(e,i){e.classList.add(e.classList.contains('av')?'rv-pop':'rv');e.style.setProperty('--d',(i*0.12)+'s')});
var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.15});
els.forEach(function(e){io.observe(e)});
})();

/* --- Mascota del footer: entra deslizándose --- */
(function(){
var c=document.querySelector('.c');if(!c)return;
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var m=[].filter.call(c.children,function(e){return e.tagName==='IMG'&&/top:calc\(var\(--p\)\*4345\)/.test(e.getAttribute('style')||'')})[0];if(!m)return;
m.classList.add('sl');var tk=false;
function chk(){tk=false;var p=innerWidth/1333,top=c.getBoundingClientRect().top+4345*p;
var show=innerHeight>top+250*p&&top+900*p>0;m.classList.toggle('in',show)}
function req(){if(!tk){tk=true;requestAnimationFrame(chk)}}
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);chk();
})();

/* --- Flotado de las imágenes del hero --- */
(function(){
var c=document.querySelector('.c');if(!c)return;
[].forEach.call(c.children,function(e){var s=e.getAttribute('style')||'';if(e.tagName!=='IMG')return;
if(/left:calc\(var\(--p\)\*648\)/.test(s)&&/top:calc\(var\(--p\)\*255\)/.test(s))e.classList.add('fb');
if(/left:calc\(var\(--p\)\*845\)/.test(s)&&/top:calc\(var\(--p\)\*100\)/.test(s))e.classList.add('fa')});
})();

/* --- Fotos con efecto hover/zoom --- */
(function(){
var c=document.querySelector('.c');if(!c)return;
var T={875:0,1228:1,3212:0,3720:0,3395:0};
[].forEach.call(c.children,function(e){if(e.tagName!=='IMG')return;var m=(e.getAttribute('style')||'').match(/top:calc\(var\(--p\)\*(\d+)\)/);if(!m||!(m[1] in T))return;e.classList.add('ph');if(T[m[1]])e.classList.add('wide')});
})();

/* --- Visor: abrir y cerrar --- */
(function(){
var c=document.querySelector('.c');if(!c)return;
var lb=document.querySelector('.lb');if(!lb)return;
var im=lb.querySelector('img'),cp=lb.querySelector('.lc');
function close(){lb.classList.remove('on');document.body.style.overflow=''}
c.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('img.ph,img.av');if(!t)return;im.src=t.src;im.alt=t.alt||'';cp.textContent=t.classList.contains('av')?'':(t.alt||'');im.className=t.classList.contains('av')?'rd':'';lb.classList.add('on');document.body.style.overflow='hidden'});
lb.addEventListener('click',close);
addEventListener('keydown',function(e){if(e.key==='Escape'&&lb.classList.contains('on'))close()});
})();

/* --- Parpadeo de la mascota --- */
(function(){
var s=document.querySelector('.mm svg');if(!s)return;
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var L=s.querySelectorAll('.lid');
function once(){[].forEach.call(L,function(l){l.animate([{transform:'scaleY(0)'},{transform:'scaleY(1)',offset:.42},{transform:'scaleY(1)',offset:.56},{transform:'scaleY(0)'}],{duration:850,easing:'ease-in-out'})})}
function loop(){once();if(Math.random()<.2)setTimeout(once,1150);setTimeout(loop,2400+Math.random()*4200)}
setTimeout(loop,1500);
})();

/* --- Pollo con el menú: entra desde la derecha --- */
(function(){
var m=document.getElementById('pollo-menu'),c=document.querySelector('.c');
if(!m||!c||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
m.classList.add('pm');var tk=false;
function chk(){tk=false;var p=innerWidth/1333,t=c.getBoundingClientRect().top+4235*p,h=320*p;
m.classList.toggle('in',innerHeight>t+.3*h&&t+h>0)}
function req(){if(!tk){tk=true;requestAnimationFrame(chk)}}
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);chk();
})();

/* --- Footer: aparición de textos de contacto --- */
(function(){
var c=document.querySelector('.c');if(!c||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var T=[5025,5122,5185,5287,5292],els=[].filter.call(c.children,function(e){var m=(e.getAttribute('style')||'').match(/top:calc\(var\(--p\)\*(\d+)\)/);return m&&T.indexOf(+m[1])>-1&&e.tagName!=='IMG'});
els.forEach(function(e,i){e.classList.add('fr');e.style.setProperty('--d',(Math.min(i,3)*0.14)+'s')});
var tk=false;function chk(){tk=false;var p=innerWidth/1333,t=c.getBoundingClientRect().top+5025*p;var on=innerHeight>t+40*p&&t+300*p>0;els.forEach(function(e){e.classList.toggle('in',on)})}
function req(){if(!tk){tk=true;requestAnimationFrame(chk)}}
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);chk();
})();
