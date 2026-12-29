(function(){
var $=function(i){return document.getElementById(i)};
var TYPES={maddahi:'مداحی',dua:'دعا',all:'همه'};
var IADEF={id:'ia',kind:'ia',name:'archive.org (مداحی و دعا)',on:true};
var DEF=[IADEF,{id:'kashoob',kind:'kashoob',name:'کاشوب (مداحی، با توکن)',on:true}];
if(window.REELS_URL)DEF.push({id:'own',kind:'json',name:'سرور من',url:window.REELS_URL,type:'all',on:true});
function get(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v===null?d:v}catch(e){return d}}
function put(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var list=(get('masir_sources',null)||JSON.parse(JSON.stringify(DEF))).filter(function(s){return(s.kind=='ia'||s.kind=='kashoob'||s.kind=='json')&&s.type!='nasheed'});
if(!get('masir_ia_back',0)){if(!list.some(function(s){return s.id=='ia'}))list.unshift(IADEF);put('masir_ia_back',1);put('masir_sources',list)}
function token(){return get('masir_kashoob','')||window.KASHOOB_TOKEN||''}
window.MasirSources={token:token,active:function(f){return list.filter(function(s){
  if(!s.on)return false;
  if(s.kind=='ia')return f=='maddahi'||f=='dua';
  if(s.kind=='kashoob')return f=='maddahi'&&!!token();
  return s.type==f||s.type=='all'})}};

var mq=matchMedia('(prefers-color-scheme: dark)');
function theme(){var t=get('masir_theme','auto');document.documentElement.classList.toggle('night',t=='dark'||(t=='auto'&&mq.matches))}
if(mq.addEventListener)mq.addEventListener('change',theme);
theme();

function esc(s){return String(s).replace(/[&<>"]/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function changed(){put('masir_sources',list);document.dispatchEvent(new Event('masir-sources'));view()}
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
  $('sheet').innerHTML='<div class="sht">تنظیمات</div><div class="sl2t">پوسته</div><div class="grp"><div class="seg">'+
   [['light','روشن'],['dark','تاریک'],['auto','مثل گوشی']].map(function(x){return'<button class="opt'+(t==x[0]?' on':'')+'" data-s="theme" data-v="'+x[0]+'">'+x[1]+'</button>'}).join('')+
   '</div></div><div class="sl2t">فونت قرآن</div><div class="grp">'+
   '<button class="opt'+(font?'':' on')+'" data-s="fdef">فونت پیش‌فرض (امیری)</button>'+
   (font?'<button class="opt on" data-s="none" dir="auto">'+esc(font)+'</button>':'')+
   '<button class="opt" data-s="fadd">افزودن فونت از گوشی (TTF، OTF، WOFF)</button><div class="qt" style="font-size:24px;text-align:center">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>'+(fnote?'<div class="sl2t">'+fnote+'</div>':'')+
   '</div><div class="sl2t">منابع کاوش</div><div class="grp">'+
   (list.map(function(s,i){return'<div class="rr"><span class="lb">'+esc(s.name)+(s.kind=='json'?' <small>'+TYPES[s.type]+'</small>':'')+'</span><button class="sw2'+(s.on?' on':'')+'" data-s="on" data-v="'+i+'" aria-label="روشن یا خاموش"></button><button class="ic" data-s="del" data-v="'+i+'" aria-label="حذف"><span class="ms">delete</span></button></div>'}).join('')||'<div class="sl2t">منبعی نمانده است.</div>')+
   '<button class="opt" data-s="reset">بازگردانی منابع پیش‌فرض</button>'+
   '</div><div class="grp"><details'+(note?' open':'')+'><summary>تنظیمات پیشرفته</summary><div class="sl2t">افزودن منبع (فایل JSON با https)</div><input class="sin" id="sn" placeholder="نام منبع"><input class="sin" id="su" type="url" dir="ltr" placeholder="https://…/list.json"><select id="st">'+
   Object.keys(TYPES).map(function(k){return'<option value="'+k+'">'+TYPES[k]+'</option>'}).join('')+'</select><button class="opt on" data-s="add">افزودن منبع</button>'+
   (note?'<div class="sl2t">'+note+'</div>':'')+
   '<div class="sl2t">توکن کاشوب</div><input class="sin" id="sk" dir="ltr" value="'+esc(get('masir_kashoob',''))+'" placeholder="اختیاری"><button class="opt" data-s="token">ذخیره‌ی توکن</button></details></div>';
}
function open(){view();$('sbg').style.display='flex';setTimeout(function(){$('sheet').classList.add('on')},20)}
$('sheet').addEventListener('click',function(e){
  var b=e.target.closest('[data-s]');if(!b)return;var a=b.dataset.s,v=b.dataset.v;
  if(a=='theme'){put('masir_theme',v);theme();view()}
  else if(a=='fadd'){fnote='';pick.click()}
  else if(a=='fdef'){if(face)document.fonts.delete(face);face=null;font='';fnote='';document.documentElement.classList.remove('uq');db('readwrite',function(s){return s.delete('quran')}).catch(function(){});view()}
  else if(a=='on'){list[v].on=!list[v].on;changed()}
  else if(a=='del'){if(confirm('«'+list[v].name+'» حذف شود؟')){list.splice(v,1);changed()}}
  else if(a=='reset'){list=JSON.parse(JSON.stringify(DEF)).concat(list.filter(function(s){return s.id.charAt(0)=='c'}));changed()}
  else if(a=='token'){put('masir_kashoob',$('sk').value.trim());changed()}
  else if(a=='add'){var n=$('sn').value.trim(),u=$('su').value.trim();
    if(!n||!/^https:\/\/\S+$/.test(u)){view('نام و نشانی https را کامل وارد کنید.');$('sn').value=n;$('su').value=u;return}
    list.push({id:'c'+Date.now(),kind:'json',name:n,url:u,type:$('st').value,on:true});changed()}
});
document.querySelectorAll('#more .top .ic,[data-settings]').forEach(function(b){b.onclick=open});
})();
