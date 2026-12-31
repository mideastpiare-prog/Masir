(function(){
/* نوارهای گوشی با هر صفحه هماهنگ می‌شوند */
var lastBars='';
function hex(c){return'#'+c.match(/\d+/g).slice(0,3).map(function(v){return(256+ +v).toString(16).slice(1)}).join('')}
function bars(){
  var B=window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform()&&Capacitor.Plugins.Bars;
  var sc=document.querySelector('.scr.on');if(!B||!sc)return;
  var id=sc.id,night=document.documentElement.classList.contains('night');
  var o=night?{top:'#111813',bottom:'#111813',darkTop:true,darkBottom:true}:{top:'#F7F2E7',bottom:'#FEFAEF',darkTop:false,darkBottom:false};
  if(id=='daily'){o.top='#1C4A34';o.darkTop=true}
  if(id=='reader'){o.top='#3B5998';o.darkTop=true;var dk=document.getElementById('reader').classList.contains('dk');o.bottom=dk?'#111111':'#DCDEE3';o.darkBottom=dk}
  if(id=='explore')o={top:'#000000',bottom:'#000000',darkTop:true,darkBottom:true};
  if(document.getElementById('boot'))o={top:'#FFFFFF',bottom:'#FFFFFF',darkTop:false,darkBottom:false};
  else if(window.MasirSkin){o.top=MasirSkin.map(o.top);o.bottom=MasirSkin.map(o.bottom);if(o.top[0]!='#')o.top=hex(o.top);if(o.bottom[0]!='#')o.bottom=hex(o.bottom)}
  var k=JSON.stringify(o);if(k!==lastBars){lastBars=k;B.tint(o)}
}
var mo=new MutationObserver(bars);
[].forEach.call(document.querySelectorAll('.scr'),function(x){mo.observe(x,{attributes:true,attributeFilter:['class']})});
mo.observe(document.documentElement,{attributes:true,attributeFilter:['class']});
document.addEventListener('visibilitychange',function(){if(!document.hidden){lastBars='';bars()}});
bars();
var $=function(i){return document.getElementById(i)};
function size(n){var m=n/1048576;return (m>=1024?(m/1024).toFixed(2)+' گیگابایت':m.toFixed(1)+' مگابایت').replace(/\d/g,function(d){return'۰۱۲۳۴۵۶۷۸۹'[d]})}
function show(h){$('sheet').innerHTML='<div class="sht">مصرف اینترنت</div>'+h;$('sbg').style.display='flex';setTimeout(function(){$('sheet').classList.add('on')},20)}
function box(t,w,m){return'<div class="sl2t">'+t+': '+size(w+m)+'</div><div class="grp"><div class="rr"><span class="lb">وای‌فای</span><span>'+size(w)+'</span></div><div class="rr"><span class="lb">اینترنت همراه</span><span>'+size(m)+'</span></div></div>'}
document.querySelector('[data-usage]').onclick=function(){
  var P=window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform()&&Capacitor.Plugins.DataUsage;
  if(!P){show('<div class="sl2t">آمار مصرف فقط در برنامه‌ی اندروید در دسترس است.</div>');return}
  show('<div class="sl2t">در حال محاسبه…</div>');
  P.usage().then(function(r){show(box('امروز',r.dayWifi,r.dayMobile)+box('۷ روز گذشته',r.weekWifi,r.weekMobile)+box('۳۰ روز گذشته',r.monthWifi,r.monthMobile)+'<div class="sl2t">آمار تقریبی اندروید است و ممکن است کمی دیر به‌روز شود. فایل‌هایی که با دکمه‌ی دانلود می‌گیرید در آن حساب نمی‌شوند.</div>')})
   .catch(function(){show('<div class="sl2t">این گوشی آمار مصرف را در اختیار برنامه نگذاشت.</div>')});
};
})();
