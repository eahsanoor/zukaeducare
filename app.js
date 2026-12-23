const WA='8801323139681',WT='8801317566396';let C,L=localStorage.getItem('lang')||'en';
const t=x=>x?(x[L]||x.en||''):'',wa=(n,m)=>`https://wa.me/${n}?text=${encodeURIComponent(m||'')}`;
const px=(...a)=>window.fbq&&window.PIXEL_ID&&fbq(...a);
const li=s=>'<ul>'+t(s).split('\n').filter(Boolean).map(x=>`<li>${x}</li>`).join('')+'</ul>';
const P=['eap','kap','bachelors','masters','phd'];
const nav=(h,x)=>`<a href="${h}" data-l>${t(C.ui[x])}</a>`;
function menu(){document.getElementById('menu').innerHTML=nav('/','home')+`<div class="dd"><button class="l">${t(C.ui.study)} ▾</button><div class="m"><div class="grp"><small>${t(C.ui.lang)}</small><a href="/study/eap" data-l>EAP</a><a href="/study/kap" data-l>KAP</a></div>${['bachelors','masters','phd'].map(p=>`<a href="/study/${p}" data-l>${t(C.programs[p].title)}</a>`).join('')}</div></div>`+nav('/apply','apply')+nav('/about','about')+nav('/faq','faq')+nav('/contact','contact')+`<a href="${wa(WT,'Hello Zuka EduCare, I want to know about Korea tourist visa.')}" target="_blank" rel="noopener" data-wa>${t(C.ui.tourist)}</a><div class="lang">${['en','bn','ko'].map(l=>`<button class="${l==L?'on':''}" data-lg="${l}">${{en:'EN',bn:'বাং',ko:'한국어'}[l]}</button>`).join('')}</div>`;
document.getElementById('foot').innerHTML=`<span class="flogo"><img src="/logo-full.jpg" alt="Zuka EduCare"></span><p>${t(C.site.tag)}</p><p>📍 ${C.site.address}<br>✉ <a href="mailto:${C.site.email}">${C.site.email}</a><br>WhatsApp: <a data-wa href="${wa(WA)}" target="_blank" rel="noopener">+${WA.replace(/(\d{3})(\d{4})(\d{6})/,'$1 $2-$3')}</a></p><p style="opacity:.7">© ${new Date().getFullYear()} Zuka EduCare. ${t(C.site.disc)}</p>`;
document.getElementById('wa').href=wa(WA,'Hello Zuka EduCare, I want to know about studying in Korea.')}
const cta=m=>`<a class="btn" data-wa target="_blank" rel="noopener" href="${wa(WA,m||'Hello Zuka EduCare')}">${t(C.ui.talk)}</a>`;
const R={
'/':()=>{const h=C.home;return`<div class="hero"><div class="w"><h1>${t(h.title)}</h1><p>${t(h.sub)}</p><p><span class="free">${t(C.ui.free)}</span></p><div class="btns">${cta()}<a class="btn n" href="/apply" data-l style="background:#fff;color:var(--navy)">${t(C.ui.apply)}</a></div></div></div>
<section><div class="w"><h2>${t(h.whyT)}</h2><div class="grid">${h.why.map(c=>`<div class="card"><h3>${t(c.t)}</h3><p>${t(c.d)}</p></div>`).join('')}</div></div></section>
<section style="background:#fff"><div class="w"><h2>${t(C.ui.programs)}</h2><div class="grid">${P.map(p=>`<a class="card" href="/study/${p}" data-l style="text-decoration:none"><h3>${p=='eap'||p=='kap'?p.toUpperCase():t(C.programs[p].title)}</h3><p>${t(C.programs[p].intro)}</p></a>`).join('')}</div></div></section>
<section><div class="w"><h2>${t(h.dreamT)}</h2><p style="max-width:720px">${t(h.dream)}</p><p>${h.unis.join(' · ')} ${t(h.more)}</p><p class="upd">${t(C.ui.nologo)}</p>${cta('I have a dream university in Korea.')}</div></section>`},
'/about':()=>{const a=C.about,card=c=>`<div class="card"><h3>${t(c.t)}</h3><p>${t(c.d)}</p></div>`;return`<section><div class="w"><h1>${t(a.title)}</h1><p class="lead">${t(a.body)}</p></div></section><section style="background:#fff"><div class="w"><h2>${t(a.whatT)}</h2><div class="grid">${a.what.map(card).join('')}</div></div></section><section><div class="w"><h2>${t(a.valT)}</h2><div class="grid">${a.val.map(card).join('')}</div><h3 style="margin-top:32px">${t(a.uniT)}</h3><p>${C.home.unis.join(' · ')} ${t(C.home.more)}</p><div class="warn">${t(a.note)}</div><p>${cta('Hello Zuka EduCare, I want to know more about your services.')}</p></div></section>`},
'/contact':()=>`<section><div class="w"><h1>${t(C.ui.contact)}</h1><div class="cgrid"><div class="card"><h3>${t(C.ui.reach)}</h3><p><b>${t(C.ui.addr)}</b><br>${C.site.address}</p><p><b>Email</b><br><a href="mailto:${C.site.email}">${C.site.email}</a></p><p><b>WhatsApp</b><br><a data-wa target="_blank" rel="noopener" href="${wa(WA)}">+880 1323-139681</a></p><p>${cta()}</p></div><form id="cf" class="card"><h3>${t(C.ui.formT)}</h3><input name="n" required placeholder="${t(C.ui.name)}"><input name="p" required placeholder="${t(C.ui.phone)}"><textarea name="m" rows="4" placeholder="${t(C.ui.msg)}"></textarea><button class="btn n" style="border:0;cursor:pointer">${t(C.ui.send)}</button></form></div></div></section>`,
'/faq':()=>`<section><div class="w"><h1>FAQ</h1>${C.faq.map(f=>`<details class="q"><summary>${t(f.q)}</summary><p>${t(f.a)}</p></details>`).join('')}</div></section>`,
'/apply':()=>`<section><div class="w"><h1>${t(C.apply.title)}</h1><p>${t(C.apply.sub)}</p><div class="agrid"><div><ol class="flow">${C.apply.steps.map((s,i)=>`<li data-n="${i+1}" class="${s.hl?'hl':''}"><b>${t(s.t)}</b><br>${t(s.d)}</li>`).join('')}</ol><div class="warn">${t(C.apply.note)}</div><p>${cta('I want to start my application.')}</p></div><aside class="card dbox"><h3>${t(C.ui.docsBox)}</h3>${li(C.common.docs)}<p class="upd">${t(C.ui.docsNote)}</p></aside></div></div></section>`};
function prog(k){const p=C.programs[k],c=C.common;px('track','ViewContent',{content_name:k});
const row=(h,b)=>`<div class="tut"><h3>${t(C.ui[h])}</h3>${b}</div>`;
return`<section><div class="w"><h1>${k=='eap'||k=='kap'?k.toUpperCase()+' · ':''}${t(p.title)}</h1><p style="max-width:720px">${t(p.intro)}</p>
${row('intake',`<p>${t(p.intake)}</p>`)}${row('deadline',`<p>${t(p.deadline)}</p>`)}${row('elig',li(p.elig))}${row('bank',`<p>${t(p.bank)}</p>${li(c.bank)}`)}${row('docs',li(c.docs))}${row('att',li(c.att))}${row('cost',`<p>${t(p.cost)}</p>`)}${row('tips',li(p.tips))}
<div class="warn">${t(C.ui.confirm)} <span class="upd">${t(C.ui.upd)}: ${p.updated}</span></div><p>${cta('I want to know about '+k.toUpperCase()+' admission.')}</p></div></section>`}
function render(){const path=location.pathname.replace(/\/$/,'')||'/';let h;
const m=path.match(/^\/study\/(\w+)$/);h=m&&C.programs[m[1]]?prog(m[1]):(R[path]||R['/'])();
document.getElementById('app').innerHTML=h;document.documentElement.lang=L;
document.title=(m&&C.programs[m[1]]?t(C.programs[m[1]].title)+' | ':'')+'Zuka EduCare';px('track','PageView');window.scrollTo(0,0);
const f=document.getElementById('cf');if(f)f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);px('track','Lead');open(wa(WA,`Name: ${d.get('n')}\nPhone: ${d.get('p')}\n${d.get('m')}`),'_blank')}}
document.addEventListener('click',e=>{const a=e.target.closest('a[data-l]');if(a){e.preventDefault();history.pushState({},'',a.getAttribute('href'));render();document.getElementById('menu').classList.remove('o');return}
if(e.target.closest('a[data-wa],#wa'))px('track','Contact');
const b=e.target.closest('[data-lg]');if(b){L=b.dataset.lg;localStorage.setItem('lang',L);menu();render();return}
if(e.target.closest('#burger'))return document.getElementById('menu').classList.toggle('o');
const d=e.target.closest('.dd button');if(d)d.parentElement.classList.toggle('o');else document.querySelectorAll('.dd.o').forEach(x=>x.classList.remove('o'))});
addEventListener('popstate',render);
fetch('/content.json').then(r=>r.json()).then(j=>{C=j;menu();render()});
