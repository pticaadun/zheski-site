'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const icons={
all:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
star:'M12 2 15 8.5 22 9.5 17 14.5 18.2 21.5 12 18 5.8 21.5 7 14.5 2 9.5 9 8.5Z',
clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l4 2',
note:'M13 4H6q-2 0-2 2v12q0 2 2 2h12q2 0 2-2v-7M10 14l1-4 8-8 3 3-8 8Z',
search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
graph:'M14 5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M7 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M22 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M5 15.5l5-8M13 7l5 8M7 18h10',
code:'M7 7l-5 5 5 5M17 7l5 5-5 5M14 4l-4 16',
math:'M18 6V4H5l7 8-7 8h13v-2',
file:'M6 2h8l5 5v13q0 2-2 2H6q-2 0-2-2V4q0-2 2-2ZM14 2v6h5M8 12h7M8 16h5',
cube:'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10',
book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
keyboard:'M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2ZM6 9h.2M10 9h.2M14 9h.2M18 9h.2M6 12h.2M10 12h.2M14 12h.2M18 12h.2M8 15h8',
folder:'M2 6q0-2 2-2h5l2 3h9q2 0 2 2v9q0 2-2 2H4q-2 0-2-2Z',
expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
collapse:'M3 9h6V3m6 0v6h6m0 6h-6v6m-6 0v-6H3',
download:'M12 2v13m-5-5 5 5 5-5M3 15v4q0 2 2 2h14q2 0 2-2v-4',
open:'M13 3h8v8M21 3 10 14M9 4H5q-2 0-2 2v13q0 2 2 2h13q2 0 2-2v-4',
check:'M4 12l5 5L20 6',done:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M8 12l3 3 5-6',
left:'M14 6l-6 6 6 6',right:'M10 6l6 6-6 6',minus:'M5 12h14',plus:'M5 12h14M12 5v14',
close:'M6 6l12 12M18 6 6 18',menu:'M3 6h18M3 12h18M3 18h18',
moon:'M20 14A9 9 0 0 1 10 3a9 9 0 1 0 10 11Z',
list:'M8 6h13M8 12h13M8 18h13M3 6h.4M3 12h.4M3 18h.4',
bulb:'M9 18h6M10 21h4M8 15c0-3-3-3-3-7a7 7 0 1 1 14 0c0 4-3 4-3 7z',
bolt:'M13 2 4 14h7l-1 8 10-13h-8Z',
calc:'M5 20h2q3 0 4-6l2-6q1-5 4-5h2M6 12h12',
help:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2M12 17h.1'
};
function icon(n,w=18){return `<svg aria-hidden="true" width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[n]}"/></svg>`}
function ic(a,n,label,cl='',attr=''){return `<button data-a="${a}" title="${label}" aria-label="${label}" class="ic ${cl}" ${attr}>${icon(n)}</button>`}
const groups={
 all:['Все материалы','all'],fav:['Избранное','star'],recent:['Недавние','clock'],notes:['Мои заметки','note'],
 a1:['АиСД · Лекции','graph','#68e7c0'],m1:['МЛиДМ · Лекции','math','#e6a7f2'],seminar1:['МЛиДМ · Семинары','note','#f1be7e'],prep1:['МЛиДМ · К контрольной','book','#95b5fa'],
 lect:['Лекции АиСД','graph','#68e7c0'],alg:['Доп. алгоритмы','book','#ae97ff'],cpp:['C++','code','#76afff'],math:['Дискретка','math','#e6a7f2'],reports:['Матанализ','calc','#f4b779'],physics:['Физика','bolt','#f6d16b'],drawing:['Инж. графика','cube','#ff9e89'],it:['Основы IT','code','#9bd9ff'],incl:['Основы инклюзива','book','#a8be92'],hw:['Домашки по ДМ','file','#bda6ef'],project:['Проект по физике','folder','#83d4c9'],practice:['Учебная практика','folder','#dab181']
};
const byId=Object.fromEntries(library.map(d=>[d.id,d]));
const subset=g=>library.filter(d=>d.g===g);
const mobile=matchMedia('(max-width:790px)');
const storageKey='zheski.v1.'+location.pathname;
let saved={},noSave=false;
try{saved=JSON.parse(localStorage.getItem(storageKey)||'{}')}catch{noSave=true}
const s={answers:{},scores:{},stars:[],done:[],recent:[],pages:{},notes:{},night:false,...saved};
const valid=x=>Object.hasOwn(byId,x);
let d=byId[s.last]||library[0],g=d.g,pg=s.pages[d.id]||1,tab='pdf',filter='any',zoom=100,query='',results=[],toastTimer,mode=false;
let semesterView=semester(d);
const docTitle='жески сайт со всем';
const key=d=>d.g==='lect'||d.g==='a1'?'АиСД · Лекция '+d.number:d.g==='m1'?'МЛиДМ · '+(d.id==='m15'?'Тема ':'Лекция ')+d.number:d.g==='seminar1'?'МЛиДМ · Семинар '+d.number:d.sem?'МЛиДМ · 1 семестр':groups[d.g][0];
const pageText=d=>d.chapters?d.pages+' разд.':d.pages?d.pages+' стр.':d.ext.toUpperCase();
const size=d=>d.size<1048576?Math.ceil(d.size/1024)+' КБ':(d.size/1048576).toFixed(1)+' МБ';
const numbered=d=>!!d.number;
const isDone=x=>s.done.includes(x.id);
function flash(t){clearTimeout(toastTimer);$('toast').textContent=t;$('toast').classList.add('show');toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2300)}
function save(){try{localStorage.setItem(storageKey,JSON.stringify(s));noSave=false}catch{noSave=true;flash('Браузер не сохранил данные. Они доступны до перезагрузки.')}}
function track(){if(!d)return;s.last=d.id;s.pages[d.id]=pg;s.recent=[d.id,...s.recent.filter(k=>k!==d.id)].slice(0,70);save()}
function items(c){
 if(c==='all')return library;
 if(c==='recent')return s.recent.filter(valid).map(x=>byId[x]);
 if(c==='notes')return library.filter(x=>s.notes[x.id]?.trim());
 if(c==='fav')return s.stars.filter(valid).map(x=>byId[x]);
 return subset(c);
}
function nav(){
 semesterNav();
 let h='';
 for(const [id,[name,n,color]] of Object.entries(groups)){
  const count=items(id).length;
  if(!count&&color)continue;
  if(color&&g!=='tests'&&(firstGroups.includes(id)?1:2)!==semesterView)continue;
  if(id==='a1')h+='<div class="label">1 семестр</div>';
  if(id==='lect')h+='<div class="label">2 семестр</div>';
  if(id==='hw')h+='<div class="label">Дополнительно</div>';
  h+=`<button data-a="category" data-id="${id}" class="nav ${!query&&g===id?'active':''}" style="--col:${color||'var(--sub)'}">${icon(n,18)}<span>${name}</span><small>${count||''}</small></button>`
 }
 $('links').innerHTML=h;progress();
}
function progress(){
 const course=subset(semesterView===1?'a1':'lect');
 const n=course.filter(isDone).length,p=n/course.length*100;
 $('progress').innerHTML=`<button class="progress" data-a="studied" title="Просмотренные лекции"><span class="ring"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" stroke="#30383e" stroke-width="3.4" fill="none"/><circle cx="20" cy="20" r="17" fill="none" stroke="var(--mint)" stroke-linecap="round" stroke-width="3.4" pathLength="100" stroke-dasharray="${p} 100" opacity="${+!!p}"/></svg>${Math.round(p)}%</span><span><b>АиСД · ${semesterView} семестр</b><small>Пройдено ${n} из ${course.length} лекций</small></span></button>`;
}
function graph(){
 const pts=[[12,59],[44,33],[51,80],[81,54],[101,19],[119,76],[142,36]];
 const lines=[[0,1],[1,4],[2,3],[2,5],[3,5],[3,6],[4,5],[5,6],[1,2]];
 return `<svg class="constellation" aria-hidden="true" viewBox="0 0 154 100"><defs><pattern id="dots" patternUnits="userSpaceOnUse" width="11" height="11"><circle cx="2" cy="2" r=".8" fill="#597974" opacity=".43"/></pattern><radialGradient id="glow"><stop stop-color="#3aca9b" stop-opacity=".2"/><stop offset="1" stop-color="#3aca9b" stop-opacity="0"/></radialGradient></defs><path fill="url(#dots)" d="M0 0h154v100H0z"/><ellipse cx="90" cy="50" rx="74" ry="54" fill="url(#glow)"/><g fill="none" stroke="#416159" stroke-width="1.2">${lines.map(([i,j])=>`<path d="M${pts[i]}L${pts[j]}"/>`).join('')}<path d="M12 59 51 80 44 33 81 54 101 19 142 36" stroke="#488570"/><path class="route" d="M12 59 51 80 44 33 81 54 101 19 142 36" stroke="var(--mint)" stroke-width="2"/></g>${pts.map(([x,y],i)=>`<g class="vertex" style="animation-delay:${-i*.59}s"><circle cx="${x}" cy="${y}" r="8" fill="#5de2b8" opacity=".12"/><circle cx="${x}" cy="${y}" r="4" fill="${[1,3,6].includes(i)?'#75ebc4':'#19352c'}" stroke="#66deba" stroke-width="1.6"/></g>`).join('')}</svg>`;
}
const norm=x=>x.toLowerCase().replaceAll('ё','е').replace(/дейкстр[аыуюе]/g,'дейкстр').replace(/хэш/g,'хеш').replace(/(^|[^а-яё])авл(?=$|[^а-яё])/g,'$1avl').replace(/байес[ау]/g,'байес').replace(/[^\p{L}\p{N}+.]+/gu,' ').trim();
const indexEntry=x=>({
 x,head:norm([x.title,key(x),semester(x)+' семестр',x.number||'',x.g==='cpp'?'плюсы с++ плюсы си плюс плюс':x.g==='lect'||x.g==='a1'?'алгоритмы и структуры данных':x.g==='math'||x.g==='m1'?'млидм дискретная математика':''].join(' ')),
 tags:norm([x.summary,...x.tags||[],...x.points||[],...x.sections?.map(z=>z[1])||[]].join(' ')),body:x.text.map(norm)
});
const index=library.map(indexEntry);
function lookup(){
 const words=norm(query).split(' ').filter(Boolean);
 if(!words.length)return [];
 const matches=[];
 const has=str=>words.every(w=>str.includes(w));
 for(const {x,head,tags,body} of index){
  const note=norm(s.notes[x.id]||'');
  const page=body.findIndex(t=>has(t)) + 1 || x.sections?.find(([_,label])=>has(norm(label)))?.[0] || 0;
  let score=has(head)?6:has(tags)?4:page?3:has(note)?2:has(head+' '+tags+' '+body.join(' ')+' '+note)?1:0;
  if(score)matches.push({x,page,score:score+(['lect','a1','m1'].includes(x.g)?1.5:0),note:has(note)&&score===2})
 }
 return matches.sort((a,b)=>b.score-a.score)
}
function star(x){const on=s.stars.includes(x.id);return ic('star','star',on?'Убрать из избранного':'В избранное','star '+(on?'on':''),`data-id="${x.id}" aria-pressed="${on}"`)}
function drawList(intro=false){
 if(g==='tests'){quizList();return}
 let base=items(g);
 results=query?lookup():base.filter(x=>filter==='any'||(filter==='done'?isDone(x):!isDone(x))).map(x=>({x}));
 const name=query?'Результаты поиска':groups[g][0];
 let info=query?'Найдено материалов · '+results.length:g==='a1'?'13 лекций · 23 билета':g==='m1'?'14 лекций · 1 разбор по шпаргалке':g==='lect'?'15 лекций · 57 страниц':g==='alg'?'14 дополнительных конспектов':g==='reports'?'15 рукописных лекций':'Материалов · '+base.length;
 const filters=`<div class="filter">${[['any','Все'],['new','Не пройдено'],['done','Пройдено']].map(([k,t])=>`<button class="${filter===k?'active':''}" data-a="filter" data-id="${k}">${t}</button>`).join('')}</div>`;
 $('category').innerHTML=`<div class="groupHead"><div><h1 class="${name.length>15?'long':''}">${name}${!query?'<button class="pickGroup" data-a="menu" aria-label="Выбрать предмет">'+icon('right',20)+'</button>':''}</h1><small>${info}</small></div>${graph()}</div>${!query&&base.length>1?filters:''}`;
 $('files').innerHTML=results.map(({x,page,note},i)=>{
  const meta=query||['all','recent','fav','notes'].includes(g)?key(x):x.chapters?'Конспект':x.ext.toUpperCase();
  let second=(x.device?'Локально · ':'')+meta+' &nbsp;·&nbsp; '+(note?'в заметках':page?unit(x)+page:!x.pages?size(x):pageText(x));
  if(!query&&s.pages[x.id]>1&&!isDone(x))second+=' &nbsp;·&nbsp; '+unit(x)+s.pages[x.id];
  else if(!query&&questions[x.id])second+=' &nbsp;·&nbsp; <span class="quizCount">'+icon('bolt',11)+questions[x.id].length+'</span>';
  return `<div class="item ${d===x?'active':''} ${intro&&i<14?'enter':''}" style="animation-delay:${i*21}ms" data-item="${x.id}"><button data-a="select" data-id="${x.id}" class="row"><span class="badge ${isDone(x)?'done':''}">${isDone(x)?icon('done',20):numbered(x)?x.number:icon('file')}</span><span class="details"><b>${isDone(x)&&numbered(x)?x.number+' · ':''}${esc(x.title)}</b><small>${second}</small></span></button>${star(x)}</div>`
 }).join('')||`<div class="empty">${icon(query?'search':groups[g][1],30)}<b>${query?'Ничего не найдено':filter!=='any'?'Нет материалов с этим статусом':g==='notes'?'Заметок пока нет':g==='fav'?'Здесь появится избранное':'Здесь пока пусто'}</b>${query?'Попробуй «DFS», «Байес» или «RAII»':g==='fav'?'Нажми на звезду рядом с названием.':g==='notes'?'Открой материал и выбери вкладку «Заметки».':''}<button class="alt" data-a="home">К лекциям АиСД</button></div>`;
}
function scrollActive(){
 const list=$('files'),el=list.querySelector('.active');
 if(el){const a=el.getBoundingClientRect(),b=list.getBoundingClientRect();if(a.y<b.y)list.scrollTop+=a.y-b.y-8;else if(a.bottom>b.bottom)list.scrollTop+=a.bottom-b.bottom+15}
}
function toc(){
 return (d.sections?.length?d.sections:Array.from({length:d.pages},(_,i)=>[i+1,'Страница '+(i+1)])).map(([n,t])=>`<button class="tocline ${n===pg?'on':''}" data-a="goto" data-id="${n}"><span>${esc(t)}</span><small>${unit(d)}${n}</small></button>`).join('')
}
function summary(){
 const related=d.links.map(id=>byId[id]);
 return `<div class="reading"><p>${esc(d.summary)}</p>${d.g==="lect"?demoUI():""}
 ${d.errata?`<div class="note">${esc(d.errata)}</div>`:''}
 ${d.points?.length?'<h3>Главное</h3>'+d.points.map((t,i)=>`<div class="point"><span>0${i+1}</span>${esc(t)}</div>`).join(''):''}
 ${examNotes()}
 ${d.quiz?`<h3>Проверь себя</h3><details><summary>${esc(d.quiz[0])}</summary><div>${esc(d.quiz[1])}</div></details>`:''}
 ${d.sections?.length?'<h3>В конспекте</h3>'+toc():''}
 ${related.length?'<h3>По этой теме</h3>'+related.map(x=>`<button class="choice" data-a="related" data-id="${x.id}"><span><small>${key(x)}</small>${esc(x.title)}</span>${icon('right')}</button>`).join(''):''}
 </div>`
}
function pdf(){
 return `<div class="tools">
 <div>${ic('toc','list','Содержание')}<span class="line"></span>${ic('prev','left',d.chapters?'Предыдущий раздел':'Предыдущая страница','',pg===1?'disabled':'')}<label class="pager"><input id="pageNo" inputmode="numeric" value="${pg}" aria-label="${d.chapters?'Номер раздела':'Номер страницы'}"><span>/</span> ${d.pages}</label>${ic('next','right',d.chapters?'Следующий раздел':'Следующая страница','',pg===d.pages?'disabled':'')}</div>
 <div>${ic('minus','minus','Уменьшить','',zoom<=60?'disabled':'')}<button class="zoom" data-a="reset" title="По ширине">${zoom}%</button>${ic('plus','plus','Увеличить','',zoom>=240?'disabled':'')}<span class="line"></span>${ic('night','moon','Ночной режим страницы',s.night?'on':'')}<a class="ic" title="Открыть PDF" aria-label="Открыть PDF" href="${d.path}#page=${d.pdfPages?.[pg-1]||pg}" target="_blank" rel="noopener">${icon('open')}</a></div>
 </div>`
}
function fileView(){
 if(d.ext==='jpg')return `<img style="width:100%" alt="${esc(d.title)}" src="${d.path}">`
 return `<div class="empty">${icon('file',42)}<b>${d.ext.toUpperCase()} · ${size(d)}</b>Открой файл в соответствующей программе.${download(true)}${d.device&&d.links?.length?'<button class="alt" data-a="related" data-id="'+d.links[0]+'">Посмотреть PDF</button>':''}</div>`
}
function download(big=false){
 return `<a class="${big?'alt':'ic'}" download="${esc(d.title.replace(/[\\/:*?"<>|]/g,'_'))}.${d.ext}" title="Скачать файл · ${size(d)}" aria-label="Скачать файл" href="${d.path}">${icon('download')}${big?'Скачать':''}</a>`
}
function paper(){
 if(d.chapters)return chapter()+studyTail();
 return `<button class="paper ${zoom>100?'large':''} ${s.night?'night':''}" style="width:${zoom}%" data-a="zoom" title="Изменить масштаб"><img draggable="false" src="${d.localImage||'pages/'+d.id+'-'+pg+'.webp'}" alt="${esc(d.title)}, стр. ${pg}"></button>${studyTail()}`
}
function reader(animate=true){
 stopDemo();
 const r=$('reader');
 if(!d&&g==='tests'){r.innerHTML=tab==='mixed'&&quizRun?mixedFrame():dashboard();return}
 if(!d){r.innerHTML=`<div class="empty">${icon('book',42)}Выбери материал в списке</div>`;return}
 if(!d.summary&&tab==='summary')tab='pdf';
 const done=isDone(d);
 const tabs=[['pdf',d.pages?'Конспект':'Файл','book'],...(d.summary?[['summary','Кратко','bulb']]:[]),...(questions[d.id]?[['test','Тест','bolt']]:[]),['notes','Заметки','note']];
 r.innerHTML=`<div class="head">
 <div class="pair crumb">${ic('back','left','Назад к списку','back')}${icon(groups[d.g][1],17)}<span>${key(d)}</span></div>
 <div class="pair">${d.editable?'<a class="editable" title="Скачать файл с устройства" href="'+d.editable.url+'" download="'+d.id+'.'+d.editable.ext+'">'+d.editable.ext.toUpperCase()+'</a>':''}${star(d)}${download()}${ic('focus',mode?'collapse':'expand',mode?'Вернуть список':'Режим чтения','expand')}</div></div>
 <div class="title between"><h2 class="${animate?'enter':''}">${esc(d.title)}</h2><button data-a="done" class="complete ${done?'on':''}" aria-pressed="${done}" title="${done?'Снять отметку':'Отметить как пройденное'}">${icon(done?'done':'check',16)}<span>${done?'Пройдено':'Отметить'}</span></button></div>
 <div class="tabs">${tabs.map(([t,title,n])=>`<button data-a="tab" data-id="${t}" class="tab ${tab===t?'active':''}">${icon(n,16)}${title}${t==='notes'&&s.notes[d.id]?.trim()?'<sup></sup>':''}</button>`).join('')}</div>
 ${returning&&quizRun&&tab!=='test'?qButton('resumeQ',icon('left',16)+'Вернуться к тесту','','returnQuiz'):''}
 ${tab==='pdf'&&d.pages?pdf():''}
 <div class="scroll ${animate?'enter':''}" id="scroll">${tab==='test'?quizUI():tab==='summary'?summary():tab==='notes'?`<div class="reading"><b>Мои заметки</b><textarea aria-label="Мои заметки" id="memo" placeholder="Что важно запомнить?">${esc(s.notes[d.id]||'')}</textarea><small id="status">${noSave?'Хранилище браузера недоступно':'Сохраняются только в этом браузере'}</small></div>`:d.pages?paper():fileView()}</div>`;
 document.title=d.title+' — '+docTitle;
 if($('memo'))$('memo').oninput=()=>{
  s.notes[d.id]=$('memo').value;save();nav();
  $('status').textContent=noSave?'Не удалось сохранить':'Сохранено в этом браузере';
  if(g==='notes'||query)drawList();
 };
 if($('pageNo')){$('pageNo').onchange=()=>turn(+$('pageNo').value);$('pageNo').onfocus=e=>e.target.select()}
 if($('stage'))drawStep(0);
 if(tab==='pdf'&&d.chapters)typeset();
 const img=r.querySelector('.paper img');
 if(img)img.onerror=()=>{$('scroll').innerHTML=`<div class="empty">Страница не загрузилась.<a class="alt" href="${d.path}" target="_blank" rel="noopener">Открыть PDF</a></div>`};
}
function turn(p){
 if(!d?.pages)return;
 pg=Number.isInteger(p)&&p>=1&&p<=d.pages?p:pg;
 tab='pdf';track();reader();drawList();updateURL();
}
function rescale(z){
 const old=$('scroll'),y=old.scrollTop+old.clientHeight/2,x=old.scrollLeft+old.clientWidth/2,ratio=z/zoom;
 zoom=z;reader(false);
 const el=$('scroll');
 const reposition=()=>el.scrollTo({top:y*ratio-el.clientHeight/2,left:x*ratio-el.clientWidth/2,behavior:'instant'});
 const img=el.querySelector('.paper img');
 if(img&&!img.complete)img.addEventListener('load',reposition);else reposition()
}
function category(id,f='any'){
 if(groups[id]?.[2])$('links').scrollTop=0;
 document.body.classList.remove('menu','readingNow','focus');mode=false;
 returning=false;
 if(groups[id]?.[2])semesterView=firstGroups.includes(id)?1:2;
 g=id;filter=f;query='';$('q').value='';
 d=items(g).find(x=>filter==='any'||isDone(x)===(filter==='done'));
 pg=d?s.pages[d.id]||1:1;zoom=100;tab=g==='notes'?'notes':'pdf';
 nav();drawList(true);$('files').scrollTop=0;reader();updateURL();
}
function updateURL(){
 let hash=g==='tests'?'tests':'';
 if(d&&(!mobile.matches||document.body.classList.contains('readingNow')))hash=d.id+'-'+(tab==='test'?'test':pg);
 const loc=location.href.split('#')[0]+(hash?'#'+hash:'');
 try{history.replaceState({read:document.body.classList.contains('readingNow')},'',loc)}catch{}
}
function select(id,page,view='pdf'){
 if(!valid(id))return;
 const was=document.body.classList.contains('readingNow');
 returning=view==='source';
 d=byId[id];tab=returning?'pdf':view;zoom=100;pg=page||s.pages[id]||1;semesterView=semester(d);
 document.body.classList.add('readingNow');
 if(!was&&mobile.matches)try{history.pushState({read:true},'','#'+id+'-'+pg)}catch{}
 track();nav();drawList();scrollActive();reader();updateURL();
}
function related(id){
 if(!valid(id))return;
 query='';$('q').value='';filter='any';g=byId[id].g;
 select(id)
}
function back(){
 if(g==='tests'){openTests(true);return}
 if(demoTimer)drawStep(step);
 document.body.classList.remove('readingNow');updateURL();scrollActive()
}
function toggle(arr,id){const i=arr.indexOf(id);if(i<0)arr.unshift(id);else arr.splice(i,1);save()}
function dialog(title,body){
 $('pop').innerHTML=`<div class="popHead between"><h3>${esc(title)}</h3>${ic('close','close','Закрыть')}</div>${body}`;
 $('pop').showModal();$('pop').scrollTop=0
}
function help(){
 dialog('Как пользоваться',`<p>Поиск работает сразу по всем предметам, включая текст распознанных страниц, разборы и твои заметки. В сканах доступны названия и описания.</p><p>Кнопки над списком переключают семестр. Во вкладке «Тест» выбери ответ мышью или клавишами 1–4. «Тесты» открывают тренировку по выбранным предметам и повторение ошибок. Ответы хранятся в этом браузере.</p><p>Во вкладке «Кратко» — тезисы, дополнительные материалы и вопросы к лекциям. Нажми на страницу для увеличения. На телефоне листай свайпом.</p>${[['Поиск','Ctrl K'],['Перелистнуть страницу','←  →'],['Режим чтения','F'],['В избранное','S'],['Назад','Esc']].map(([a,b])=>`<div class="keys between">${a}<kbd>${b}</kbd></div>`).join('')}<p>Прогресс, избранное и заметки хранятся в этом браузере. Очистка данных сайта удалит их.</p>`)
}
function focus(){
 if(!d||mobile.matches)return;
 mode=!mode;document.body.classList.toggle('focus',mode);
 const el=$('scroll'),old=el.scrollTop/(el.scrollHeight||1);reader(false);
 $('scroll').scrollTo({top:old*$('scroll').scrollHeight,behavior:'instant'});
}
function act(a,id,el){
 switch(a){
  case 'play':drawStep(step===demos[+d.id.slice(1)].steps.length-1?0:step,!demoTimer);break;
  case 'step':drawStep(+id);break;
  case 'rewind':drawStep(step-1);break;
  case 'advance':drawStep(step+1);break;
  case 'home':category(semesterView===1?'a1':'lect');break;
  case 'category':category(id);break;
  case 'filter':category(g,id);break;
  case 'studied':category(semesterView===1?'a1':'lect','done');break;
  case 'select':{const hit=results.find(t=>t.x.id===id);select(id,hit?.page,hit?.note||(!query&&g==='notes')?'notes':'pdf');break}
  case 'star':
   toggle(s.stars,id);nav();
   if(g==='fav'&&!query)drawList();
   document.querySelectorAll('.star[data-id="'+id+'"]').forEach(b=>{b.outerHTML=star(byId[id])});
   document.querySelectorAll('.star.on[data-id="'+id+'"]').forEach(b=>b.classList.add('spark'));break;
  case 'done':toggle(s.done,d.id);track();nav();drawList();el.classList.toggle('on',isDone(d));el.setAttribute('aria-pressed',isDone(d));el.title=isDone(d)?'Снять отметку':'Отметить как пройденное';el.innerHTML=icon(isDone(d)?'done':'check',16)+'<span>'+(isDone(d)?'Пройдено':'Отметить')+'</span>';flash(isDone(d)?'Отмечено как пройденное':'Отметка снята');break;
  case 'night':s.night=!s.night;save();el.classList.toggle('on',s.night);document.querySelector('.paper,.chapter')?.classList.toggle('night',s.night);break;
  case 'tab':
   if(id==='test'&&returning){showRun();break}
   tab=id;track();nav();reader();updateURL();break;
  case 'toc':dialog('Содержание',toc());break;
  case 'goto':$('pop').close();turn(+id);break;
  case 'prev':turn(pg-1);break;
  case 'next':turn(pg+1);break;
  case 'zoom':rescale(zoom>100?100:150);break;
  case 'minus':rescale(Math.max(60,zoom-20));break;
  case 'plus':rescale(Math.min(240,zoom+20));break;
  case 'reset':rescale(100);break;
  case 'focus':focus();break;
  case 'related':related(id);break;
  case 'close':$('pop').close();break;
  case 'menu':document.body.classList.toggle('menu');break;
  case 'help':help();break;
  case 'back':back();break;
  default:studyAction(a,id);
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-a]');
 if(b)act(b.dataset.a,b.dataset.id,b);
 if(e.target===$('pop')){const box=$('pop').getBoundingClientRect();if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)$('pop').close()}
});
$('q').oninput=()=>{query=$('q').value.trim();nav();drawList();$('files').scrollTop=0;if(g==='tests'&&!d&&tab!=='mixed')reader(false)};
document.addEventListener('keydown',e=>{
 if($('pop').open)return;
 if((e.ctrlKey||e.metaKey)&&e.code==='KeyK'){
  e.preventDefault();if(mode)focus();if(mobile.matches)back();$('q').focus();$('q').select();return
 }
 if(e.target.matches('select'))return;
 if(e.target.matches('textarea,input')){
  if(e.key==='Enter'&&e.target===$('q')&&results.length){e.preventDefault();$('q').blur();act(g==='tests'?'testDoc':'select',results[0].x.id)}
  else if(e.key==='Enter'&&e.target===$('pageNo'))e.target.blur();
  else if(e.key==='Escape')e.target.blur();
  return;
 }
 if(e.key==='Escape'){
  if(document.body.classList.contains('menu'))document.body.classList.remove('menu');
  else if(mode)focus();else if(mobile.matches)back();
 }
 if((mobile.matches&&!document.body.classList.contains('readingNow'))||e.ctrlKey||e.metaKey||e.altKey)return;
 if((tab==='mixed'||tab==='test')&&quizRun&&!e.repeat&&quizRun.pos<quizRun.cards.length){
  if(/^[1-4]$/.test(e.key))respond(quizRun.order[+e.key-1]);
  if(e.key==='Enter'&&quizRun.answers[quizRun.pos]&&!e.target.closest('button,a'))studyAction('advanceQ');
 }
 if(!d)return;
 if(e.code==='KeyF')focus();
 if($('stage')&&e.key==='ArrowRight'&&step+1<demos[+d.id.slice(1)].steps.length)drawStep(step+1);
 if($('stage')&&e.key==='ArrowLeft'&&step)drawStep(step-1);
 if(e.code==='KeyS')act('star',d.id);
 if(tab==='pdf'&&d.pages){
  if(e.key==='ArrowRight'&&pg<d.pages)turn(pg+1);
  if(e.key==='ArrowLeft'&&pg>1)turn(pg-1)
 }
});
let startTouch;
$('reader').addEventListener('touchstart',e=>{startTouch=e.touches.length===1&&e.target.closest('.paper')&&zoom<=100?e.touches[0]:null},{passive:true});
$('reader').addEventListener('touchend',e=>{
 if(!startTouch||window.visualViewport?.scale>1.05)return;
 const x=e.changedTouches[0].clientX-startTouch.clientX,y=e.changedTouches[0].clientY-startTouch.clientY;
 if(Math.abs(x)>65&&Math.abs(x)>Math.abs(y)*2)turn(pg+(x<0?1:-1));
 startTouch=null
},{passive:true});
function route(){
 if(demoTimer)drawStep(step);
 const [id,page]=location.hash.slice(1).split('-');
 if(id==='tests'){openTests(true);return}
 if(valid(id)){
  g=byId[id].g;query='';$('q').value='';filter='any';select(id,+page>0&&+page<=byId[id].pages&&Number.isInteger(+page)?+page:1,page==='test'&&questions[id]?'test':'pdf')
 }else{document.body.classList.remove('readingNow');nav();drawList(true);reader();scrollActive()}
}
window.onpopstate=route;
mobile.onchange=()=>{if(mobile.matches){mode=false;document.body.classList.remove('focus')}else document.body.classList.remove('menu')};
document.querySelector('.search').insertAdjacentHTML('afterbegin',icon('search',19));
document.querySelector('[data-a="help"].help').innerHTML=icon('keyboard')+'Подсказки<kbd>?</kbd>';
document.querySelector('#mobileTop [data-a="menu"]').innerHTML=icon('menu',22);
document.querySelector('#mobileTop [data-a="help"]').innerHTML=icon('help',21);
document.addEventListener('keydown',e=>{if(e.key==='?'&&!$('pop').open&&!e.target.matches('textarea,input,select'))help()});
let demoTimer,step=0;
function demoUI(){
 return `<section class="demo">
  <div class="between"><b>${demos[+d.id.slice(1)].name}</b><small id="stepLabel"></small></div>
  <svg viewBox="0 0 360 136" id="stage" aria-hidden="true"></svg>
  <div id="explain" aria-live="polite"></div>
  <div class="pair">
    <button id="play" class="alt" data-a="play"></button><div id="steps" class="pair"></div>
    ${ic('rewind','left','Шаг назад')}${ic('advance','right','Шаг вперёд')}
  </div></section>`
}
function stopDemo(){clearTimeout(demoTimer);demoTimer=null}
function drawStep(i,play=false){
 stopDemo();
 if(!$('stage'))return;
 const demo=demos[+d.id.slice(1)],n=demo.steps.length;
 if(i<0||i>=n)return;
 step=i;
 const auto=play&&i<n-1;
 $('stage').innerHTML=demo.draw(i);
 $('stepLabel').textContent=(step+1)+' / '+n;
 $('explain').innerHTML='<div class="enter">'+esc(demo.steps[i])+'</div>';
 $('steps').innerHTML=demo.steps.map((_,j)=>`<button title="Шаг ${j+1}" aria-label="Шаг ${j+1}" data-a="step" data-id="${j}" class="${j===i?'current':j<i?'past':''}"></button>`).join('');
 $('play').innerHTML='<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="'+(auto?'M3 2h4v12H3ZM10 2h4v12h-4Z':'M3 2 14 8 3 14Z')+'"/></svg>'+(auto?'Пауза':step===n-1?'Заново':'Пуск');
 document.querySelector('[data-a=rewind]').disabled=i===0;
 document.querySelector('[data-a=advance]').disabled=i===n-1;
 if(auto)demoTimer=setTimeout(()=>drawStep(i+1,true),4200)
}
function txt(x,y,text,fill='#c0cbd7',fontSize=12){return `<text x="${x}" y="${y}" fill="${fill}" font-size="${fontSize}" font-weight="650" text-anchor="middle" dominant-baseline="central">${esc(text)}</text>`}
function edge(x,y,a,b,on){return `<path class="${on?'hot':''}" d="M${x} ${y}L${a} ${b}" pathLength="1" fill="none" stroke="${on?'#68e7c0':'#5d717e'}" stroke-width="${on?2.3:1.6}"/>`}
function dot(x,y,label,on){return `<g class="${on?'lit':''}"><circle cx="${x}" cy="${y}" r="13" fill="${on?'#68e7c0':'#222e35'}" stroke="${on?'#a3f5d6':'#667b8b'}"/>${txt(x,y,label,on?'#143129':'#ebf0fa')}</g>`}
function box(x,y,w,h,label,on){return `<g class="${on?'lit':''}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${on?'#1f463d':'#222e35'}" stroke="${on?'#68e7c0':'#45545e'}"/>${txt(x+w/2,y+h/2,label,on?'#7cf3cf':'#ebf0fa')}</g>`}
const demos={
1:{
  name:'Два ключа в одной ячейке',
  steps:[
    'В таблице 7 ячеек. Для ключа 10 первый хеш даёт остаток 3. Записываем ключ в ячейку 3.',
    'Для ключа 17 остаток тоже равен 3. Ячейка занята другим ключом. Получилась коллизия.',
    'Второй хеш задаёт шаг 3. Переходим из ячейки 3 в ячейку 6 и записываем туда 17.',
    'Удаляем 10. В ячейке 3 оставляем метку удаления, чтобы поиск мог продолжиться.',
    'Ищем 17. В ячейке 3 видим метку удаления, делаем шаг 3 и находим ключ в ячейке 6.'
  ],
  draw(t){
    const text=['10 mod 7 = 3','17 mod 7 = 3','1 + (17 mod 5) = 3','Удаляем 10','Поиск 17'][t]
    let s=txt(180,17,text,'#62e7c2',13)
    for(let i=0;i<7;i++){
      const value=i===3?(t>=3?'×':'10'):i===6&&t>=2?'17':'·'
      s+=txt(42+i*46,43,String(i))+box(22+i*46,56,40,34,value,i===3&&t!==2||i===6&&(t===2||t===4))
    }
    if(t===2||t===4){
      s+='<path d="M180 94v16h138V94m-5 6 5-6 5 6" fill="none" stroke="#62e7c2" stroke-width="1.5"/>'
      s+=txt(249,124,'+3','#62e7c2')
    }else s+=txt(180,112,t===3?'×  — удалено':t===1?'3 уже занята':'h₁(x) = x mod 7')
    return s
  }
},
2:{
  name:'От графа к списку смежности',
  steps:[
    'Начнём с вершины 0. От неё идут рёбра к вершинам 1 и 2. В первую строку записываем обоих соседей.',
    'У вершины 1 три соседа. Ребро между 0 и 1 встречается в обоих списках, ведь граф неориентированный.',
    'У вершины 2 два соседа. Вершина 3 в эту строку не входит, прямого ребра к ней нет.',
    'У вершины 3 один сосед. Во всех строках вместе 8 записей, по две на каждое из четырёх рёбер.'
  ],
  draw(t){
    const p=[[35,29],[116,29],[35,105],[116,105]],pairs=[[0,1],[0,2],[1,2],[1,3]]
    const a=['0   →   1, 2','1   →   0, 2, 3','2   →   0, 1','3   →   1']
    return pairs.map(([i,j])=>edge(...p[i],...p[j],i===t||j===t)).join('')+
      p.map(([x,y],i)=>dot(x,y,String(i),i===t)).join('')+
      a.map((v,i)=>box(172,6+i*32,164,27,i<=t?v:i+'   →   …',i===t)).join('')
  }
},
3:{
  name:'DFS · Вход и выход',
  steps:[
    'Входим в 0 в момент 0. Первой выбираем вершину 1, у неё меньший номер.',
    'Входим в 1 в момент 1. Из неё можно пойти в ещё не посещённую вершину 2.',
    'Входим в 2 в момент 2. Новых соседей нет. Выходим в момент 3 и возвращаемся к 1.',
    'Все соседи 1 уже посещены. Выходим в момент 4. Интервал вершины 2 вложен в интервал вершины 1.',
    'Из 0 идём в оставшуюся вершину 3. Входим в момент 5, выходим в момент 6.',
    'В момент 7 завершаем обход 0. Интервалы разных ветвей 1 и 3 не пересекаются.'
  ],
  draw(t){
    const p=[[72,21],[35,66],[35,112],[114,66]],start=[0,1,2,4],end=[5,3,2,4],tin=[0,1,2,5],tout=[7,4,3,6]
    let s=[[0,1],[1,2],[0,3]].map(([i,j])=>edge(...p[i],...p[j],t>=start[j])).join('')
    s+=p.map(([x,y],i)=>dot(x,y,String(i),t>=start[i]&&t<=end[i])).join('')
    s+=txt(179,14,'Узел')+txt(244,14,'tin')+txt(307,14,'tout')
    for(let i=0;i<4;i++){
      const y=37+26*i,c=t>=start[i]&&t<=end[i]?'#62e7c2':'#c0cbd7'
      s+=txt(179,y,String(i),c)+txt(244,y,t>=start[i]?String(tin[i]):'–',c)+txt(307,y,t>=end[i]?String(tout[i]):'–',c)
    }
    return s
  }
},
4:{
  name:'Цикл в ориентированном графе',
  steps:[
    'Входим в A. Серой называем вершину, из которой DFS ещё не вышел. Внизу показан текущий путь.',
    'Идём из A в B. Обе вершины остаются серыми до завершения их обработки.',
    'Переходим из B в C. Вершина D ещё не посещена.',
    'Из C есть ребро в A. Вершина A всё ещё лежит на текущем пути, значит, найден цикл A → B → C → A.'
  ],
  draw(t){
    const p=[[47,74],[127,21],[207,74],[308,74]],pairs=[[0,1],[1,2],[2,0],[2,3]]
    let s=''
    pairs.forEach(([i,j],k)=>{
      const [x,y]=p[i],[a,b]=p[j],active=k<3&&t>k
      const theta=Math.atan2(b-y,a-x),cx=a-17*Math.cos(theta),cy=b-17*Math.sin(theta)
      s+=edge(x,y,a,b,active)+'<path transform="translate('+cx+' '+cy+') rotate('+(theta*180/Math.PI)+')" d="M-6 -4L0 0l-6 4" fill="none" stroke="'+(active?'#62e7c2':'#97a6b5')+'" stroke-width="2"/>'
    })
    return s+p.map(([x,y],i)=>dot(x,y,'ABCD'[i],i<3&&i<=t)).join('')+
      txt(180,114,['A','A → B','A → B → C','A → B → C → A'][t],'#62e7c2',14)
  }
},
5:{
  name:'BFS · Кратчайший путь по слоям',
  steps:[
    'Стартуем из 0. Расстояние до неё равно нулю. В очереди пока одна вершина.',
    'Извлекаем 0 и ставим в очередь соседей 1 и 2. До каждой из них одно ребро.',
    'Извлекаем 1. Её новый сосед 3 попадает в конец очереди с расстоянием 2.',
    'Извлекаем 2. Вершина 3 уже найдена, второй раз её не добавляем. Для вершины 4 получаем расстояние 2.',
    'Из вершины 3 впервые достигаем 5. Запоминаем расстояние 3. В очереди ещё осталась вершина 4.',
    'Обрабатываем 4 и 5. Очередь пуста. Один из кратчайших путей до 5 проходит через 1 и 3.'
  ],
  draw(t){
    const p=[[33,54],[125,29],[125,78],[226,29],[226,78],[319,54]],a=[0,1,1,2,3,4]
    let s=[[0,1],[0,2],[1,3],[2,3],[2,4],[3,5],[4,5]].map(([i,j],k)=>edge(...p[i],...p[j],t===5?[0,2,5].includes(k):a[j]===t&&k!==3&&k!==6)).join('')
    s+=p.map(([x,y],i)=>dot(x,y,String(i),t===5?[0,1,3,5].includes(i):t>=a[i])).join('')
    return s+txt(180,115,'Очередь   '+['0','1, 2','2, 3','3, 4','4, 5','пуста'][t],'#62e7c2',13)
  }
},

6:{
  name:'Флойд — Уоршелл на трёх вершинах',
  steps:[
    'Из A в C есть прямое ребро веса 9. Пока в матрице расстояний записано 9.',
    'Разрешим промежуточную вершину B. Путь через неё стоит 2 + 3 = 5.',
    'Пять меньше девяти. Обновляем расстояние от A до C и симметричную ячейку от C до A.'
  ],
  draw(t){
    const v=t===2?5:9;
    return edge(29,100,181,100,t===0)+edge(29,100,105,24,t>0)+edge(105,24,181,100,t>0)+
      txt(105,116,'9')+txt(53,48,'2')+txt(157,48,'3')+
      dot(29,100,'A',true)+dot(105,24,'B',t>0)+dot(181,100,'C',true)+
      ['A','B','C'].map((c,i)=>txt(239+40*i,14,c)+txt(205,43+32*i,c)).join('')+
      [[0,2,v],[2,0,3],[v,3,0]].map((row,i)=>row.map((x,j)=>box(221+40*j,29+32*i,36,28,String(x),
        t===1?(i===0&&j===1)||(i===1&&j===2):Math.abs(i-j)===2)).join('')).join('');
  }
},
7:{
  name:'Мост или точка сочленения?',
  steps:[
    'Два треугольника соединены единственным ребром CD. Сейчас все вершины связаны.',
    'Убираем CD. Получаем две компоненты, значит CD — мост.',
    'Возвращаем CD и убираем вершину C со всеми её рёбрами. Граф снова распался. C — точка сочленения.'
  ],
  draw(t){
    const cross=x=>'<path d="M'+(x-6)+' 51l12 12m0-12l-12 12" stroke="#ff9283" stroke-width="2.5" stroke-linecap="round"/>';
    return edge(54,23,54,91)+edge(306,23,306,91)+edge(306,23,227,57)+edge(306,91,227,57)+
      (t!==2?edge(54,23,133,57)+edge(54,91,133,57):'')+
      (t===0?edge(133,57,227,57,true):cross(t===1?180:133))+
      dot(54,23,'A')+dot(54,91,'B')+(t===2?'':dot(133,57,'C',true))+
      dot(227,57,'D',t===0)+dot(306,23,'E')+dot(306,91,'F')+
      txt(180,120,['Одна компонента','Без ребра CD · 2 компоненты','Без вершины C · 2 компоненты'][t]);
  }
},
8:{
  name:'Расстояние от точки до отрезка',
  steps:[
    'Опускаем перпендикуляр из P на прямую AB. Его основание обозначим H.',
    'H лежит между A и B. Кратчайшее расстояние до отрезка равно длине PH.',
    'Сдвигаем P вправо. Теперь H за пределами отрезка, поэтому ближайшая точка — B.',
    'Если H левее A, расстояние до отрезка равно длине PA.'
  ],
  draw(t){
    const x=[164,164,314,46][t];
    return '<path d="M22 96H338 M'+x+' 23V96" stroke="#81919f" stroke-width="1.4" stroke-dasharray="4 4" fill="none"/>'+
      '<path d="M'+(x+10)+' 96v-10h-10" fill="none" stroke="#81919f"/>'+
      edge(106,96,254,96)+
      (t?edge(x,23,[0,x,254,106][t],96,true):'')+
      dot(106,96,'A',t===3)+dot(254,96,'B',t===2)+dot(x,23,'P',true)+
      '<circle cx="'+x+'" cy="96" r="4" fill="#68e3c0"/>'+txt(x,117,'H')+
      txt(x<180?272:87,37,['PH ⟂ AB','d = PH','d = PB','d = PA'][t],'#68e3c0',15);
  }
},
9:{
  name:'Проверка выпуклости по поворотам',
  steps:[
    'Идём по границе в порядке A, B, C, D, E. Начинаем с поворота в B.',
    'На пути A → B → C поворачиваем влево. Векторное произведение положительно.',
    'На пути B → C → D поворачиваем вправо. Знак сменился, значит многоугольник невыпуклый.'
  ],
  draw(t){
    const p=[[29,109],[191,109],[114,68],[191,27],[29,27]];
    return '<path d="M29 109H191L114 68L191 27H29Z" fill="#63e3c0" opacity=".06"/>'+
      p.map(([x,y],i)=>edge(x,y,...p[(i+1)%5],t>0&&(i===t-1||i===t))).join('')+
      p.map(([x,y],i)=>dot(x,y,'ABCDE'[i],t>0&&i===t)).join('')+
      txt(284,39,['Обход','A → B → C','B → C → D'][t])+
      box(226,54,116,36,['A → B → C','Влево  +','Вправо  −'][t],t>0)+
      (t===2?txt(284,109,'Смена знака','#ffad8b'): '');
  }
},
10:{
  name:'Краскал и лишнее ребро',
  steps:[
    'Обрабатываем рёбра от самого лёгкого к самому тяжёлому. Сначала каждая вершина сама по себе.',
    'Берём AB веса 1. Теперь вершины A и B в одной компоненте.',
    'Добавляем BC веса 2. Теперь A и C связаны через B.',
    'Пропускаем AC веса 3. Оно замкнуло бы цикл A → B → C → A.',
    'Ребро CD веса 4 присоединяет D. Остов готов, его суммарный вес равен 7.'
  ],
  draw(t){
    const p=[[29,108],[102,26],[175,108],[250,26]];
    const a=[[0,1,54,56],[1,2,151,56],[0,2,102,121],[2,3,226,77],[1,3,176,13]];
    const on=i=>i<t&&i!==2;
    return a.map(([u,v],i)=>edge(...p[u],...p[v],on(i))).join('')+
      (t>=3?'<path d="M96 102l12 12m0-12l-12 12" stroke="#ff9283" stroke-width="2.5" stroke-linecap="round"/>':'')+
      a.map(([, ,x,y],i)=>txt(x,y,String(i+1),on(i)?'#68e3c0':i===2&&t>=3?'#ff9283':'#c0cbd7')).join('')+
      p.map(([x,y],i)=>dot(x,y,'ABCD'[i],t>=[1,1,2,4][i])).join('')+
      txt(306,43,'Вес')+box(277,57,58,35,String([0,1,3,3,7][t]),t>0);
  }
},

11:{
  name:'Как Кун освобождает вершину',
  steps:[
    'У A есть два соседа, у B только один. Начнём с пустого паросочетания.',
    'Выбираем A–2. Теперь единственный сосед B занят.',
    'Из B находим цепь B–2–A–1. Вершина 1 свободна, а ребро 2–A уже выбрано.',
    'Убираем A–2 и добавляем B–2 и A–1. Теперь у каждой вершины есть пара.'
  ],
  draw(t){
    const final=t===3, chain=t===2
    let s=edge(65,32,229,32,final)+edge(65,104,229,104,final)+edge(65,32,229,104,t===1||chain)
    if(chain)s+='<path d="M65 104H229L65 32H229" fill="none" stroke="#ffbd71" stroke-width="2.5" stroke-dasharray="6 5"/>'
    return s+dot(65,32,'A',t>0)+dot(65,104,'B',final)+dot(229,32,'1',final)+dot(229,104,'2',t>0)+txt(303,52,'Пар')+txt(303,80,[0,1,1,2][t],'#65e4c0',22)
  }
},
12:{
  name:'Максимальный поток',
  steps:[
    'На дугах указаны поток и ёмкость. Начинаем с нулевого потока из S в T.',
    'Сверху можно передать min(3, 2) = 2 единицы. Дуга A → T заполнена.',
    'Снизу отправляем ещё min(1, 2) = 1 единицу. Дуга S → B заполнена.',
    'Оба пути перекрыты. Суммарная ёмкость дуг A → T и S → B равна 3, это максимум.'
  ],
  draw(t){
    const top=t>=1?2:0, low=t>=2?1:0
    function arc(x,y,u,v,f,c,on,dy){
      const a=Math.atan2(v-y,u-x), fill=on?'#65e4c0':'#a8bac8'
      return edge(x,y,u,v,on)+'<path d="M0 0L-8 -4V4Z" fill="'+fill+'" transform="translate('+(u-16*Math.cos(a))+' '+(v-16*Math.sin(a))+') rotate('+(180*a/Math.PI)+')"/>'+txt((x+u)/2,(y+v)/2+dy,f+'/'+c,fill)
    }
    return arc(25,68,142,23,top,3,t===1,-14)+arc(142,23,259,68,top,2,t===1||t===3,-14)
      +arc(25,68,142,113,low,1,t>=2,15)+arc(142,113,259,68,low,2,t===2,15)
      +dot(25,68,'S',true)+dot(142,23,'A',t===1)+dot(142,113,'B',t===2)+dot(259,68,'T',t>0)
      +txt(316,52,'Поток')+txt(316,80,top+low,'#65e4c0',22)
  }
},
13:{
  name:'КМП на строке baba',
  steps:[
    'Ищем aba в baba. Объединяем образец и текст через символ #, которого в них нет.',
    'Первая b не подошла. Следующая a совпадает с началом образца, поэтому π[5] = 1.',
    'Символ b продлевает совпадение до ab. Теперь π[6] = 2.',
    'Последняя a завершает образец. π[7] = 3, значит, aba начинается с индекса 1 в тексте.'
  ],
  draw(t){
    const str='aba#baba', pi=[0,0,1,0,0,1,2,3]
    let s=txt(23,25,'i')+txt(23,63,'s')+txt(23,104,'π[i]')
    for(let i=0;i<8;i++){
      const x=58+38*i, on=t===0?i<3:i<t||i>=5&&i<5+t
      s+=txt(x,25,i,'#8697a6',11)+box(x-16,45,32,36,str[i],on)
      if(i<=(t===0?3:t+4))s+=txt(x,104,pi[i],t>0&&i===t+4?'#65e4c0':'#c0cbd7',15)
    }
    return s
  }
},
14:{
  name:'Сложение с переносом',
  steps:[
    'Складываем 986 и 57 в основании 10. Выравниваем разряды по правому краю.',
    'Единицы дают 6 + 7 = 13. Оставляем 3, единицу переносим в десятки.',
    'Десятки дают 8 + 5 + 1 = 14. Записываем 4 и переносим 1.',
    'Сотни дают 9 + 1 = 10. Записываем 0 и переносим 1 в новый разряд.',
    'Перенос становится старшим разрядом. Ответ — 1043.'
  ],
  draw(t){
    let s=txt(51,63,'+',undefined,20)+'<path d="M73 83H282" stroke="#67808a"/>'
    for(let i=0;i<4;i++){
      const x=100+52*i
      if(i>0)s+=txt(x,37,' 986'[i],'#c0cbd7',17)
      if(i>1)s+=txt(x,65,'  57'[i],'#c0cbd7',17)
      if(t>0&&t<4&&i===3-t)s+=txt(x,12,'+1','#ffbd71',13)
      s+=box(x-20,92,40,31,i>=4-t?'1043'[i]:'',i>=4-t)
    }
    return s
  }
},
15:{
  name:'Коды Хаффмана',
  steps:[
    'В сообщении буква A встречается 5 раз, B — 2 раза, C — один раз.',
    'Объединяем два наименьших веса 1 и 2. У нового узла вес 3.',
    'Объединяем веса 5 и 3. В корне получаем суммарную частоту 8.',
    'Влево идём по 0, вправо по 1. Коды букв A, B и C равны 0, 10 и 11 соответственно.'
  ],
  draw(t){
    let s=''
    if(t>=1)s+=edge(220,64,160,112,true)+edge(220,64,280,112,true)
    if(t>=2)s+=edge(151,18,82,64,true)+edge(151,18,220,64,true)+dot(151,18,'8',true)
    if(t>=1)s+=dot(220,64,'3',true)
    s+=dot(82,64,'5',t>=2)+dot(160,112,'2',t>=1)+dot(280,112,'1',t>=1)
    s+=txt(42,64,t===3?'A · 0':'A')+txt(109,112,t===3?'B · 10':'B')+txt(321,112,t===3?'C · 11':'C')
    if(t===3)s+=txt(107,26,'0','#ffbd71')+txt(197,26,'1','#ffbd71')+txt(177,77,'0','#ffbd71')+txt(265,77,'1','#ffbd71')
    return s
  }
},

};
route();
