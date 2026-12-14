(function(){
  const KEY='zoneSiteInboxV1';
  function read(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch(_){return []}}
  function add(kind,details){const rows=read();rows.unshift({id:Date.now()+Math.random(),kind,details,when:new Date().toLocaleString()});localStorage.setItem(KEY,JSON.stringify(rows.slice(0,100)));}
  window.ZoneInbox={add};
  document.addEventListener('submit',function(e){const f=e.target;if(!f.matches('form[data-zone-inbox]'))return;const kind=f.dataset.zoneInbox;const pick={};['program','start','ftpt','care','nap','potty','role','availability','experience','scope'].forEach(id=>{const el=f.querySelector('#'+id);if(el&&el.value)pick[id]=el.value});const days=[...f.querySelectorAll('.day-checks input:checked')].map(x=>x.parentElement.textContent.trim());if(days.length)pick.days=days;if(Object.keys(pick).length)add(kind,pick);},true);
  const list=document.getElementById('inboxEntries');if(!list)return;
  function render(){const rows=read();document.getElementById('inboxCount').textContent=rows.length+' saved entries on this device';list.replaceChildren();if(!rows.length){list.innerHTML='<article class="info-card c-blue"><h2>Nothing here yet</h2><p>Enrollment, staff applications, and shop selections saved on this device will appear here.</p></article>';return;}rows.forEach(r=>{const card=document.createElement('article');card.className='info-card c-green';const h=document.createElement('h2');h.textContent=r.kind;const time=document.createElement('p');time.textContent=r.when;const pre=document.createElement('pre');pre.textContent=JSON.stringify(r.details,null,2);card.append(h,time,pre);list.append(card);});}
  document.getElementById('clearInbox').addEventListener('click',function(){localStorage.removeItem(KEY);render()});
  const loginForm=document.getElementById('inboxLoginForm'), protectedInbox=document.getElementById('inboxProtected');
  function unlock(){document.getElementById('inboxLoginPanel').hidden=true;protectedInbox.hidden=false;render();}
  loginForm.addEventListener('submit',function(e){e.preventDefault();if(document.getElementById('inboxBadge').value.trim()!=='ZON-001'||document.getElementById('inboxPassword').value!=='Handprint2026'){document.getElementById('inboxLoginError').textContent='Badge number or password is incorrect.';return;}sessionStorage.setItem('zoneInboxUnlocked','1');unlock();});
  if(sessionStorage.getItem('zoneInboxUnlocked')==='1')unlock();
})();
