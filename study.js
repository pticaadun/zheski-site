'use strict';

const firstGroups=['a1','m1','seminar1','prep1'];
const unit=x=>x.chapters?'разд. ':'стр. ';
const semester=x=>x?.sem||2;
const trainings=library.filter(x=>questions[x.id]);
const qWord=n=>n%10===1&&n%100!==11?'вопрос':n%10>=2&&n%10<=4&&(n%100<12||n%100>14)?'вопроса':'вопросов';
const qCount=n=>n+' '+qWord(n);
const rubric=x=>x.g==='a1'||x.g==='lect'?'АиСД':x.g==='m1'?'МЛиДМ':x.g==='seminar1'?'Семинар МЛиДМ':x.g==='prep1'?'Подготовка по МЛиДМ':groups[x.g][0];
function semesterNav(){
 const on=g==='tests';
 $('q').placeholder=on?'Искать тест по теме':'Искать по всем материалам';
 $('q').setAttribute('aria-label',$('q').placeholder);
 const quick=on||query||!firstGroups.includes(g)?'':firstGroups.map((id,j)=>`<button data-a="category" data-id="${id}" class="${id===g?'chosen':''}">${['АиСД','МЛиДМ','Семинары','КР'][j]}</button>`).join('');
 $('quick').innerHTML=quick;
 $('switcher').innerHTML=[1,2].map(i=>`<button class="${!on&&!query&&groups[g][2]&&semesterView===i?'current':''}" data-a="semester" data-id="${i}">${i} семестр</button>`).join('')+`<button class="${on?'current':''}" data-a="tests">${icon('bolt',15)}Тесты</button>`;
}
function examNotes(){
 if(!d.exam?.length)return '';
 const alg=d.g==='a1';
 return `<h3>${alg?'К экзамену':'Устные вопросы'}</h3>`+d.exam.map(v=>`<details class="ticket">
 <summary>${alg?'Билет':'Вопрос'} ${v.id} · ${esc(v.title)}</summary>
 <div>${esc(v.program)}</div>
 ${alg?`<div class="cost">Время · ${esc(v.time)}<br>Память · ${esc(v.memory)}</div><div>${esc(v.summary)}</div>`:''}
 ${v.steps?.length?'<ol>'+v.steps.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ol>':''}
 ${v.proof?`<div><b>Обоснование</b><br>${esc(v.proof)}</div>`:''}
 ${v.example?`<div><b>Пример</b><br>${esc(v.example)}</div>`:''}
 ${v.code?`<details><summary>Код на C++</summary><pre><code>${esc(v.code)}</code></pre></details>`:''}
 ${!alg?`<div>${esc(v.summary)}</div>`:''}
 <details><summary>${esc(v.question)}</summary><div><b>${esc(v.answers[0])}</b><br>${esc(v.explain)}</div></details>
 </details>`).join('');
}
function chapter(){
 return `<section class="chapter ${s.night?'night':''}" style="font-size:${zoom*.16}px"><div class="chapterLine">Раздел ${pg} из ${d.pages}</div>
 <h3>${esc(d.sections[pg-1][1])}</h3>${d.chapters[pg-1]}</section>`;
}
function typeset(){
 const block=document.querySelector('.chapter');
 if(!block||!window.katex)return;
 for(const table of block.querySelectorAll('table')){
  const heading=table.tHead?.rows[0];
  if(!heading)continue;
  if(heading.cells.length>6){table.classList.add('truth');continue}
  if(heading.cells.length<3)continue;
  table.classList.add('stacked');
  for(const row of table.tBodies[0].rows){
   for(const cell of row.cells){
    const label=document.createElement('div');
    label.className='cellLabel';label.setAttribute('aria-hidden','true');
    label.innerHTML=heading.cells[cell.cellIndex]?.innerHTML||'';
    cell.prepend(label);
   }
  }
 }
 for(const el of block.querySelectorAll('.mathBlock,.mathInline')){
  katex.render(el.textContent,el,{displayMode:el.classList.contains('mathBlock'),trust:false,strict:'ignore',throwOnError:false});
 }
}
function studyTail(){
 const end=pg===d.pages;
 const after=['lect','a1','m1','seminar1'].includes(d.g)?subset(d.g)[subset(d.g).indexOf(d)+1]:null;
 return `<div class="tail between"><small>${d.chapters?'Раздел':'Страница'} ${pg} из ${d.pages}</small><div class="pair">
 ${end&&questions[d.id]?`<button class="alt" data-a="tab" data-id="test">${icon('bolt',15)} Тест</button>`:''}
 ${end?(after?`<button class="alt" data-a="related" data-id="${after.id}">Дальше ${icon('right')}</button>`:'<button class="alt" data-a="goto" data-id="1">В начало</button>'):`<button class="alt" data-a="next">Дальше ${icon('right')}</button>`}</div></div>`;
}

// A card key is independent of both kinds of shuffling. No answer history leaves the device.
let quizRun=null,quizFilter='all',returning=false;
const cardsFor=x=>questions[x.id].map((q,i)=>({q,x,uid:x.id+'.'+i}));
function filteredTests(){
 const within=quizFilter==='all'?trainings:trainings.filter(x=>String(semester(x))===quizFilter||x.g===quizFilter);
 if(!query)return within;
 const words=norm(query).split(' ');
 return within.filter(x=>{
  const hay=norm([x.title,key(x),rubric(x),x.summary,...x.tags||[],...x.sections?.map(z=>z[1])||[],...questions[x.id].map(row=>row[0])].join(' '));
  return words.every(w=>hay.includes(w))
 })
}
const scoreFor=cards=>cards.reduce((n,c)=>n+Number(s.answers[c.uid]===true),0);
const misses=cards=>cards.filter(c=>s.answers[c.uid]===false);
const qButton=(action,title,id='',cls='alt')=>`<button class="${cls}" data-a="${action}" data-id="${id}">${title}</button>`;
function shuffled(arr){
 const result=arr.slice();
 for(let i=result.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]];
 }
 return result
}
function quizList(){
 const docs=filteredTests(),cards=docs.flatMap(cardsFor),wrong=misses(cards);
 results=docs.map(x=>({x}));
 const options=[['all','Оба семестра'],...['1','2'].flatMap(i=>[[i,i+' семестр · Все предметы'],...Object.keys(groups).filter(k=>trainings.some(x=>x.g===k&&String(semester(x))===i)).map(k=>[k,i+' сем. · '+groups[k][0]])])];
 $('category').innerHTML=`<div class="groupHead"><div><h1>Тесты</h1><small>Темы · ${docs.length} &nbsp; / &nbsp; ${qCount(cards.length)}</small></div>${graph()}</div>
 <select class="subject" id="quizFilter" aria-label="Предмет для теста">${options.map(([k,t])=>`<option value="${k}" ${k===quizFilter?'selected':''}>${t}</option>`).join('')}</select>
 <div class="mixBar">${qButton('mixed',icon('bolt',16)+'Случайные · '+Math.min(cards.length,10),'mix','startQ')}
 <button data-a="mixed" data-id="review" class="alt" ${wrong.length?'':'disabled'}>Ошибки · ${wrong.length}</button></div>`;
 $('quizFilter').onchange=e=>{quizFilter=e.target.value;openTests(true)};
 if(!docs.length){
  $('category').querySelector('.mixBar').remove();
  $('files').innerHTML='<div class="empty">Нет тестов по запросу'+qButton('tests','Сбросить поиск')+'</div>';
  return
 }
 $('files').innerHTML=docs.map(x=>{
  const qs=cardsFor(x),correct=scoreFor(qs),done=s.scores[x.id];
  return `<div class="item ${d===x?'active':''}" data-item="${x.id}"><button class="row" data-a="testDoc" data-id="${x.id}">
  <span class="badge ${correct===qs.length?'done':''}">${correct===qs.length?icon('done'):x.number||icon('bolt')}</span>
  <span class="details"><b>${esc(x.title)}</b><small>${rubric(x)} · ${semester(x)} сем. · ${correct===qs.length?'всё верно':done!==undefined?'последний тест '+done+'/'+qs.length:qCount(qs.length)}</small></span>${icon('right',16)}</button></div>`;
 }).join('');
}
function openTests(keep=false){
 document.body.classList.remove('menu','readingNow','focus');mode=false;if(!keep){query='';$('q').value=''}filter='any';
 g='tests';d=null;pg=1;tab='pdf';zoom=100;returning=false;
 nav();drawList();$('files').scrollTop=0;reader();updateURL();
}
function dashboard(){
 const pool=filteredTests().flatMap(cardsFor),good=scoreFor(pool),bad=misses(pool).length;
 if(!pool.length)return '<div class="empty">'+icon('search',30)+'Выбери другой предмет или измени запрос.</div>';
 const pct=100*good/pool.length;
 document.title='Тесты — '+docTitle;
 return `<div class="scroll" id="scroll"><section class="dashboard enter">
 <div class="eyebrow">Самопроверка</div><h2>${good+bad?'Продолжить тренировку':'С чего начнём?'}</h2>
 <p>Выбери тему в списке или пройди короткий тест по выбранным предметам. После каждого ответа можно открыть нужный фрагмент конспекта.</p>
 <div class="stats"><div class="sphere" style="--pct:${pct}%"><b>${Math.round(pct)}%</b></div>
 <div><small>По выбранным темам</small><h3>${good} из ${pool.length} верно</h3><small>Без ответа · ${pool.length-good-bad} &nbsp; Ошибки · ${bad}</small></div></div>
 <div class="mixBar">${qButton('mixed','Начать · '+qCount(Math.min(pool.length,10))+icon('right',17),'mix','startQ')}${bad?qButton('mixed','Разобрать ошибки','review'):''}</div>
 <small>Ответы и результаты сохраняются в этом браузере.</small></section></div>`;
}
function createRun(cards,title,owner='',type='single'){
 quizRun={cards:shuffled(cards),title,owner,type,pos:0,answers:[],order:shuffled([1,2,3,4])};returning=false;
}
function beginMixed(type){
 const all=filteredTests().flatMap(cardsFor);
 const pool=type==='review'?misses(all):shuffled(all).slice(0,10);
 if(!pool.length){flash('Ошибок пока нет');return}
 createRun(pool,type==='review'?'Работа над ошибками':'Случайные вопросы','',type);
 showRun();
}
function showRun(){
 const r=quizRun;
 if(!r)return;
 returning=false;
 if(r.owner){select(r.owner,s.pages[r.owner]||1,'test');return}
 if(!document.body.classList.contains('readingNow')&&mobile.matches)try{history.pushState({read:true},'','#tests')}catch{}
 g='tests';tab='mixed';d=null;pg=1;
 document.body.classList.add('readingNow');nav();drawList();reader();updateURL();
}
function mixedFrame(){
 document.title=quizRun.title+' — '+docTitle;
 return `<div class="head"><button class="pair crumb" data-a="tests">${icon('left')}Все тесты</button></div>
 <div class="title"><h2>${quizRun.title}</h2></div><div class="scroll" id="scroll">${quizUI()}</div>`;
}
function quizUI(){
 if(tab==='test'&&(!quizRun||quizRun.owner!==d.id))createRun(cardsFor(d),d.title,d.id);
 const r=quizRun,n=r.cards.length,i=r.pos;
 if(i===n)return finishedQuiz();
 const {q,x}=r.cards[i],chosen=r.answers[i],ok=chosen===1,number=i+Number(!!chosen);
 return `<section class="quiz">
 <div class="between qMeta"><b>Вопрос ${i+1} из ${n}</b><small>Верно · ${r.answers.filter(a=>a===1).length}</small></div>
 <div class="qTrack"><i style="width:${number*100/n}%"></i></div>
 ${!r.owner?`<small>${key(x)} · ${esc(x.title)}</small>`:''}
 <h3>${esc(q[0])}</h3>
 <div class="variants">${r.order.map((a,j)=>{
 const valid=chosen&&a===1,bad=chosen&&a===chosen&&!ok;
 return `<button class="variant ${valid?'good':bad?'bad':''}" data-a="answer" data-id="${a}" ${chosen?'disabled':''}>
 <span>${valid?icon('check',17):bad?icon('close',17):j+1}</span><span>${esc(q[a])}</span></button>`
 }).join('')}</div>
 ${chosen?`<div class="why enter ${ok?'':'wrong'}" role="status">
 <b>${ok?'Верно':'Правильный ответ — '+esc(q[1])}</b><p>${esc(q[5])}</p>
 <div class="between">${qButton('readAnswer',icon('book',16)+'Конспект · '+unit(x)+q[6],'','sourceLink')}
 ${qButton('advanceQ',(i+1===n?'Результат':'Дальше')+icon('right',15),'','startQ')}</div></div>`:
 '<small class="qHint">Выбери один ответ</small>'}
 </section>`;
}
function respond(a){
 const r=quizRun;
 if(!r||!['mixed','test'].includes(tab)||r.answers[r.pos]||r.pos>=r.cards.length||!r.order.includes(a))return;
 r.answers.push(a);s.answers[r.cards[r.pos].uid]=a===1;
 if(r.owner&&r.type==='single'&&r.answers.length===r.cards.length)s.scores[r.owner]=r.answers.filter(t=>t===1).length;
 save();drawList();
 $('scroll').innerHTML=quizUI();
 const why=$('scroll').querySelector('.why');
 if(why.getBoundingClientRect().bottom>window.innerHeight-8)why.scrollIntoView({block:'nearest'});
}
function finishedQuiz(){
 const r=quizRun,n=r.cards.length,correct=r.answers.filter(a=>a===1).length,wrongs=r.cards.filter((c,i)=>r.answers[i]!==1);
 return `<section class="quiz finish enter"><div class="eyebrow">Результат</div>
 <div class="stats"><div class="sphere" style="--pct:${100*correct/n}%"><b>${Math.round(100*correct/n)}%</b></div>
 <div><h2>${correct} из ${n}</h2><p>${correct===n?'Все ответы верны':('Ошибки · '+wrongs.length)}</p></div></div>
 <div class="mixBar">${wrongs.length?qButton('retryQ','Повторить ошибки','wrong','startQ'):''}${qButton('retryQ','Ещё раз','all',wrongs.length?'alt':'startQ')}${qButton('tests','Все тесты')}</div>
 ${wrongs.length?'<h3>Что повторить</h3>':''}
 ${r.cards.map(({q,x},i)=>r.answers[i]===1?'':`<details><summary>${esc(q[0])}</summary><div>Твой ответ — ${esc(q[r.answers[i]])}</div><div><b>Верный ответ — ${esc(q[1])}</b><br>${esc(q[5])}</div>${qButton('readAnswer',icon('book',16)+esc(x.title)+' · '+unit(x)+q[6],i,'sourceLink')}</details>`).join('')}
 </section>`;
}
function studyAction(a,id){
 switch(a){
 case 'semester':category(+id===1?'a1':'lect');break;
 case 'tests':openTests();break;
 case 'testDoc':select(id,0,'test');break;
 case 'mixed':beginMixed(id);break;
 case 'answer':respond(+id);break;
 case 'advanceQ':
  if(quizRun?.answers[quizRun.pos]){quizRun.pos++;quizRun.order=shuffled([1,2,3,4]);reader()}
  break;
 case 'retryQ':{
  const r=quizRun,wrong=id==='wrong';
  if(!wrong&&r.type==='mix'&&filteredTests().length){beginMixed('mix');break}
  const retryCards=wrong?r.cards.filter((c,i)=>r.answers[i]!==1):r.owner?cardsFor(byId[r.owner]):r.cards;
  createRun(retryCards,wrong?'Работа над ошибками':r.owner?byId[r.owner].title:r.title,r.owner,wrong?'retry':r.owner?'single':r.type);
  showRun();break}
 case 'readAnswer':{
  const card=quizRun.cards[id===''?quizRun.pos:+id];
  select(card.x.id,card.q[6],'source');break}
 case 'resumeQ':showRun();break;
 }
}
