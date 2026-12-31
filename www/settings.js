(function(){
var $=function(i){return document.getElementById(i)};
function get(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v===null?d:v}catch(e){return d}}
function put(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
try{localStorage.removeItem('masir_sources');localStorage.removeItem('masir_ia_back')}catch(e){}
window.MasirKey=function(){return get('masir_kashoob','')||window.KASHOOB_TOKEN||''};

document.documentElement.classList.remove('night');

function esc(s){return String(s).replace(/[&<>"]/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
/* فونت دلخواه قرآن: فایل آن در خود گوشی (IndexedDB) می‌ماند */
var font='',fnote='',face=null;
function db(mode,fn){return new Promise(function(ok,no){var r=indexedDB.open('masir_font',1);
  r.onupgradeneeded=function(){r.result.createObjectStore('f')};r.onerror=function(){no(r.error)};
  r.onsuccess=function(){var t=r.result.transaction('f',mode),q=fn(t.objectStore('f'));t.oncomplete=function(){ok(q.result);r.result.close()};t.onerror=function(){no(t.error)}}})}
function use(name,data){return new FontFace('UserQuran',data).load().then(function(f){
  if(face)document.fonts.delete(face);face=f;document.fonts.add(f);font=name;document.documentElement.classList.add('uq')})}
var fcss=document.createElement('style');fcss.textContent="html.uq .qt,html.uq .sh{font-family:'UserQuran','Amiri Quran',serif!important}";document.head.appendChild(fcss);
db('readonly',function(s){return s.get('quran')}).then(function(x){if(x)return use(x.name,x.data)}).catch(function(){});
var pick=document.createElement('input');pick.type='file';pick.id='fontfile';pick.style.display='none';document.body.appendChild(pick);
pick.onchange=function(){var f=pick.files[0];pick.value='';if(!f)return;
  if(f.size>15*1024*1024){fnote='فایل فونت خیلی بزرگ است.';view();return}
  f.arrayBuffer().then(function(data){return use(f.name,data).then(function(){
    return db('readwrite',function(s){return s.put({name:f.name,data:data},'quran')}).then(function(){fnote='فونت قرآن عوض شد.'},function(){fnote='فونت اعمال شد، ولی ذخیره نشد.'})},
    function(){fnote='این فایل فونت معتبری نیست.'})}).then(function(){view()});
};
/* فونت کل برنامه (متن قرآن و آیکون‌ها جدا می‌مانند) */
var APPF=[['','وزیر (پیش‌فرض)'],['Noto Naskh Arabic','نسخ'],['Noto Sans Arabic','نوتو'],['Markazi Text','مرکزی']],
  appf=get('masir_appfont',''),myf='',myface=null,anote='';
var acss=document.createElement('style');document.head.appendChild(acss);
function setApp(n){appf=n;put('masir_appfont',n);
  acss.textContent=n?'html body,html body *:not(.ms):not(.qt):not(.qt *):not(.sh):not(.sh *){font-family:"'+n+'",Vazirmatn,sans-serif!important}':''}
function useApp(name,data){return new FontFace('UserApp',data).load().then(function(f){
  if(myface)document.fonts.delete(myface);myface=f;document.fonts.add(f);myf=name})}
setApp(appf);
db('readonly',function(s){return s.get('app')}).then(function(x){if(x)return useApp(x.name,x.data)}).catch(function(){});
var apick=document.createElement('input');apick.type='file';apick.id='appfontfile';apick.style.display='none';document.body.appendChild(apick);
apick.onchange=function(){var f=apick.files[0];apick.value='';if(!f)return;
  if(f.size>15*1024*1024){anote='فایل فونت خیلی بزرگ است.';view();return}
  f.arrayBuffer().then(function(data){return useApp(f.name,data).then(function(){setApp('UserApp');anote='';
    return db('readwrite',function(s){return s.put({name:f.name,data:data},'app')}).catch(function(){anote='فونت اعمال شد، ولی ذخیره نشد.'})},
    function(){anote='این فایل فونت معتبری نیست.'})}).then(function(){view()});
};
function appBox(){return'<div class="sl2t">فونت برنامه</div><div class="grp">'+
  APPF.map(function(x){return'<button class="opt'+(appf==x[0]?' on':'')+'" data-s="app" data-v="'+x[0]+'">'+x[1]+'</button>'}).join('')+
  (myf?'<button class="opt'+(appf=='UserApp'?' on':'')+'" data-s="app" data-v="UserApp" dir="auto">'+esc(myf)+'</button>':'')+
  '<button class="opt" data-s="aadd">افزودن فونت از گوشی (TTF، OTF، WOFF)</button>'+(anote?'<div class="sl2t">'+anote+'</div>':'')+'</div>'}
function view(note){
  $('sheet').innerHTML='<div class="sht">زبان و فونت</div><div class="sl2t">Language</div><div class="grp"><select class="sin" id="lg">'+MasirLang.list.map(function(x){return'<option value="'+x[0]+'"'+(MasirLang.get()==x[0]?' selected':'')+'>'+x[1]+'</option>'}).join('')+'</select></div>'+appBox()+'<div class="sl2t">فونت قرآن</div><div class="grp">'+
   '<button class="opt'+(font?'':' on')+'" data-s="fdef">فونت پیش‌فرض (امیری)</button>'+
   (font?'<button class="opt on" data-s="none" dir="auto">'+esc(font)+'</button>':'')+
   '<button class="opt" data-s="fadd">افزودن فونت از گوشی (TTF، OTF، WOFF)</button><div class="qt" style="font-size:24px;text-align:center">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>'+(fnote?'<div class="sl2t">'+fnote+'</div>':'')+
   '</div><details class="grp"><summary>توکن کاشوب (پیشرفته)</summary><input class="sin" id="sk" dir="ltr" value="'+esc(get('masir_kashoob',''))+'" placeholder="توکن"><button class="opt on" data-s="token">ذخیره‌ی توکن</button>'+(note?'<div class="sl2t">'+note+'</div>':'')+'</details>';
  if(note)$('sheet').querySelector('details').open=true;
}
function show(){$('sbg').style.display='flex';setTimeout(function(){$('sheet').classList.add('on')},20)}
function open(){view();show()}
document.querySelector('[data-look]').onclick=function(){$('sheet').innerHTML='<div class="sht">پوسته</div>'+MasirSkin.box().replace('<div class="sl2t">پوسته</div>','');show()};
$('sheet').addEventListener('change',function(e){if(e.target.id=='lg')MasirLang.set(e.target.value)});
$('sheet').addEventListener('click',function(e){
  var b=e.target.closest('[data-s]');if(!b)return;var a=b.dataset.s,v=b.dataset.v;
  if(a=='app'){setApp(v||'');view()}
  else if(a=='aadd'){anote='';apick.click()}
  else if(a=='fadd'){fnote='';pick.click()}
  else if(a=='fdef'){if(face)document.fonts.delete(face);face=null;font='';fnote='';document.documentElement.classList.remove('uq');db('readwrite',function(s){return s.delete('quran')}).catch(function(){});view()}
  else if(a=='token'){put('masir_kashoob',$('sk').value.trim());document.dispatchEvent(new Event('masir-key'));view('ذخیره شد.')}
});
document.querySelectorAll('[data-settings]').forEach(function(b){b.onclick=open});
})();
