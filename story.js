'use strict';
const $=id=>document.getElementById(id);
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const album=$('album'),portrait=$('portrait'),capture=$('capture'),viewer=$('viewer'),prev=$('prev'),next=$('next');
function openAlbum(){
 if(album.hidden){
  album.hidden=false;$('credits').hidden=false;capture.setAttribute('aria-expanded','true');
  $('capture-word').textContent='\u0627\u0631\u062c\u0639\u064a \u0644\u0644\u0623\u0644\u0628\u0648\u0645';portrait.classList.add('captured');
 }
 $('album-title').focus({preventScroll:true});album.scrollIntoView({behavior:reduce.matches?'auto':'smooth',block:'start'});
}
capture.addEventListener('click',openAlbum);
const shots=[
 ['\u0633\u0643\u0631\u064a\u0646 \u0634\u0648\u062a \u0644\u0644\u062f\u0644\u0639','\u0645\u0648 \u0644\u0627\u0632\u0645 \u0623\u0646\u062a\u0638\u0631 \u0645\u0646\u0627\u0633\u0628\u0629','\u0623\u062d\u0628 \u0643\u064a\u0641 \u0623\u0637\u0644\u0639 \u0645\u0646 \u0633\u0646\u0627\u0628\u0627\u062a\u0647\u0627 \u0648\u0623\u0646\u0627 \u0648\u062f\u064a \u0623\u0633\u0648\u064a \u0644\u064a \u0634\u064a \u062d\u0644\u0648 \u0627\u0644\u064a\u0648\u0645\u060c \u062d\u062a\u0649 \u0644\u0648 \u0645\u062d\u062f \u064a\u062f\u0631\u064a \u0639\u0646\u0647 \u063a\u064a\u0631\u064a'],
 ['\u0633\u0643\u0631\u064a\u0646 \u0634\u0648\u062a \u0644\u0644\u0634\u063a\u0644','\u0645\u0646 \u062d\u0641\u0638 \u0627\u0644\u0635\u0648\u0631\u0629 \u0644\u0623\u0648\u0644 \u062e\u0637\u0648\u0629','\u0623\u062d\u064a\u0627\u0646\u064b\u0627 \u0623\u0642\u0641\u0651\u0644 \u0627\u0644\u0633\u0646\u0627\u0628 \u0648\u0623\u0641\u062a\u062d \u0646\u0648\u062a\u0627\u062a\u064a \u0639\u0644\u0649 \u0637\u0648\u0644\u060c \u0648\u0623\u0642\u0648\u0644 \u0637\u064a\u0628\u060c \u0648\u0634 \u0623\u0642\u062f\u0631 \u0623\u0633\u0648\u064a \u0627\u0644\u062d\u064a\u0646 \u0639\u0634\u0627\u0646 \u064a\u0643\u0628\u0631 \u0634\u063a\u0644\u064a\u061f'],
 ['\u0633\u0643\u0631\u064a\u0646 \u0634\u0648\u062a \u0644\u0644\u0637\u0645\u0648\u062d','\u0648\u062f\u064a \u0623\u0635\u064a\u0631 \u062b\u0631\u064a\u0651\u0629 \u0648\u0623\u0642\u0648\u0644\u0647\u0627 \u0639\u0627\u062f\u064a','\u0648\u062f\u064a \u064a\u0643\u0628\u0631 \u0634\u063a\u0644\u064a \u0648\u064a\u0643\u0628\u0631 \u0645\u0639\u0647 \u062f\u062e\u0644\u064a\u060c \u0648\u064a\u0635\u064a\u0631 \u0644\u064a \u0645\u062c\u0627\u0644 \u0623\u062e\u062a\u0627\u0631 \u0627\u0644\u0644\u064a \u0623\u0628\u064a\u0647\u060c \u0648\u0623\u062d\u0628 \u0625\u0646\u0647\u0627 \u062a\u062d\u0645\u0651\u0633\u0646\u064a \u0623\u0637\u0645\u062d \u0644\u0623\u0643\u062b\u0631']
];
const photos=[
 ['hanan-story.webp','',650,428],
 ['hanan-work.webp','\u0644\u0642\u0637\u0629 \u0645\u0646 \u0633\u062a\u0648\u0631\u064a \u062d\u0646\u0627\u0646 \u0641\u064a\u0647\u0627 \u0648\u0631\u062f \u062f\u0627\u062e\u0644 \u0627\u0644\u0633\u064a\u0627\u0631\u0629\u060c \u0648\u062a\u0642\u0648\u0644 \u0641\u064a\u0647\u0627 \u0625\u0646 \u0639\u0646\u062f\u0647\u0627 \u0627\u062c\u062a\u0645\u0627\u0639 \u0645\u0647\u0645 \u0628\u0643\u0631\u0629.',709,1148],
 ['hanan-story.webp','',650,428]
];
const photo=$('album-photo');
let active=0,down=null;
const steps=[...document.querySelectorAll('[data-step]')];
function change(i,animate=true){
 active=(i+shots.length)%shots.length;
 const s=shots[active];viewer.dataset.active=String(active);
 const [src,alt,width,height]=photos[active];
 photo.width=width;photo.height=height;photo.alt=alt;
 if(photo.getAttribute('src')!==src)photo.src=src;
 $('cap-label').textContent=s[0];$('cap-title').textContent=s[1];$('cap-line').textContent=s[2];
 steps.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===active)));
 if(animate&&!reduce.matches){viewer.classList.remove('turn');void viewer.offsetWidth;viewer.classList.add('turn');}
}
prev.addEventListener('click',()=>change(active-1));next.addEventListener('click',()=>change(active+1));steps.forEach((b,i)=>b.addEventListener('click',()=>change(i)));
viewer.addEventListener('keydown',e=>{const delta=e.key==='ArrowLeft'?1:e.key==='ArrowRight'?-1:0;if(delta){e.preventDefault();change(active+delta);}});
viewer.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0)return;down={x:e.clientX,y:e.clientY,id:e.pointerId};viewer.setPointerCapture(e.pointerId);});
viewer.addEventListener('pointermove',e=>{if(down?.id!==e.pointerId||reduce.matches)return;const d=e.clientX-down.x;if(Math.abs(d)>Math.abs(e.clientY-down.y))viewer.style.setProperty('--drag',Math.max(-62,Math.min(62,d/3))+'px');});
viewer.addEventListener('pointerup',e=>{if(down?.id!==e.pointerId)return;const d=e.clientX-down.x,dy=e.clientY-down.y;down=null;viewer.style.removeProperty('--drag');if(Math.abs(d)>44&&Math.abs(d)>Math.abs(dy))change(active+(d<0?1:-1));});
for(const e of ['pointercancel','lostpointercapture'])viewer.addEventListener(e,()=>{down=null;viewer.style.removeProperty('--drag');});
change(0,false);
