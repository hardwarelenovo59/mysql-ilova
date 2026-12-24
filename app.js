const KEY='mysqlapp',$=s=>document.querySelector(s);
let S={theme:'auto',fs:16,n:10,timer:true,done:{},best:0,tasks:{}};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mq=matchMedia('(prefers-color-scheme: dark)');
const isDark=()=>S.theme==='dark'||S.theme==='auto'&&mq.matches;
function look(){document.documentElement.dataset.theme=isDark()?'dark':'light';document.documentElement.style.setProperty('--fs',S.fs+'px');$('#tg').textContent=isDark()?'☀️':'🌙'}
mq.addEventListener('change',look);
$('#tg').onclick=()=>{S.theme=isDark()?'light':'dark';save();look();if(tab==='set')render()};
const TABS=[['learn','📚 Darslar'],['lab','⌨️ Mashq'],['test','📝 Test'],['set','⚙️ Sozlama']];
let tab='learn',lesson=null,quiz=null,task=0,sql='SELECT * FROM talabalar;',tick;
const btn=(t,fn,c='')=>{const b=document.createElement('button');b.className='btn '+c;b.innerHTML=t;b.onclick=fn;return b};
const card=h=>{const d=document.createElement('div');d.className='card';d.innerHTML=h;$('#m').append(d);return d};
function go(t){tab=t;lesson=null;quiz=null;render()}
function render(){
  clearInterval(tick);$('#m').innerHTML='';$('#nav').innerHTML='';
  TABS.forEach(([k,n])=>$('#nav').append(btn(n,()=>go(k),k===tab?'on':'')));
  $('#nav').querySelectorAll('button').forEach(b=>b.classList.remove('btn'));
  ({learn,lab,test,set})[tab]();
}
function learn(){
  if(lesson===null){
    const n=Object.keys(S.done).length;
    card(`<h2>Oʻquv dasturi</h2><div class="mut">${n} / ${L.length} dars testdan oʻtildi</div><progress max="${L.length}" value="${n}"></progress>`);
    L.forEach((l,i)=>$('#m').append(btn(`${S.done[i]?'✅':i+1+'.'} ${l[0]}`,()=>{lesson=i;render();scrollTo(0,0)},'row')));
    return;
  }
  const l=L[lesson],d=card(`<h2>${lesson+1}. ${l[0]}</h2><p>${esc(l[1])}</p><pre>${esc(l[2])}</pre>`);
  d.append(btn('Dars testi',()=>{const i=lesson;tab='test';start(l[3],i)},'p'),btn('Mashq qilish',()=>go('lab')));
  if(lesson)d.append(btn('← Oldingi',()=>{lesson--;render()}));
  if(lesson<L.length-1)d.append(btn('Keyingi →',()=>{lesson++;render();scrollTo(0,0)}));
  d.append(btn('Roʻyxat',()=>go('learn')));
}
let db;
function reset(){db=new alasql.Database();SEED.forEach(q=>db.exec(q))}
const run=q=>db.exec(q.replace(/^\s*(DESCRIBE|DESC)\s+(\w+)\s*$/i,'SHOW COLUMNS FROM $2'));
function show(r){
  if(Array.isArray(r)){
    if(!r.length)return '<p class="mut">Natija boʻsh.</p>';
    if(Array.isArray(r[0])||typeof r[0]!=='object')return r.map(show).join('');
    const k=Object.keys(r[0]);
    return `<div class="scroll"><table><tr>${k.map(x=>`<th>${esc(x)}</th>`).join('')}</tr>${r.map(o=>`<tr>${k.map(x=>`<td>${esc(o[x]??'NULL')}</td>`).join('')}</tr>`).join('')}</table></div><p class="mut">${r.length} qator</p>`;
  }
  return `<p class="ok">Bajarildi (${esc(r)})</p>`;
}
const norm=(r,ord)=>{const a=r.map(o=>JSON.stringify(Object.values(o)));return JSON.stringify(ord?a:a.sort())};
function lab(){
  if(!window.alasql){card('<p class="no">SQL dvigateli yuklanmadi. Internetni tekshirib, sahifani yangilang.</p>');return}
  if(!db)reset();
  const d=card(`<h2>Mashq maydoni</h2><p class="mut">Bu haqiqiy MySQL server emas, brauzerdagi SQL taqlidi. Ayrim MySQL buyruqlari ishlamasligi mumkin.<br>Jadvallar: <b>talabalar</b> (id, ism, yosh, shahar, ball) va <b>baholar</b> (id, talaba_id, fan, ball). JOIN mashqlari uchun baholar jadvali ham tayyor.</p>
  <label for="tk">Topshiriq</label><select id="tk">${T.map((t,i)=>`<option value="${i}">${S.tasks[i]?'✅ ':''}${i+1}. ${t[0]}</option>`).join('')}</select>
  <p class="mut">${Object.keys(S.tasks).filter(k=>S.tasks[k]).length} / ${T.length} mashq bajarildi</p><p><b>${T[task][0]}</b></p><textarea id="q" spellcheck="false" aria-label="SQL soʻrov">${esc(sql)}</textarea>`),out=document.createElement('div');
  $('#tk').value=task;$('#tk').onchange=e=>{task=+e.target.value;render()};
  $('#q').oninput=e=>sql=e.target.value;
  const exec=check=>{
    try{
      const r=run(sql.trim().replace(/;\s*$/,''));out.innerHTML=show(r);
      if(check){
        const good=new alasql.Database();SEED.forEach(q=>good.exec(q));
        const ok=Array.isArray(r)&&norm(r,T[task][2])===norm(good.exec(T[task][1]),T[task][2]);
        if(ok){S.tasks[task]=1;save()}
        out.insertAdjacentHTML('afterbegin',ok?'<p class="ok"><b>✅ Toʻgʻri!</b></p>':'<p class="no"><b>❌ Hali toʻgʻri emas.</b> Ustunlar va shartni tekshiring (jadval oʻzgargan boʻlsa, tiklang).</p>');
      }
    }catch(e){out.innerHTML=`<p class="no">Xato: ${esc(e.message)}</p>`}
  };
  d.append(btn('▶ Bajarish',()=>exec(false),'p'),btn('Tekshirish',()=>exec(true)),btn('Yechim',()=>{sql=T[task][1]+';';$('#q').value=sql}),btn('Jadvalni tiklash',()=>{reset();out.innerHTML='<p class="ok">Jadval tiklandi.</p>'}),out);
}
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function start(qs,id){quiz={id,i:0,score:0,pick:null,miss:[],left:qs.length*30,qs:mix(qs).map(q=>({q:q[0],a:q[1],why:q[4],o:mix(q.slice(1,4))}))};render();scrollTo(0,0)}
function test(){
  if(!quiz){
    const d=card(`<h2>Testlar</h2><p>Yakuniy imtihon: ${S.n} ta aralash savol. 80% — oʻtish balli.</p><p class="mut">Eng yaxshi natija: ${S.best}%</p>`);
    d.append(btn('Imtihonni boshlash',()=>start(mix(L.flatMap(l=>l[3])).slice(0,S.n),'exam'),'p'));
    card('<h2>Mavzu boʻyicha test</h2>');
    L.forEach((l,i)=>$('#m').append(btn(`${S.done[i]?'✅':'▫️'} ${l[0]}`,()=>start(l[3],i),'row')));
    return;
  }
  const z=quiz;
  if(z.i>=z.qs.length){
    const p=Math.round(z.score/z.qs.length*100);
    if(z.id==='exam')S.best=Math.max(S.best,p);else if(p>=80)S.done[z.id]=1;
    save();
    const d=card(`<h2>${p>=80?'🎉 Oʻtdingiz!':'Yana bir bor urinib koʻring'}</h2><p>${z.score} / ${z.qs.length} — ${p}%</p>${z.miss.length?'<h2>Xatolar</h2>'+z.miss.map(q=>`<p><b>${esc(q.q)}</b><br><span class="ok">${esc(q.a)}</span> — ${esc(q.why)}</p>`).join(''):''}`);
    d.append(btn('Testlar roʻyxati',()=>go('test'),'p'),btn('Darslar',()=>go('learn')));return;
  }
  const q=z.qs[z.i],timed=S.timer&&z.id==='exam';
  const d=card(`<div class="mut">Savol ${z.i+1} / ${z.qs.length} <span id="tm"></span></div><h2>${esc(q.q)}</h2>`);
  q.o.forEach(o=>{
    const done=z.pick!==null,c=done&&o===q.a?'ok':done&&o===z.pick?'no':'';
    const b=btn((c==='ok'?'✅ ':c==='no'?'❌ ':'')+esc(o),()=>{z.pick=o;if(o===q.a)z.score++;else z.miss.push(q);render()},'row '+c);
    b.disabled=done;d.append(b);
  });
  if(z.pick!==null){d.insertAdjacentHTML('beforeend',`<p class="mut">${esc(q.why)}</p>`);d.append(btn('Davom etish →',()=>{z.i++;z.pick=null;render()},'p'))}
  d.append(btn('Chiqish',()=>go('test')));
  if(timed){
    const paint=()=>$('#tm').textContent=`· ⏱ ${Math.floor(z.left/60)}:${String(z.left%60).padStart(2,'0')}`;paint();
    tick=setInterval(()=>{if(--z.left<=0){z.qs.slice(z.i+(z.pick!==null)).forEach(x=>z.miss.push(x));z.i=z.qs.length;render()}else paint()},1000);
  }
}
let ask=false;
function set(){
  const d=card(`<h2>Sozlamalar</h2>
  <p><label for="th">Rejim</label><select id="th"><option value="auto">Qurilmaga mos</option><option value="light">Kunduzgi</option><option value="dark">Tungi</option></select></p>
  <p><label for="fsz">Shrift oʻlchami</label><select id="fsz"><option value="14">Kichik</option><option value="16">Oʻrta</option><option value="19">Katta</option></select></p>
  <p><label for="cnt">Imtihon savollari soni</label><select id="cnt"><option>10</option><option>20</option><option>30</option><option>42</option><option>54</option><option>60</option><option>66</option></select></p>
  <p><label><input type="checkbox" id="tmr"> Imtihonda vaqt cheklovi (har savolga 30 soniya)</label></p>`);
  const bind=(id,k,num)=>{const e=$(id);e.value=S[k];e.onchange=()=>{S[k]=num?+e.value:e.value;save();look()}};
  bind('#th','theme');bind('#fsz','fs',1);bind('#cnt','n',1);
  $('#tmr').checked=S.timer;$('#tmr').onchange=e=>{S.timer=e.target.checked;save()};
  d.append(btn(ask?'Ha, oʻchirilsin':'Natijalarni oʻchirish',()=>{if(ask){S.done={};S.tasks={};S.best=0;save()}ask=!ask;render()},ask?'no':''));
  card('<p class="mut">Mustaqil oʻquv ilovasi, MySQL yoki Oracle kompaniyasining rasmiy mahsuloti emas. Natijalar shu brauzerda saqlanadi.</p>');
}
look();render();
