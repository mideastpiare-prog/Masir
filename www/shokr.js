(function(){
var K='masir_shokr',g=function(i){return document.getElementById(i)},D=[];
try{D=JSON.parse(localStorage.getItem(K))||[]}catch(e){}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function draw(){g('slist').innerHTML=D.map(function(x){return'<div class="dr grp" data-hold="'+x.id+'"><div class="nt" dir="auto"><b>'+esc(x.t)+'</b><small>'+new Intl.DateTimeFormat('fa-IR-u-ca-persian',{day:'numeric',month:'long'}).format(x.id)+'</small></div></div>'}).join('')}
function save(){localStorage.setItem(K,JSON.stringify(D));draw()}
g('sadd').onclick=function(){var t=g('stext').value.trim();if(!t)return;D.unshift({id:Date.now(),t:t});g('stext').value='';save()};
g('slist').addEventListener('click',function(e){var t=e.target.closest('.trash');if(t){D=D.filter(function(x){return x.id!=t.dataset.del});save()}});
draw();
})();
/* نگه داشتن روی مورد: سطل زباله */
(function(){
var timer,x,y;
function stop(){clearTimeout(timer)}
function clear(){document.querySelectorAll('.trash').forEach(function(t){t.remove()})}
document.addEventListener('pointerdown',function(e){
  if(e.target.closest('.trash'))return;clear();
  var r=e.target.closest('[data-hold]');if(!r||e.target.closest('.dk,[data-settle]'))return;
  x=e.clientX;y=e.clientY;timer=setTimeout(function(){var b=document.createElement('button');b.className='trash';b.dataset.del=r.dataset.hold;b.innerHTML='<span class="ms">delete</span>';r.appendChild(b);if(navigator.vibrate)navigator.vibrate(30)},600)});
document.addEventListener('pointermove',function(e){if(Math.abs(e.clientX-x)>10||Math.abs(e.clientY-y)>10)stop()});
['pointerup','pointercancel'].forEach(function(n){document.addEventListener(n,stop)});
document.addEventListener('contextmenu',function(e){if(e.target.closest('[data-hold]'))e.preventDefault()});
})();
