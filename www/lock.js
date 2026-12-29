(function(){
var C=window.Capacitor,P=C&&C.isNativePlatform&&C.isNativePlatform()&&C.Plugins.Lock;
var row=document.querySelector('[data-lock]');
if(!P){row.style.display='none';return}
function on(){return localStorage.getItem('masir_lock')!=='0'}
function label(){row.querySelector('b').textContent=on()?'روشن':'خاموش'}
var cover=document.createElement('div'),asking=false,left=0;
cover.style.cssText='position:fixed;inset:0;z-index:9999;display:none;flex-direction:column;align-items:center;justify-content:center;gap:20px;background:#f6f0e4;color:#1d2a22;font:700 18px Vazirmatn,sans-serif';
cover.innerHTML='<span class="ms" style="font-size:64px">lock</span>مسیر قفل است<button class="btn" style="width:60%">باز کردن قفل</button>';
document.body.appendChild(cover);
function ask(){if(asking)return Promise.resolve(false);asking=true;
  return P.unlock().then(function(r){return r.ok},function(){return false}).then(function(ok){setTimeout(function(){asking=false},500);return ok})}
function open(){ask().then(function(ok){if(ok)cover.style.display='none'})}
/* اگر گوشی هیچ قفلی ندارد، کاربر پشت در نمی‌ماند */
function lock(){if(!on())return;cover.style.display='flex';P.available().then(function(r){if(r.ok)open();else cover.style.display='none'})}
cover.querySelector('button').onclick=open;
document.addEventListener('visibilitychange',function(){
  if(asking)return;
  if(document.hidden){if(!left&&cover.style.display=='none')left=Date.now()}
  else{if(left&&Date.now()-left>60000)lock();left=0}
});
row.onclick=function(){P.available().then(function(r){
  if(!r.ok){alert('اول در تنظیمات گوشی قفل صفحه بگذارید.');return}
  ask().then(function(ok){if(ok){localStorage.setItem('masir_lock',on()?'0':'1');label()}})})};
label();lock();
})();
