(function(){
var $=function(i){return document.getElementById(i)};
var TYPES={maddahi:'مداحی',dua:'دعا',nasheed:'نشید',all:'همه'};
var DEF=[{id:'ia',kind:'ia',name:'archive.org (مداحی و دعا)',on:true},
 {id:'kashoob',kind:'kashoob',name:'کاشوب (مداحی، با توکن)',on:true},
 {id:'nasheed',kind:'nasheed',name:'مجموعه‌ی نشید',on:true}];
if(window.REELS_URL)DEF.push({id:'own',kind:'json',name:'سرور من',url:window.REELS_URL,type:'all',on:true});
function get(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v===null?d:v}catch(e){return d}}
function put(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var list=get('masir_sources',null)||JSON.parse(JSON.stringify(DEF));
function token(){return get('masir_kashoob','')||window.KASHOOB_TOKEN||''}
window.MasirSources={token:token,active:function(f){return list.filter(function(s){
  if(!s.on)return false;
  if(s.kind=='ia')return f=='maddahi'||f=='dua';
  if(s.kind=='kashoob')return f=='maddahi'&&!!token();
  if(s.kind=='nasheed')return f=='nasheed';
  return s.type==f||s.type=='all'})}};

var mq=matchMedia('(prefers-color-scheme: dark)');
function theme(){var t=get('masir_theme','auto');document.documentElement.classList.toggle('night',t=='dark'||(t=='auto'&&mq.matches))}
if(mq.addEventListener)mq.addEventListener('change',theme);
theme();

function esc(s){return String(s).replace(/[&<>"]/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function changed(){put('masir_sources',list);document.dispatchEvent(new Event('masir-sources'));view()}
function view(note){
  var t=get('masir_theme','auto');
  $('sheet').innerHTML='<div class="sht">تنظیمات</div><div class="sl2t">پوسته</div><div class="grp"><div class="seg">'+
   [['light','روشن'],['dark','تاریک'],['auto','مثل گوشی']].map(function(x){return'<button class="opt'+(t==x[0]?' on':'')+'" data-s="theme" data-v="'+x[0]+'">'+x[1]+'</button>'}).join('')+
   '</div></div><div class="sl2t">منابع کاوش</div><div class="grp">'+
   (list.map(function(s,i){return'<div class="rr"><span class="lb">'+esc(s.name)+(s.kind=='json'?' <small>'+TYPES[s.type]+'</small>':'')+'</span><button class="sw2'+(s.on?' on':'')+'" data-s="on" data-v="'+i+'" aria-label="روشن یا خاموش"></button><button class="ic" data-s="del" data-v="'+i+'" aria-label="حذف"><span class="ms">delete</span></button></div>'}).join('')||'<div class="sl2t">منبعی نمانده است.</div>')+
   '<button class="opt" data-s="reset">بازگردانی منابع پیش‌فرض</button>'+
   '</div><div class="sl2t">افزودن کانال تلگرام</div><div class="grp"><input class="sin" id="tgn" dir="ltr" placeholder="@channel یا t.me/channel"><select id="tgt"><option value="maddahi">مداحی</option><option value="dua">دعا</option><option value="nasheed">نشید</option></select><button class="opt on" data-s="tg">افزودن کانال</button><div class="sl2t">فقط کانال عمومی. پیام صوتی و ویدیو پخش می‌شود؛ فایل موسیقی (MP3) نه. تلگرام ممکن است فیلترشکن بخواهد.</div>'+(note?'<div class="sl2t">'+note+'</div>':'')+
   '</div><div class="grp"><details'+(note?' open':'')+'><summary>تنظیمات پیشرفته</summary><div class="sl2t">افزودن منبع (فایل JSON با https)</div><input class="sin" id="sn" placeholder="نام منبع"><input class="sin" id="su" type="url" dir="ltr" placeholder="https://…/list.json"><select id="st">'+
   Object.keys(TYPES).map(function(k){return'<option value="'+k+'">'+TYPES[k]+'</option>'}).join('')+'</select><button class="opt on" data-s="add">افزودن منبع</button>'+
   (note?'<div class="sl2t">'+note+'</div>':'')+
   '<div class="sl2t">توکن کاشوب</div><input class="sin" id="sk" dir="ltr" value="'+esc(get('masir_kashoob',''))+'" placeholder="اختیاری"><button class="opt" data-s="token">ذخیره‌ی توکن</button></details></div>';
}
function open(){view();$('sbg').style.display='flex';setTimeout(function(){$('sheet').classList.add('on')},20)}
$('sheet').addEventListener('click',function(e){
  var b=e.target.closest('[data-s]');if(!b)return;var a=b.dataset.s,v=b.dataset.v;
  if(a=='theme'){put('masir_theme',v);theme();view()}
  else if(a=='on'){list[v].on=!list[v].on;changed()}
  else if(a=='del'){if(confirm('«'+list[v].name+'» حذف شود؟')){list.splice(v,1);changed()}}
  else if(a=='reset'){list=JSON.parse(JSON.stringify(DEF)).concat(list.filter(function(s){return s.id.charAt(0)=='c'}));changed()}
  else if(a=='token'){put('masir_kashoob',$('sk').value.trim());changed()}
  else if(a=='tg'){var m=$('tgn').value.trim().match(/^(?:@|(?:https?:\/\/)?t\.me\/(?:s\/)?)?([A-Za-z][A-Za-z0-9_]{3,31})(?:\/\d*)?$/);
    if(!m){view('نشانی کانال درست نیست. مثال: @channel');return}
    var ty=$('tgt').value;list.push({id:'c'+Date.now(),kind:'tg',name:'تلگرام @'+m[1],channel:m[1],type:ty,on:true});changed();view('کانال اضافه شد.')}
  else if(a=='add'){var n=$('sn').value.trim(),u=$('su').value.trim();
    if(!n||!/^https:\/\/\S+$/.test(u)){view('نام و نشانی https را کامل وارد کنید.');$('sn').value=n;$('su').value=u;return}
    list.push({id:'c'+Date.now(),kind:'json',name:n,url:u,type:$('st').value,on:true});changed()}
});
document.querySelectorAll('#more .top .ic,[data-settings]').forEach(function(b){b.onclick=open});
})();
