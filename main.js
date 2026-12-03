const d=document.documentElement;
const $=(s)=>document.querySelectorAll(s);
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function setLang(l){
d.lang=l;d.dir=l==='ar'?'rtl':'ltr';
$('[data-en]').forEach(e=>e.innerHTML=e.dataset[l]);
$('[data-en-alt]').forEach(e=>e.alt=e.dataset[l+'Alt']);
document.getElementById('lang').textContent=l==='ar'?'EN':'عربي';
document.title=l==='ar'?'طه رفعت | مصمم موشن جرافيك ومونتير':'Taha Refaat | Motion Designer & Video Editor';
store('lang',l)}
function setTheme(t){
d.dataset.theme=t;
document.getElementById('theme').textContent=t==='dark'?'☀':'☾';
store('theme',t)}
document.getElementById('lang').onclick=()=>setLang(d.lang==='ar'?'en':'ar');
document.getElementById('theme').onclick=()=>setTheme(d.dataset.theme==='dark'?'light':'dark');
setLang(store('lang')||'en');
setTheme(store('theme')||'dark');
document.getElementById('y').textContent=new Date().getFullYear();
const b=$('.filters button'),c=$('.card');
b.forEach(x=>x.onclick=()=>{b.forEach(y=>y.classList.toggle('on',y===x));
c.forEach(k=>k.classList.toggle('hide',x.dataset.f!=='all'&&k.dataset.c!==x.dataset.f))});
c.forEach(k=>k.addEventListener('click',e=>e.preventDefault()));
