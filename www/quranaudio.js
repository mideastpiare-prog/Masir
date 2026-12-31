/* پخش صوتی قرآن: تلاوت و ترجمه‌ی گویا، آیه‌به‌آیه. منبع اصلی everyayah؛ اگر تلاوت باز نشد، نکسو */
(function(){
var R=window.MasirReader;if(!R)return;
var NEXO='prs_live_9e2ebd74294939ae42cdf924d3f315e0485d';
var BASE='https://everyayah.com/data/';
var QARI=[['Parhizgar_48kbps','پرهیزگار'],['Alafasy_64kbps','العفاسی'],['Abdul_Basit_Murattal_64kbps','عبدالباسط'],['Husary_64kbps','حصری'],['Minshawy_Murattal_128kbps','منشاوی']];
var GOYA=[['translations/Fooladvand_Hedayatfar_40Kbps','فولادوند (هدایت‌فر)'],['translations/Makarem_Kabiri_16Kbps','مکارم (کبیری)']];
var MODE=[['a','تلاوت'],['at','تلاوت و ترجمه'],['t','ترجمه']];
var O={q:QARI[0][0],g:GOYA[0][0],m:'a',auto:true};
try{Object.assign(O,JSON.parse(localStorage.getItem('masir_qaudio'))||{})}catch(e){}
function keep(){try{localStorage.setItem('masir_qaudio',JSON.stringify(O))}catch(e){}}
var $=function(i){return document.getElementById(i)};
var C=window.Capacitor,NAT=C&&C.isNativePlatform&&C.isNativePlatform(),P=NAT&&C.Plugins.Player;
var list=[],map={},at=0,cur=null,playing=false,tried={},err='';
var au=P?null:new Audio();

function name(list,k){return(list.filter(function(x){return x[0]==k})[0]||list[0])[1]}
function pad(n){return('00'+n).slice(-3)}
/* فهرست پخش از آیه‌ی i: با پخش خودکار تا پایان سوره، وگرنه فقط همان آیه */
function build(i){
  var s=R.su(i),S=R.sura(s),end=O.auto?S[2]+S[1]:i+1,out=[];map={};
  for(var k=i;k<end;k++){
    var a=k-S[2]+1,f=pad(s+1)+pad(a)+'.mp3',title='سوره '+S[0]+'، آیه '+a.toLocaleString('fa-IR');
    if(O.m!='t')push(BASE+O.q+'/'+f,title,name(QARI,O.q),k,'a');
    if(O.m!='a')push(BASE+O.g+'/'+f,title,'ترجمه‌ی گویا · '+name(GOYA,O.g),k,'t');
  }
  function push(url,title,by,k,kind){out.push({url:url,title:title,by:by});map[url]={i:k,kind:kind}}
  return out;
}
function start(i,from){
  list=build(i);at=from||0;cur=i;err='';playing=true;
  if(P){P.control({loop:false,muted:false});P.play({items:list,index:at})}
  else local();
  paint(true);
}
function local(){au.src=list[at].url;au.play().catch(function(){})}
if(au){
  au.onplaying=function(){playing=true;paint()};au.onpause=function(){if(!au.ended){playing=false;paint()}};
  au.onended=function(){if(at+1<list.length){at++;moved(list[at].url);local()}else ended()};
  au.onerror=function(){failed(list[at]&&list[at].url)};
}
function moved(url){var m=map[url];if(!m)return;var changed=m.i!==cur;cur=m.i;for(var k=0;k<list.length;k++)if(list[k].url==url)at=k;paint(changed)}
/* پایان سوره: با پخش خودکار، سوره‌ی بعد */
function ended(){
  var s=R.su(cur),next=s+1;
  if(O.auto&&next<114){var i=R.sura(next)[2];R.open(i).then(function(){start(i)})}
  else{playing=false;paint()}
}
function failed(url){
  var m=map[url];if(!m)return;
  if(m.kind=='a'&&!tried[url]){tried[url]=1;
    nexo(m.i).then(function(u){
      if(map[url]!==m)return;
      tried[u]=1;
      for(var k=0;k<list.length;k++)if(list[k].url==url){list[k].url=u;map[u]=m;at=k}
      if(P)P.play({items:list,index:at});else local();
    }).catch(stop);return}
  stop();
  function stop(){playing=false;err='پخش نشد؛ اینترنت را بررسی کنید.';paint()}
}
function mp3(o){
  if(typeof o=='string')return/^https?:\/\/\S+\.mp3(\?\S*)?$/i.test(o)?o:null;
  if(o&&typeof o=='object')for(var k in o){var r=mp3(o[k]);if(r)return r}
  return null;
}
function nexo(i){
  var s=R.su(i),url='https://nexoapi.ir/api/v1/books/quran-ayah?ref='+(s+1)+':'+(i-R.sura(s)[2]+1),h={Authorization:'Bearer '+NEXO,Accept:'application/json'};
  var req=NAT&&C.Plugins.CapacitorHttp?C.Plugins.CapacitorHttp.get({url:url,headers:h}).then(function(r){return typeof r.data=='string'?JSON.parse(r.data):r.data})
    :fetch(url,{headers:h}).then(function(r){return r.json()});
  return req.then(function(j){var u=mp3(j);if(!u)throw 0;return u});
}
function toggle(){
  if(playing){playing=false;if(P)P.control({action:'pause'});else au.pause()}
  else if(err){start(cur)}
  else{playing=true;if(P)P.control({action:'resume'});else au.play().catch(function(){})}
  paint();
}
function step(d){var i=cur+d;if(i>=0&&i<6236)R.open(i).then(function(){start(i)})}
function close(){playing=false;if(P)P.control({action:'pause'});else au.pause();cur=null;err='';paint()}

var bar=document.createElement('div');bar.id='qaud';
bar.innerHTML='<div class="qinfo"><b></b><small></small></div><div class="qctl" dir="ltr">'+
  b('opt','tune','تنظیمات پخش')+b('next','skip_next','آیه‌ی بعد')+b('pp','play_arrow','پخش یا توقف')+b('prev','skip_previous','آیه‌ی قبل')+b('x','close','بستن پخش')+'</div>';
function b(k,icon,label){return'<button data-qb="'+k+'" aria-label="'+label+'"><span class="ms">'+icon+'</span></button>'}
$('reader').insertBefore(bar,$('reader').querySelector('.rbot'));
function paint(follow){
  [].forEach.call(document.querySelectorAll('#rbody .qi'),function(q){
    var on=cur!==null&&+q.dataset.i===cur;q.classList.toggle('playing',on);
    var icon=q.querySelector('.qp .ms'),t=on&&playing?'pause':'play_arrow';if(icon&&icon.textContent!=t)icon.textContent=t;
  });
  bar.classList.toggle('on',cur!==null);
  if(cur===null)return;
  var s=R.su(cur),S=R.sura(s),m=list[at];
  bar.querySelector('b').textContent='سوره '+S[0]+'، آیه '+(cur-S[2]+1).toLocaleString('fa-IR');
  bar.querySelector('small').textContent=err||(m?m.by:'');
  bar.querySelector('[data-qb=pp] .ms').textContent=playing?'pause':'play_arrow';
  if(follow&&$('reader').classList.contains('on')){var el=$('rbody').querySelector('.qi[data-i="'+cur+'"]');if(el)el.scrollIntoView({behavior:'smooth',block:'start'})}
}
/* آیه‌ها تکه‌تکه ساخته می‌شوند؛ نشانه‌ی پخش روی تازه‌ها هم می‌نشیند */
new MutationObserver(function(){if(cur!==null)paint()}).observe($('rbody'),{childList:true});

function sheet(){
  function row(t,k,l){return'<div class="sl2t">'+t+'</div><div class="qchips">'+l.map(function(x){return'<button class="'+(O[k]==x[0]?'on':'')+'" data-qk="'+k+'" data-qv="'+x[0]+'">'+x[1]+'</button>'}).join('')+'</div>'}
  $('sheet').innerHTML='<div class="sht">پخش قرآن</div>'+row('چه چیزی پخش شود','m',MODE)+row('قاری','q',QARI)+row('ترجمه‌ی گویا','g',GOYA)+
    '<button class="qauto" data-qk="auto"><span>پخش خودکار آیه‌های بعد</span><span class="sw" aria-checked="'+O.auto+'"><i></i></span></button>';
  $('sbg').style.display='flex';setTimeout(function(){$('sheet').classList.add('on')},20);
}
$('sheet').addEventListener('click',function(e){
  var t=e.target.closest('[data-qk]');if(!t)return;var k=t.dataset.qk;
  O[k]=k=='auto'?!O.auto:t.dataset.qv;keep();sheet();
  if(cur===null)return;
  if(k=='auto'){var url=list[at]&&list[at].url;list=build(cur);for(var n=0;n<list.length;n++)if(list[n].url==url)at=n;if(P)P.queue({items:list})}
  else if(playing)start(cur);
  else{err='';list=build(cur);at=0;if(P)P.play({items:list,index:0}).then(function(){P.control({action:'pause'})});else au.src=list[0].url;paint()}
});
bar.onclick=function(e){
  var t=e.target.closest('[data-qb]');if(!t){R.open(cur);return}
  var k=t.dataset.qb;if(k=='pp')toggle();else if(k=='next')step(1);else if(k=='prev')step(-1);else if(k=='x')close();else sheet();
};
$('rbody').addEventListener('click',function(e){
  var t=e.target.closest('.qp');if(!t)return;var i=+t.closest('.qi').dataset.i;
  if(i===cur&&!err)toggle();else start(i);
});
if(P){
  P.addListener('player',function(s){
    if(cur===null||!s.url)return;
    if(!map[s.url]){cur=null;playing=false;paint();return}
    if(s.event=='time')return;
    if(s.url!==(list[at]&&list[at].url))moved(s.url);
    if(s.event=='error')failed(s.url);
    else if(s.event=='ended')ended();
    else if(s.event=='play'||s.event=='pause'){playing=s.event=='play';paint()}
  });
}
window.MasirQA={owns:function(u){return/everyayah\.com/.test(u)||!!map[u]}};
})();
