(function(){
var rd=document.getElementById('reader'),was=false;
new MutationObserver(function(){
  var on=rd.classList.contains('on'),B=window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform()&&Capacitor.Plugins.Bars;
  if(on!==was){was=on;if(B)B.reader({on:on})}
}).observe(rd,{attributes:true,attributeFilter:['class']});
var $=function(i){return document.getElementById(i)};
function size(n){var m=n/1048576;return (m>=1024?(m/1024).toFixed(2)+' گیگابایت':m.toFixed(1)+' مگابایت').replace(/\d/g,function(d){return'۰۱۲۳۴۵۶۷۸۹'[d]})}
function show(h){$('sheet').innerHTML='<div class="sht">داده‌ها</div>'+h;$('sbg').style.display='flex';setTimeout(function(){$('sheet').classList.add('on')},20)}
function box(t,w,m){return'<div class="sl2t">'+t+': '+size(w+m)+'</div><div class="grp"><div class="rr"><span class="lb">وای‌فای</span><span>'+size(w)+'</span></div><div class="rr"><span class="lb">اینترنت همراه</span><span>'+size(m)+'</span></div></div>'}
document.querySelector('[data-usage]').onclick=function(){
  var P=window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform()&&Capacitor.Plugins.DataUsage;
  if(!P){show('<div class="sl2t">آمار مصرف فقط در برنامه‌ی اندروید در دسترس است.</div>');return}
  show('<div class="sl2t">در حال محاسبه…</div>');
  P.usage().then(function(r){show(box('امروز',r.dayWifi,r.dayMobile)+box('۷ روز گذشته',r.weekWifi,r.weekMobile)+box('۳۰ روز گذشته',r.monthWifi,r.monthMobile)+'<div class="sl2t">آمار تقریبی اندروید است و ممکن است کمی دیر به‌روز شود. فایل‌هایی که با دکمه‌ی دانلود می‌گیرید در آن حساب نمی‌شوند.</div>')})
   .catch(function(){show('<div class="sl2t">این گوشی آمار مصرف را در اختیار برنامه نگذاشت.</div>')});
};
})();
