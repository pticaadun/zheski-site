'use strict';
// Local-only supplement. This script never submits the selected file.
const extras=[
 ['physics01','physics','Фотография от 12 марта','jpg'],
 ['drawing06','drawing','D1-25','dwg','drawing05'],
 ['drawing07','drawing','D2-25','dwg','drawing08'],
 ['drawing09','drawing','D5-25','dwg','drawing10'],
 ['drawing11','drawing','D6-25','dwg','drawing12'],
 ['drawing14','drawing','D7-25','dwg','drawing15'],
 ['drawing17','drawing','Спецификация','dwg','drawing16'],
 ['practice01','practice','Письмо из университета','pdf'],
 ['practice02','practice','Комплект документов','zip'],
 ['practice03','practice','Заявление','docx'],
 ['practice04','practice','Выписка из ведомости','pdf'],
 ['practice05','practice','Подтверждение достижения','pdf'],
 ['practice06','practice','Справка об участии','pdf']
];
const edits=['drawing01','drawing03','incl01','it01','practice07','practice08','practice09'];
const mime={pdf:'application/pdf',webp:'image/webp',jpg:'image/jpeg',zip:'application/zip',docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',pptx:'application/vnd.openxmlformats-officedocument.presentationml.presentation'};
let connected=false;
function readLocal(buffer){
 const view=new DataView(buffer),str=new TextDecoder(),entries=new Map();
 let p=0;
 const u32=x=>view.getUint32(p+x,true),u16=x=>view.getUint16(p+x,true);
 while(u32(0)===0x04034b50){
  if(u16(8)!==0||u16(6)!==0||entries.size>=30)throw Error('format');
  const len=u32(18),nameEnd=p+30+u16(26),start=nameEnd+u16(28);
  const name=str.decode(buffer.slice(p+30,nameEnd));
  if(len===0||start+len>view.byteLength)throw Error('size');
  entries.set(name,new Blob([buffer.slice(start,start+len)],{type:mime[name.split('.').pop()]||'application/octet-stream'}));
  p=start+len;
 }
 if(!entries.has('zheski-v1.txt')||u32(0)!==0x02014b50)throw Error('version');
 for(const [id,,,ext] of extras)if(!entries.has(id+'.'+ext)||(ext==='pdf'&&!entries.has(id+'.webp')))throw Error('missing');
 return entries;
}
function localStorageFile(method,data){
 return new Promise((ok,fail)=>{
  const req=indexedDB.open('zheski-device-'+location.pathname,1);
  req.onupgradeneeded=()=>req.result.createObjectStore('packs');
  req.onerror=()=>fail(req.error);
  req.onsuccess=()=>{
   const db=req.result,tx=db.transaction('packs',method==='get'?'readonly':'readwrite'),store=tx.objectStore('packs');
   const cmd=method==='put'?store.put(data,'current'):store[method]('current');
   tx.oncomplete=()=>{db.close();ok(cmd.result)};
   tx.onabort=()=>{db.close();fail(tx.error)};
  }
 })
}
function attachFiles(entries){
 if(connected)return;
 const link=name=>URL.createObjectURL(entries.get(name));
 for(const [id,g,title,ext,pair] of extras){
  const filename=id+'.'+ext;
  const x={id,g,title,ext,path:link(filename),size:entries.get(filename).size,device:true,public:false,
   pages:ext==='pdf'?1:0,text:[],links:pair?[pair]:[],localImage:ext==='pdf'?link(id+'.webp'):null};
  library.push(x);byId[id]=x;index.push(indexEntry(x));
  if(pair){byId[pair].links.push(id);byId[pair].editable={url:x.path,ext}}
 }
 for(const id of edits){
  const ext=id==='drawing01'?'pptx':'docx';
  if(entries.has(id+'.'+ext))byId[id].editable={url:link(id+'.'+ext),ext}
 }
 connected=true;
 $('localButton').innerHTML=icon('folder')+'На устройстве · 13';
 nav();drawList();
}
function localDialog(){
 const body=connected?'<p>Подключено 13 файлов с устройства. В списке они помечены «Локально». У чертежей, презентации и текстовых работ также доступны редактируемые файлы.</p><button class="alt" id="detach">Отключить и убрать из памяти сайта</button><p>Сам ZIP останется на устройстве.</p>':
 '<p>Выбери архив <b>device-only.zip</b> из комплекта библиотеки. Распаковывать его не нужно. Его содержимое откроется только в этом браузере и не будет отправлено на сервер.</p><label class="pair localOption"><input type="checkbox" id="rememberPack">Запомнить на этом устройстве</label><p>Включай сохранение только на личном устройстве. Файлы будут доступны всем, кто использует этот профиль браузера.</p><input id="localFile" type="file" accept=".zip" hidden><button class="alt" id="pick">Выбрать ZIP</button><p id="localError" role="status"></p>';
 dialog('Файлы с устройства',body);
 if(connected){
  $('detach').onclick=async()=>{
   try{await localStorageFile('delete')}catch{flash('Не удалось очистить память сайта. Проверь настройки браузера.');return}
   history.replaceState(null,'',location.href.split('#')[0]);location.reload()
  };return
 }
 const picker=$('localFile');
 $('pick').onclick=()=>picker.click();
 picker.onchange=async()=>{
  if(!picker.files.length)return;
  const remember=$('rememberPack').checked;
  try{
   const file=picker.files[0];
   if(file.size>64000000)throw Error();
   const buf=await file.arrayBuffer(),entries=readLocal(buf);
   let saved=true;
   if(remember){try{await localStorageFile('put',buf)}catch{saved=false}}
   attachFiles(entries);$('pop').close();document.body.classList.remove('menu');
   category('all');flash(saved?'Подключено 13 файлов с устройства':'Подключено на один сеанс. Сохранение недоступно.')
  }catch{if($('localError'))$('localError').textContent='Выбери исходный device-only.zip без перепаковки.'}
  picker.value=''
 }
}
$('localButton').innerHTML=icon('folder')+'Файлы с устройства';
$('localButton').onclick=localDialog;
localStorageFile('get').then(buf=>{
 if(!buf||connected)return;
 attachFiles(readLocal(buf));
 const restored=location.hash.slice(1).split('-')[0];
 if(byId[restored]?.device)route();else if(d?.editable)reader(false)
}).catch(()=>{});
