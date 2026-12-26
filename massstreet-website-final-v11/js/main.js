document.documentElement.classList.add('js');
const b=document.getElementById('menu'),n=document.getElementById('nav');
const set=o=>{n.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};
b.onclick=()=>set(!n.classList.contains('open'));
addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
if(matchMedia('(prefers-reduced-motion:reduce)').matches)document.querySelectorAll('svg.net').forEach(v=>v.pauseAnimations());
const f=document.getElementById('f');
if(f){const ok=document.getElementById('ok');ok.onclick=e=>{if(e.target===ok)ok.close()};
const t=new URLSearchParams(location.search).get('type');if([...f.type.options].some(o=>o.value===t))f.type.value=t;
f.noValidate=true;
const em=f.elements.namedItem('email'),emErr=document.getElementById('email-err'),note=document.getElementById('st');
const emailOk=()=>em.validity.valid&&/@.+\.[^.]{2,}$/.test(em.value);
const showEmail=bad=>{emErr.hidden=!bad;if(bad){em.setAttribute('aria-invalid','true');em.setAttribute('aria-describedby','email-err')}else{em.removeAttribute('aria-invalid');em.removeAttribute('aria-describedby')}};
const required=[['name','your name'],['email','your email'],['message','your message']];
const missing=()=>required.filter(([k])=>!f.elements.namedItem(k).value.trim());
let asked=false;
const showMissing=()=>{const m=missing();asked=m.length>0;note.style.color='#ff6b81';note.textContent=asked?'Please fill in the required fields: '+m.map(x=>x[1]).join(', ')+'.':''};
em.onchange=()=>{if(em.value&&!emailOk())showEmail(true)};
f.oninput=()=>{if(emailOk())showEmail(false);if(asked)showMissing()};
f.onsubmit=async e=>{e.preventDefault();
showMissing();
const badEmail=!emErr.hidden&&!emailOk()||em.value!==''&&!emailOk();
showEmail(badEmail);
if(asked||badEmail){const first=required.map(([k])=>f.elements.namedItem(k)).find(x=>!x.value.trim()||x===em&&badEmail);first.focus();return}
const st=document.getElementById('st'),btn=f.querySelector('button'),d=new FormData(f);
d.set('subject','MASS STREET: '+d.get('type')+' enquiry');
btn.disabled=true;st.style.color='';st.textContent='Sending your enquiry...';
const c=new AbortController(),timer=setTimeout(()=>c.abort(),15000);
try{const r=await fetch(f.action,{signal:c.signal,method:'POST',headers:{Accept:'application/json'},body:d});
const j=await r.json();if(!r.ok||!j.success)throw new Error();
f.reset();st.textContent='';document.getElementById('ok').showModal()}
catch(x){st.style.color='#ff6b81';st.textContent=c.signal.aborted?'The request timed out, so we could not confirm your enquiry was sent. Please try again or email hello@streetmass.us.ci.':'Sorry, your enquiry could not be sent. Please try again or email hello@streetmass.us.ci.'}
finally{clearTimeout(timer);btn.disabled=false}}}