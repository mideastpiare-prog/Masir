(function(){
var $=function(i){return document.getElementById(i)};
function get(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v===null?d:v}catch(e){return d}}
function put(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
try{localStorage.removeItem('masir_sources');localStorage.removeItem('masir_ia_back')}catch(e){}
window.MasirKey=function(){return get('masir_kashoob','')||window.KASHOOB_TOKEN||''};

var mq=matchMedia('(prefers-color-scheme: dark)');
function theme(){var t=get('masir_theme','auto');document.documentElement.classList.toggle('night',t=='dark'||(t=='auto'&&mq.matches))}
if(mq.addEventListener)mq.addEventListener('change',theme);
theme();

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
function view(note){
  var t=get('masir_theme','auto');
  $('sheet').innerHTML='<div class="sht">تنظیمات</div><div class="sl2t">Language</div><div class="grp"><select class="sin" id="lg">'+MasirLang.list.map(function(x){return'<option value="'+x[0]+'"'+(MasirLang.get()==x[0]?' selected':'')+'>'+x[1]+'</option>'}).join('')+'</select></div><div class="sl2t">پوسته</div><div class="grp"><div class="seg">'+
   [['light','روشن'],['dark','تاریک'],['auto','مثل گوشی']].map(function(x){return'<button class="opt'+(t==x[0]?' on':'')+'" data-s="theme" data-v="'+x[0]+'">'+x[1]+'</button>'}).join('')+
   '</div></div>'+(window.MasirSkin?MasirSkin.box():'')+'<div class="sl2t">فونت قرآن</div><div class="grp">'+
   '<button class="opt'+(font?'':' on')+'" data-s="fdef">فونت پیش‌فرض (امیری)</button>'+
   (font?'<button class="opt on" data-s="none" dir="auto">'+esc(font)+'</button>':'')+
   '<button class="opt" data-s="fadd">افزودن فونت از گوشی (TTF، OTF، WOFF)</button><div class="qt" style="font-size:24px;text-align:center">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>'+(fnote?'<div class="sl2t">'+fnote+'</div>':'')+
   '</div><div class="sl2t">توکن کاشوب</div><div class="grp"><input class="sin" id="sk" dir="ltr" value="'+esc(get('masir_kashoob',''))+'" placeholder="توکن"><button class="opt on" data-s="token">ذخیره‌ی توکن</button>'+(note?'<div class="sl2t">'+note+'</div>':'')+'</div>';
}
function open(){view();$('sbg').style.display='flex';setTimeout(function(){$('sheet').classList.add('on')},20)}
$('sheet').addEventListener('change',function(e){if(e.target.id=='lg')MasirLang.set(e.target.value)});
$('sheet').addEventListener('click',function(e){
  var b=e.target.closest('[data-s]');if(!b)return;var a=b.dataset.s,v=b.dataset.v;
  if(a=='theme'){put('masir_theme',v);theme();view()}
  else if(a=='fadd'){fnote='';pick.click()}
  else if(a=='fdef'){if(face)document.fonts.delete(face);face=null;font='';fnote='';document.documentElement.classList.remove('uq');db('readwrite',function(s){return s.delete('quran')}).catch(function(){});view()}
  else if(a=='token'){put('masir_kashoob',$('sk').value.trim());document.dispatchEvent(new Event('masir-key'));view('ذخیره شد.')}
});
document.querySelectorAll('[data-settings]').forEach(function(b){b.onclick=open});
})();
