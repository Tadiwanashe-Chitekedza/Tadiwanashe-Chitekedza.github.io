const t=document.querySelector('.toggle'),m=document.querySelector('.menu');
if(t){t.addEventListener('click',()=>{const o=m.classList.toggle('open');t.setAttribute('aria-expanded',o)});
m.addEventListener('click',e=>{if(e.target.tagName==='A'){m.classList.remove('open');t.setAttribute('aria-expanded',false)}})}
const f=document.querySelector('#contact-form');
if(f){f.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(f);
const s=encodeURIComponent('Portfolio inquiry from '+d.get('name'));
const b=encodeURIComponent(d.get('message')+'\n\n— '+d.get('name')+' ('+d.get('email')+')');
location.href='mailto:tadichitekedza@gmail.com?subject='+s+'&body='+b;})}
