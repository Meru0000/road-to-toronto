const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fresh=()=>({start:new Date().toLocaleDateString('en-CA'),done:{},scores:[],mistakes:[],speak:[],write:[]});
let S=fresh(),db,tab='today',tick,rec,sr;
const req=r=>new Promise((a,b)=>{r.onsuccess=()=>a(r.result);r.onerror=()=>b(r.error)});
async function load(){try{const o=indexedDB.open('rtt',1);o.onupgradeneeded=()=>o.result.createObjectStore('s');db=await req(o);S={...S,...await req(db.transaction('s').objectStore('s').get('state'))};save()}catch(e){alert('Хранилище недоступно: прогресс не сохранится.')}}
const save=()=>{try{db.transaction('s','readwrite').objectStore('s').put(S,'state')}catch(e){}};
const today=()=>new Date().toLocaleDateString('en-CA');
const week=()=>Math.min(24,Math.max(1,Math.floor((new Date(today())-new Date(S.start))/6048e5)+1));
const chap=w=>CH[Math.ceil(w/4)-1];
const card=h=>`<div class="g">${h}</div>`,btn=(t,f,c='')=>`<button class="${c}" onclick="${f}">${t}</button>`;
function go(t){tab=t;clearInterval(tick);if(rec&&rec.state=='recording')rec.stop();if(sr)sr.stop();speechSynthesis?.cancel();V[t]();
 $('#n').innerHTML=[['today','Сегодня'],['plan','План'],['skills','Тренировка'],['stats','Прогресс'],['data','Копия']].map(([k,v])=>btn(v,`go('${k}')`,k==t?'on':'')).join('');scrollTo(0,0)}
function timer(sec,el,end){clearInterval(tick);const t=Date.now()+sec*1000;tick=setInterval(()=>{const l=Math.max(0,Math.round((t-Date.now())/1000)),e=$(el);if(e)e.textContent=Math.floor(l/60)+':'+String(l%60).padStart(2,'0');if(!l){clearInterval(tick);end&&end()}},250)}
const V={
today(){const w=week(),c=chap(w),d=new Date().getDay(),p=PLAN[d]||PLAN[1],done=S.done[today()]||[];
 $('#m').innerHTML=`<h1>Road to Toronto</h1><p class="m">Неделя ${w} из 24, глава «${c[0]}». Тема: ${c[2].split('|')[(w-1)%4]}.</p><div class="bar"><i style="width:${w/24*100}%"></i></div>`+
 (PLAN[d]?'':card('Выходной: занятие по желанию. Ниже план понедельника.'))+
 (S.scores.some(x=>x.k=='Diagnostic')?'':card('Начни с диагностики.<br>'+btn('Пройти диагностику',"diag()",'p')))+
 p.map(([k,m],i)=>card(`<h2>${k=='Challenge'?'Weekly Challenge':k=='Mistakes'?'Работа над ошибками':k}</h2><small>${m} мин <b id="t${i}"></b></small><br>${btn('Начать',`open_('${k}');`,'p')} ${btn(done.includes(i)?'✓ Выполнено':'Отметить выполненным',`mark(${i})`)}`)).join('')},
plan(){$('#m').innerHTML='<h1>24 недели</h1>'+CH.map((c,i)=>card(`<h2>${i+1}. ${c[0]}</h2><p>${c[1]}</p>`+c[2].split('|').map((t,j)=>`<div class="${week()==i*4+j+1?'':'m'}">Неделя ${i*4+j+1}: ${t}</div>`).join(''))).join('')},
skills(){$('#m').innerHTML='<h1>Тренировка</h1>'+card(['Grammar','Vocabulary','Listening','Reading','Speaking','Writing','Challenge','Mistakes'].map(k=>btn(k,`open_('${k}')`)).join(' ')+'<br>'+btn('Диагностика','diag()'))},
stats(){const days=Object.keys(S.done).filter(d=>S.done[d].length).length,by={};S.scores.forEach(s=>(by[s.k]=by[s.k]||[]).push(s.p));
 $('#m').innerHTML='<h1>Прогресс</h1>'+card(`Дней с занятиями: ${days}<br>Устных ответов: ${S.speak.length}<br>Письменных работ: ${S.write.length}<br>Ошибок на повторение: ${S.mistakes.length}`)+Object.entries(by).map(([k,a])=>card(`${k}: последний ${a.at(-1)}%, средний ${Math.round(a.reduce((x,y)=>x+y)/a.length)}%<div class="bar"><i style="width:${a.at(-1)}%"></i></div>`)).join('')+
 [...S.write,...S.speak].sort((a,b)=>b.id-a.id).map(x=>card(`<small>${x.d}. ${esc(x.task)}</small><details><summary>Открыть</summary><p>${esc(x.text)}</p><textarea id="f${x.id}" placeholder="Вставь сюда отзыв AI и свои заметки">${esc(x.fb||'')}</textarea>${btn('Сохранить отзыв',`fb(${x.id})`)}</details>`)).join('')},
data(){$('#m').innerHTML='<h1>Резервная копия</h1>'+card('Прогресс хранится только на этом устройстве. Скачивай копию каждую пятницу.<br>'+btn('Экспорт JSON','exp()','p')+'<p>Импорт заменит текущий прогресс:</p><input type="file" accept=".json" onchange="imp(this.files[0])">')+card(`Дата начала программы<br><input type="date" value="${S.start}" onchange="if(this.value){S.start=this.value;save()}">`)}};
function mark(i){const a=S.done[today()]||=[];a.includes(i)?a.splice(a.indexOf(i),1):a.push(i);save();go('today')}
function fb(id){[...S.write,...S.speak].find(x=>x.id==id).fb=$('#f'+id).value;save();alert('Сохранено')}
const mix=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const pool=k=>Q[k].map(q=>({k,q}));
let quiz=[],kind='';
function ask(k,items,head=''){kind=k;quiz=items;$('#m').innerHTML=`<h1>${k}</h1>${head}`+items.map((it,i)=>{const q=it.q;return card(`<b>${esc(it.k=='Vocabulary'?'Переведи: '+q[0]:q[0])}</b>`+mix(q.slice(1,4)).map(o=>`<label><input type="radio" name="q${i}" value="${esc(o)}"> ${esc(o)}</label>`).join('')+`<p id="r${i}"></p>`)}).join('')+btn('Проверить','check()','p')}
function check(){let n=0;quiz.forEach((it,i)=>{const q=it.q,v=document.querySelector(`[name=q${i}]:checked`)?.value,ok=v===q[1];n+=ok;$('#r'+i).textContent=ok?'Верно. '+(q[4]||''):`Правильно: ${q[1]}. ${q[4]||''}`;
 S.mistakes=S.mistakes.filter(m=>m.q[0]!==q[0]);if(!ok)S.mistakes.push(it)});
 const p=Math.round(n/quiz.length*100);S.scores.push({k:kind,p,d:today()});save();document.querySelector('#m>button').outerHTML=card(`<h2>${n} из ${quiz.length} (${p}%)</h2>${p<70?'Повтори объяснения и вернись к заданию.':'Хорошая работа. Small lessons. Big dreams.'}`+(kind=='Diagnostic'?'<p>Это ориентир по базе, а не балл IELTS. Ещё запиши один устный ответ и один текст в разделе «Тренировка».</p>':''))}
function diag(){ask('Diagnostic',[...mix(pool('Grammar')).slice(0,7),...mix(pool('Vocabulary')).slice(0,5)])}
function say(i){if(!window.speechSynthesis)return alert('Озвучка не поддерживается этим браузером');speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(L[i][0]);u.lang='en-GB';u.rate=+$('#rate').value;const v=speechSynthesis.getVoices().find(v=>v.name==$('#voice').value);if(v)u.voice=v;speechSynthesis.speak(u)}
function open_(k){clearInterval(tick);
 if(Q[k])return ask(k,mix(pool(k)).slice(0,8));
 if(k=='Challenge')return ask(k,mix([...pool('Grammar'),...pool('Vocabulary')]).slice(0,15),'<p class="m">Boss Battle: 8 минут. <b id="c"></b></p>'),timer(480,'#c',check);
 if(k=='Mistakes')return S.mistakes.length?ask(k,S.mistakes.slice(-10)):($('#m').innerHTML=card('Ошибок пока нет. Они появятся после заданий.'));
 if(k=='Listening'||k=='Reading'){const set=k=='Reading'?R:L,i=(week()+new Date().getDate())%set.length,items=set[i][1].map(q=>({k,q}));
  if(k=='Reading')return ask(k,items,card(set[i][0]));
  const vs=(window.speechSynthesis?.getVoices()||[]).filter(v=>v.lang.startsWith('en'));
  return ask(k,items,card(`${btn('▶ Слушать',`say(${i})`,'p')} <select id="rate"><option value="0.8">0.8×</option><option value="1" selected>1×</option><option value="1.15">1.15×</option></select> <select id="voice">${vs.map(v=>`<option>${esc(v.name)}</option>`).join('')||'<option>Голос по умолчанию</option>'}</select><details><summary>Текст (после ответа)</summary>${set[i][0]}</details>`))}
 const s=k=='Speaking',list=s?SP:WR;
 $('#m').innerHTML=`<h1>${k}</h1>`+card(`<select id="task" style="width:100%" onchange="$('#tt').textContent=this.value">${list.map(t=>`<option>${esc(t)}</option>`).join('')}</select><p id="tt">${esc(list[0])}</p>`+
 (s?`${btn('Подготовка 1 мин',"timer(60,'#c')")} ${btn('● Записать','record()','p')} ${btn('■ Стоп','stop()')} <b id="c"></b><div id="au"></div><p class="m">Расшифровка (если пустая, напечатай по памяти или прослушав запись). Сама запись не сохраняется после закрытия.</p>`
 :`${btn('Таймер 20 мин',"timer(1200,'#c')")} ${btn('Таймер 40 мин',"timer(2400,'#c')")} <b id="c"></b>`)+
 `<textarea id="a" spellcheck="false" oninput="analyse()"></textarea><div id="an" class="m"></div>`+
 (s?['Ответил на все части вопроса','Говорил без долгих пауз','Использовал связки','Привёл пример']:['Ответил на задание','Есть вступление и абзацы','Обзор (Task 1) или ясная позиция (Task 2)','Проверил времена и артикли']).map(t=>`<label><input type="checkbox"> ${t}</label>`).join('')+
 `${btn('Сохранить',`keep(${s})`,'p')} ${btn('Copy for AI Review',`copyAI(${s})`)}<details><summary>Пример сильного начала</summary>${s?"Well, the building I'd like to talk about is… What strikes me most is… The reason it matters to me is that…":"It is often argued that… While I understand this view, I believe… / Overall, it is clear that…"}</details>`)}
let secs=0;
async function record(){if(rec&&rec.state=='recording')return;try{const st=await navigator.mediaDevices.getUserMedia({audio:true}),parts=[],t0=Date.now();rec=new MediaRecorder(st);rec.ondataavailable=e=>parts.push(e.data);
 rec.onstop=()=>{secs=Math.round((Date.now()-t0)/1000);st.getTracks().forEach(t=>t.stop());if($('#au'))$('#au').innerHTML=`<audio controls src="${URL.createObjectURL(new Blob(parts,{type:rec.mimeType}))}"></audio><br>Длительность: ${secs} с`};rec.start();timer(120,'#c',stop);
 const R_=window.SpeechRecognition||window.webkitSpeechRecognition;if(R_){sr=new R_();sr.lang='en-US';sr.continuous=true;const before=$('#a').value;sr.onresult=e=>{if($('#a')){$('#a').value=(before+' '+[...e.results].map(r=>r[0].transcript).join(' ')).trim();analyse()}};sr.onerror=()=>{};sr.start()}}catch(e){alert('Нет доступа к микрофону. Нужен HTTPS и разрешение браузера.')}}
function stop(){clearInterval(tick);if(rec&&rec.state=='recording')rec.stop();if(sr)sr.stop()}
function analyse(){const t=$('#a').value,w=t.toLowerCase().match(/[a-z']+/g)||[],c={};w.filter(x=>x.length>3).forEach(x=>c[x]=(c[x]||0)+1);
 const rep=Object.entries(c).filter(x=>x[1]>2).sort((a,b)=>b[1]-a[1]).slice(0,5).map(x=>x.join(' ×')),fill=(t.match(/\b(um+|uh+|like|you know|basically|actually)\b/gi)||[]).length,
 er=[[/(^|\s)i(\s|')/,'«I» пишется с большой буквы'],[/\b(he|she|it) (go|have|do|like)\b/i,'после he/she/it проверь -s'],[/\bpeoples\b/i,'people уже множественное'],[/\b(informations|advices)\b/i,'неисчисляемое без -s'],[/\bmore (better|easier|bigger)\b/i,'двойная степень сравнения'],[/\ba [aeio]\w+/i,'возможно, нужно an'],[/\bdiscuss about\b/i,'discuss без about']].filter(r=>r[0].test(t)).map(r=>r[1]);
 $('#an').textContent=`Слов: ${w.length}. Абзацев: ${t.split(/\n+/).filter(x=>x.trim()).length}. Повторы: ${rep.join(', ')||'нет'}. Слова-паразиты (проверь по смыслу): ${fill}. Подсказки: ${er.join('; ')||'простых ошибок не найдено (это не полная проверка)'}.`}
function keep(s){const text=$('#a').value.trim();if(!text)return alert('Сначала добавь ответ');(s?S.speak:S.write).push({id:Date.now(),d:today(),task:$('#task').value,text});save();alert('Сохранено. Отзыв можно добавить во вкладке «Прогресс».')}
async function copyAI(s){const text=$('#a').value.trim();if(!text)return alert('Сначала добавь ответ');
 const p=`You are an experienced IELTS Academic examiner and teacher. My target is Overall 6.5.\n\nTASK:\n${$('#task').value}\n\nMY ANSWER${s?' (automatic speech transcript, may contain recognition errors)':''}:\n${text}\n\nAssess it against the public IELTS criteria: ${s?'Fluency and Coherence, Lexical Resource, Grammatical Range and Accuracy. Do NOT assess Pronunciation from a transcript.':'Task Achievement/Response, Coherence and Cohesion, Lexical Resource, Grammatical Range and Accuracy.'}\nGive an approximate band range per criterion (an estimate, not an official score), explain my mistakes in Russian, suggest 3 concrete improvements, and show a more natural sample answer.`;
 try{await navigator.clipboard.writeText(p);alert('Скопировано. Вставь в Claude или ChatGPT.')}catch(e){prompt('Скопируй вручную:',p)}}
function exp(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download=`road-to-toronto-${today()}.json`;a.click()}
async function imp(f){try{const d=JSON.parse(await f.text());if(!d.start||!d.done||!Array.isArray(d.scores))throw 0;S={...fresh(),...d};save();alert('Прогресс восстановлен');go('today')}catch(e){alert('Это не файл резервной копии приложения')}}
load().then(()=>go('today'));if('serviceWorker'in navigator&&location.protocol!='file:')navigator.serviceWorker.register('sw.js');
