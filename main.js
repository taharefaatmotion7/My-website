const d=document.documentElement;
const $=(s)=>document.querySelectorAll(s);
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function setTheme(t){
if(t!=='light')t='dark';
d.dataset.theme=t;
var b=document.getElementById('theme');if(b)b.textContent=t==='dark'?'☀':'☾';
store('theme',t)}
function setLang(l){
if(l!=='ar')l='en';
d.lang=l;d.dir=l==='ar'?'rtl':'ltr';
$('[data-en]').forEach(function(e){e.innerHTML=e.dataset[l]});
$('[data-en-alt]').forEach(function(e){e.alt=e.dataset[l+'Alt']});
var b=document.getElementById('lang');if(b)b.textContent=l==='ar'?'EN':'عربي';
document.title=l==='ar'?'طه رفعت | مصمم موشن جرافيك ومونتير':'Taha Refaat | Motion Designer & Video Editor';
store('lang',l)}
document.addEventListener('click',function(e){
var t=e.target.closest&&e.target.closest('#theme,#lang');
if(!t)return;
if(t.id==='theme')setTheme(d.dataset.theme==='dark'?'light':'dark');
else setLang(d.lang==='ar'?'en':'ar')});
try{setTheme(d.dataset.theme==='light'?'light':'dark')}catch(e){}
try{setLang(store('lang'))}catch(e){}
try{document.getElementById('y').textContent=new Date().getFullYear()}catch(e){}
try{
var b=$('.filters button'),c=$('.card');
b.forEach(function(x){x.addEventListener('click',function(){
b.forEach(function(y){y.classList.toggle('on',y===x)});
c.forEach(function(k){k.classList.toggle('hide',x.dataset.f!=='all'&&k.dataset.c!==x.dataset.f)})})});
c.forEach(function(k){k.addEventListener('click',function(e){e.preventDefault()})})
}catch(e){}
