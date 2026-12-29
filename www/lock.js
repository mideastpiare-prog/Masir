/* رمز ورود داخل برنامه؛ خود رمز ذخیره نمی‌شود، فقط چکیده‌ی نمک‌دار آن */
(function(){
var C=window.Capacitor,P=C&&C.isNativePlatform&&C.isNativePlatform()&&C.Plugins.Lock;
var row=document.querySelector('[data-lock]');
function get(){try{return JSON.parse(localStorage.getItem('masir_pin'))}catch(e){return null}}
function put(v){if(v)localStorage.setItem('masir_pin',JSON.stringify(v));else localStorage.removeItem('masir_pin');label()}
function label(){row.querySelector('b').textContent=get()?'روشن':'خاموش'}
function hash(pin,salt){var e=new TextEncoder();
  return crypto.subtle.importKey('raw',e.encode(pin),'PBKDF2',false,['deriveBits']).then(function(k){
    return crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:e.encode(salt),iterations:150000},k,256)}).then(function(b){return Array.from(new Uint8Array(b)).join('.')})}
var box=document.createElement('div');
box.style.cssText='position:fixed;inset:0;z-index:9999;display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:24px;background:#f6f0e4;color:#1d2a22;font:700 17px Vazirmatn,sans-serif;text-align:center';
document.body.appendChild(box);
var asking=false,locked=false,left=0;
function btn(t,id,extra){return'<button data-k="'+id+'" style="border:0;border-radius:16px;background:#fffaf0;color:#1f4d36;font:700 17px Vazirmatn,sans-serif;padding:13px;'+(extra||'width:70%')+'">'+t+'</button>'}
function hide(){box.style.display='none';locked=false}
function screen(h,fn){box.innerHTML=h;box.style.display='flex';box.onclick=function(e){var b=e.target.closest('[data-k]');if(b)fn(b.dataset.k)}}
/* صفحه‌کلید رمز */
function keypad(title,o,done){
  var v='',busy=false;
  function draw(note){
    screen('<div>'+title+'</div><div dir="ltr" style="font-size:28px;height:36px;letter-spacing:8px">'+'●'.repeat(v.length)+'</div><div style="font-size:13px;color:#a33;min-height:20px">'+(note||'')+'</div>'+
      '<div dir="ltr" style="display:grid;grid-template-columns:repeat(3,72px);gap:10px">'+['1','2','3','4','5','6','7','8','9','del','0','ok'].map(function(k){return btn(k=='del'?'⌫':k=='ok'?'✓':k,k,'height:60px')}).join('')+'</div>'+
      (o.bio?btn('ورود با اثر انگشت','bio'):'')+(o.forgot?btn('رمز را فراموش کرده‌ام','forgot'):'')+(o.cancel?btn('انصراف','cancel'):''),press);
  }
  function press(k){
    if(busy)return;
    if(k=='cancel')hide();
    else if(k=='bio')o.bio();
    else if(k=='forgot')o.forgot();
    else if(k=='del'){v=v.slice(0,-1);draw()}
    else if(k=='ok'){if(v.length<4){draw('رمز دست‌کم ۴ رقم است.');return}busy=true;done(v,function(note){v='';busy=false;draw(note)})}
    else if(v.length<8){v+=k;draw()}
  }
  draw();
}
function check(o,ok){
  keypad('رمز مسیر را وارد کنید',o,function(pin,again){
    var s=get(),wait=(s.until||0)-Date.now();
    if(wait>0){again('چند ثانیه صبر کنید.');return}
    hash(pin,s.salt).then(function(h){
      if(h===s.hash){s.bad=0;s.until=0;put(s);ok();return}
      s.bad=(s.bad||0)+1;if(s.bad>=5)s.until=Date.now()+30000;put(s);
      again(s.bad>=5?'اشتباه زیاد؛ ۳۰ ثانیه صبر کنید.':'رمز درست نیست.');
    });
  });
}
function create(){
  keypad('رمز تازه (۴ تا ۸ رقم)',{cancel:1},function(a){
    keypad('رمز را دوباره بزنید',{cancel:1},function(b){
      if(a!==b){create();return}
      var salt=Array.from(crypto.getRandomValues(new Uint8Array(16))).join('.'),old=get();
      hash(a,salt).then(function(h){put({salt:salt,hash:h,bio:old?old.bio:false});menu()});
    });
  });
}
function phone(bioOnly){asking=true;return P.unlock({bioOnly:bioOnly}).then(function(r){return r.ok},function(){return false}).then(function(ok){setTimeout(function(){asking=false},500);return ok})}
function lock(){
  var s=get();if(!s)return;locked=true;
  var bio=P&&s.bio?function(){phone(true).then(function(ok){if(ok)hide()})}:null;
  check({bio:bio,forgot:P?function(){phone(false).then(function(ok){if(ok){put(null);hide();alert('رمز برداشته شد. از منو رمز تازه بسازید.')}})}:null},hide);
  if(bio)bio();
}
function menu(){
  var s=get();
  screen('<div>رمز ورود</div>'+btn('تغییر رمز','new')+(P?btn('ورود با اثر انگشت: '+(s.bio?'روشن':'خاموش'),'bio'):'')+btn('حذف رمز','off')+btn('بستن','close'),function(k){
    if(k=='new')create();
    else if(k=='bio'){s.bio=!s.bio;put(s);menu()}
    else if(k=='off'){put(null);hide()}
    else hide();
  });
}
row.onclick=function(){if(get())check({cancel:1},menu);else create()};
document.addEventListener('visibilitychange',function(){
  if(asking)return;
  if(document.hidden){if(!left&&!locked)left=Date.now()}
  else{if(left&&Date.now()-left>60000)lock();left=0}
});
label();lock();
})();
