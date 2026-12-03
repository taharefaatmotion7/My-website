document.getElementById('y').textContent=new Date().getFullYear();
const b=document.querySelectorAll('.filters button'),c=document.querySelectorAll('.card');
b.forEach(x=>x.onclick=()=>{b.forEach(y=>y.classList.toggle('on',y===x));
c.forEach(k=>k.classList.toggle('hide',x.dataset.f!=='all'&&k.dataset.c!==x.dataset.f))});
c.forEach(k=>k.addEventListener('click',e=>e.preventDefault()));
