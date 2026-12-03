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

try{
var vm=document.getElementById('vm'),vb=document.getElementById('vb'),vx=document.getElementById('vx'),lastF=null;
function vsrc(u){
var m=u.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
if(m)return{t:'f',s:'https://www.youtube.com/embed/'+m[1]+'?autoplay=1&rel=0&playsinline=1'};
m=u.match(/vimeo\.com\/(?:video\/)?(\d+)/);
if(m)return{t:'f',s:'https://player.vimeo.com/video/'+m[1]+'?autoplay=1'};
if(/\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(u))return{t:'v',s:u};
return null}
function vopen(u){
var v=vsrc(u);if(!v)return false;
vb.innerHTML='';
var el;
if(v.t==='f'){el=document.createElement('iframe');el.src=v.s;el.allow='autoplay; fullscreen; picture-in-picture';el.allowFullscreen=true;el.title='Video'}
else{el=document.createElement('video');el.src=v.s;el.controls=true;el.autoplay=true;el.playsInline=true}
vb.appendChild(el);vm.hidden=false;document.body.classList.add('vopen');lastF=document.activeElement;vx.focus();return true}
function vclose(){
if(vm.hidden)return;
vb.innerHTML='';vm.hidden=true;document.body.classList.remove('vopen');
if(lastF&&lastF.focus)try{lastF.focus()}catch(e){}}
$('.card').forEach(function(k){k.addEventListener('click',function(e){
e.preventDefault();var u=k.dataset.video;if(u)vopen(u.trim())})});
vx.addEventListener('click',vclose);
vm.addEventListener('click',function(e){if(e.target===vm)vclose()});
document.addEventListener('keydown',function(e){if(e.key==='Escape')vclose()})
}catch(e){}
