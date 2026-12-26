document.documentElement.classList.add('js');
const b=document.getElementById('menu'),n=document.getElementById('nav');
const set=o=>{n.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};
b.onclick=()=>set(!n.classList.contains('open'));
addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
if(matchMedia('(prefers-reduced-motion:reduce)').matches)document.querySelectorAll('svg.net').forEach(v=>v.pauseAnimations());
const f=document.getElementById('f');
if(f){const t=new URLSearchParams(location.search).get('type');if([...f.type.options].some(o=>o.value===t))f.type.value=t;
f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);
location.href='mailto:hello@streetmass.us.ci?subject='+encodeURIComponent(d.get('type')+' enquiry from '+d.get('name'))+'&body='+encodeURIComponent(d.get('message')+'\n\n'+d.get('name')+'\n'+d.get('email'));
document.getElementById('st').textContent='Press send in your email app. If nothing opened, email hello@streetmass.us.ci directly.'}}