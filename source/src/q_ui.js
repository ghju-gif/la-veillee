const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* espaces insécables avant la ponctuation haute française */
const fr=s=>esc(s).replace(/ (?=[:;!?»%])/g,'\u00a0').replace(/« /g,'«\u00a0');
const put=(el,h)=>{if(typeof el==='string')el=$(el);if(!el||el._h===h)return false;el._h=h;el.innerHTML=h;return true};
const app=$('#app'),H={};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const f=H[b.dataset.a];if(f){f(b.dataset.x,b)}});
const btn=(a,x,l,c='',dis)=>`<button type="button" class="b ${c}" data-a="${a}" data-x="${esc(x)}" ${dis?'disabled':''}>${l}</button>`;
const ALPHA='BCDFGHJKLMNPQRSTVWXZ';
const newCode=()=>'M'+[...crypto.getRandomValues(new Uint8Array(4))].map(b=>ALPHA[b%20]).join('');
const cleanCode=s=>String(s||'').toUpperCase().replace(/[^A-Z]/g,'').slice(0,5);
const baseUrl=()=>location.href.split('#')[0];
let wl=null;const awake=async()=>{try{if(navigator.wakeLock&&!document.hidden)wl=await navigator.wakeLock.request('screen')}catch(e){}};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&wl)awake()});
let toastT;function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),3200)}
