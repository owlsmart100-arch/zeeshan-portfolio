const $=s=>document.querySelectorAll(s),ids=[...$('section')].map(s=>s.id);
document.body.classList.add('js');
function show(){const h=ids.includes(location.hash.slice(1))?location.hash.slice(1):'about';
$('section').forEach(s=>s.classList.toggle('on',s.id==h));$('nav a').forEach(a=>a.classList.toggle('on',a.hash=='#'+h));scrollTo(0,0)}
addEventListener('hashchange',show);show();
const clock=()=>document.getElementById('clock').textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Karachi',hour:'2-digit',minute:'2-digit'});clock();setInterval(clock,30000);
f.onchange=()=>$('[data-c]').forEach(p=>p.hidden=f.value&&p.dataset.c!=f.value);
document.getElementById('map').onclick=e=>e.target.parentNode.innerHTML='<iframe title="Map of Lahore" src="https://maps.google.com/maps?q=Lahore&z=11&output=embed"></iframe>';
document.getElementById('form').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target);
location.href='https://wa.me/923241741160?text='+encodeURIComponent(`${d.get('s')}\n\n${d.get('m')}\n\n${d.get('n')} (${d.get('e')})`)};
