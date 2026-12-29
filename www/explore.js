(function(){
var $=function(i){return document.getElementById(i)};
var css=`
#explore{overflow:hidden;padding-bottom:8px}
#explore .chips{display:flex;gap:8px;margin-bottom:10px}
.chips button{border:1px solid var(--line);background:var(--card);border-radius:20px;padding:6px 14px;font:500 12px Vazirmatn,sans-serif;color:var(--ink);cursor:pointer}
.chips button.on{background:var(--g);border-color:var(--g);color:#fff}
#explore>#feed{flex:1 1 0;min-height:0;overflow-y:auto;scroll-snap-type:y mandatory;scrollbar-width:none}
.reel{height:100%;scroll-snap-align:start;scroll-snap-stop:always;border-radius:150px 150px 26px 26px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:10px;padding:20px;text-align:center;margin-bottom:10px}
.reel.maddahi{background:linear-gradient(#0f2c20,#1f4d36);color:#f6f0e4}
.reel.dua{background:#f7f1e4;border:1px solid #e1c9a0;color:var(--ink)}
.reel h3{margin:auto 0 0;font:700 30px/1.7 'Aref Ruqaa',serif}
.reel p{margin:0 0 auto;font-size:13px;opacity:.75}
.reel input[type=range]{width:100%;direction:ltr;accent-color:#c9a45c}
.reel .tm{font-size:11px;opacity:.7}
.reel .acts{display:flex;align-items:center;gap:26px}
.reel .acts button{background:none;border:0;color:inherit;font-size:24px;cursor:pointer}
.reel .acts .pp{width:64px;height:64px;border-radius:50%;background:#c9a45c;color:#0f2c20;font-size:30px}
.reel .acts .liked .ms{font-variation-settings:'FILL' 1;color:#c9553a}
.xempty{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;color:var(--mut);line-height:2;padding:0 20px}`;
css+='#xq{width:170px;border:1px solid var(--line);background:var(--card);border-radius:18px;padding:8px 12px;font:13px Vazirmatn,sans-serif}.reel h3{font-size:24px;overflow-wrap:anywhere;max-width:100%}';
css+=`
#explore{padding:0!important;background:#000!important}
#explore>.top{position:absolute;z-index:3;left:16px;right:16px;top:calc(env(safe-area-inset-top,0px) + 8px)}
#explore>.top h2{color:#fff}
#explore>.chips{position:absolute;z-index:3;left:16px;right:16px;top:calc(env(safe-area-inset-top,0px) + 58px)}
#explore .chips button{background:#0006!important;color:#fff!important;border-color:#fff4!important}
#explore .chips button.on{background:#fff!important;color:#000!important}
#explore #xq{background:#fff2;color:#fff;border-color:#fff3}
#explore>#feed{background:#000}
#explore .reel{position:relative;border:0;border-radius:0;margin:0;padding:120px 70px 90px;justify-content:center;background:#000!important;color:#fff!important}
#explore .reel h3{margin:0}
#explore .reel p{display:none}
#explore .reel .side{position:absolute;left:10px;bottom:92px;display:flex;flex-direction:column;gap:18px}
#explore .side button{background:none;border:0;color:#fff;font:11px Vazirmatn,sans-serif;cursor:pointer}
#explore .side .ms{display:block;font-size:30px}
#explore .side .liked .ms{font-variation-settings:'FILL' 1;color:#ff4d5e}
#explore .who{position:absolute;right:14px;left:70px;bottom:28px;display:flex;align-items:center;gap:8px;font-weight:700;font-size:14px;text-align:right}
#explore .who i{flex:0 0 32px;height:32px;border-radius:50%;background:#3a3a3c;display:flex;align-items:center;justify-content:center;font-style:normal}
#explore .who span{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
#explore .pp{background:#0008;border:0;border-radius:50%;width:72px;height:72px;color:#fff;cursor:pointer}
#explore .pp .ms{font-size:40px}
#explore .reel.playing .pp{opacity:0}
#explore .reel input[type=range]{position:absolute;bottom:0;left:0;width:100%;height:14px;margin:0;accent-color:#fff}
#explore .tm{position:absolute;bottom:14px;left:12px}
#explore .xempty{color:#ccc}
#app.black #tabs{background:#000!important;border-color:#000!important;box-shadow:none}
#app.black #tabs button{color:#999!important;background:none}
#app.black #tabs button.on{color:#fff!important}`;
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var feed=$('feed'),au=new Audio(),nx=new Audio(),ni=null,muted=false,list=[],cur=null,filter='maddahi',likes={},states={},busy=false,done=false,gen=0,query='';
try{likes=JSON.parse(localStorage.getItem('masir_likes')||'{}')}catch(e){}
function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function mm(s){s=Math.floor(s||0);return F(Math.floor(s/60)+':'+('0'+s%60).slice(-2))}
function ms(n){return'<span class="ms">'+n+'</span>'}
function J(u){var c=new AbortController(),t=setTimeout(function(){c.abort()},20000);return fetch(u,{signal:c.signal}).then(function(r){if(!r.ok)throw 0;return r.json()}).finally(function(){clearTimeout(t)})}
var IA='https://archive.org/';
function find(t,st){
  var base=t=='dua'?'(title:(دعا) OR title:(زیارت) OR title:(مناجات))':'(title:(مداحی) OR title:(نوحه) OR title:(روضه) OR subject:(مداحی))';
  var q='mediatype:audio AND '+base+(query?' AND ('+query+')':'');
  return J(IA+'advancedsearch.php?q='+encodeURIComponent(q)+'&fl[]=identifier&fl[]=title&fl[]=creator&sort[]=downloads+desc&rows=30&output=json&page='+st.page).then(function(x){st.page++;return x.response.docs});
}
function tracks(d,type){
  return J(IA+'metadata/'+encodeURIComponent(d.identifier)).then(function(m){
    return(m.files||[]).filter(function(f){return /\.mp3$/i.test(f.name)&&f.private!='true'}).slice(0,5).map(function(f){
      return{id:d.identifier+'/'+f.name,type:type,title:f.title||f.name.split('/').pop().replace(/\.mp3$/i,''),by:[].concat(f.creator||d.creator||d.title||'').join('، '),src:IA+'download/'+encodeURIComponent(d.identifier)+'/'+f.name.split('/').map(encodeURIComponent).join('/')}});
  }).catch(function(){return[]});
}
var NAS=null;
function nasheed(st){
  return(NAS?Promise.resolve(NAS):J('https://iamaanahmad.github.io/NasheedCollection/audio_catalog.json').then(function(x){
    return NAS=x.files.map(function(f){return{id:'n'+f.id,type:'nasheed',title:f.title,by:f.artist=='Unknown'?'':f.artist,src:f.urls.github_pages}})})).then(function(a){
    var q=query.toLowerCase(),m=a.filter(function(r){return(r.title+' '+r.by).toLowerCase().indexOf(q)>-1});
    var p=m.slice((st.page-1)*15,st.page*15);if(st.page*15>=m.length)st.done=true;st.page++;return p});
}
/* شکل دقیق پاسخ کاشوب آزمایش نشده؛ کلیدهای رایج جست‌وجو می‌شوند */
function deep(o,re){
  if(typeof o=='string')return re.test(o)?o:null;
  if(o&&typeof o=='object')for(var k in o){var v=deep(o[k],re);if(v)return v}
  return null;
}
function rows(o){
  if(Array.isArray(o)&&o.length&&o[0]&&o[0].id!=null)return o;
  if(o&&typeof o=='object')for(var k in o){var v=rows(o[k]);if(v)return v}
  return null;
}
var MP3=/^https?:\/\/\S+\.(mp3|m4a)(\?\S*)?$/i;
function kashoob(p){return J('https://api.majidapi.ir/kashoob?'+p+'&token='+encodeURIComponent(MasirSources.token()))}
function noheh(st){
  return kashoob((query?'action=search&s='+encodeURIComponent(query):'action=newest')+'&page='+st.page).then(function(x){
    var a=rows(x);st.page++;
    if(!a){if(st.page==2)throw 0;st.done=true;return[]}
    return Promise.all(a.slice(0,12).map(function(d){
      var src=deep(d,MP3);
      return(src?Promise.resolve(src):kashoob('action=details&id='+encodeURIComponent(d.id)).then(function(y){return deep(y,MP3)})).then(function(u){
        var who=d.person||d.singer||d.artist||'';
        return u?{id:'k'+d.id,type:'maddahi',title:d.title||d.name||'مداحی',by:who.name||who.title||(typeof who=='string'?who:''),src:u}:null}).catch(function(){return null});
    })).then(function(r){r=r.filter(Boolean);if(!r.length)st.done=true;return r});
  });
}
function custom(src,st){
  return J(src.url).then(function(x){
    st.done=true;var q=query.toLowerCase();
    return(Array.isArray(x)?x:[]).filter(function(r){return r&&/^https:/.test(r.src)&&(r.type||src.type)==filter&&(String(r.title)+' '+(r.by||'')).toLowerCase().indexOf(q)>-1})
      .map(function(r){return{id:src.id+':'+(r.id||r.src),type:filter,title:r.title,by:r.by||'',src:r.src}});
  });
}
function archive(st){
  return(st.queue.length?Promise.resolve():find(filter,st).then(function(d){st.queue=d;if(!d.length)st.done=true})).then(function(){
    var t=filter;return Promise.all(st.queue.splice(0,list.length?4:1).map(function(d){return tracks(d,t)}))}).then(function(a){return[].concat.apply([],a)});
}
function fetchMore(){
  var act=MasirSources.active(filter);
  if(!act.length){done=true;return Promise.resolve([])}
  var failed=0,live=[];
  return Promise.all(act.map(function(src){
    var st=states[src.id]||(states[src.id]={page:1,queue:[],done:false});
    if(st.done)return[];
    live.push(st);
    var p=src.kind=='ia'?archive(st):src.kind=='nasheed'?nasheed(st):src.kind=='kashoob'?noheh(st):custom(src,st);
    var g=gen;return p.then(function(x){if(g!=gen)return 0;add(x);if(x.length)auto();return x.length}).catch(function(){failed++;return 0});
  })).then(function(a){
    var n=a.reduce(function(t,v){return t+(v.length||v||0)},0);
    if(live.length&&failed==live.length&&!n)throw 0;
    done=act.every(function(x){return states[x.id].done});
    return n;
  });
}
function html(r,i){var who=r.by||'مسیر';return'<article class="reel" data-x="'+i+'"><h3>'+esc(r.title)+'</h3><button class="pp" data-a="play" aria-label="پخش">'+ms('play_arrow')+'</button><div class="side"><button data-a="like" class="'+(likes[r.id]?'liked':'')+'">'+ms('favorite')+'پسند</button><button data-a="mute">'+ms(muted?'volume_off':'volume_up')+'صدا</button><button data-a="dl">'+ms('download')+'دانلود</button></div><div class="who" dir="rtl"><i>'+esc(who.charAt(0))+'</i><span>'+esc(who)+'</span></div><span class="tm"></span><input type="range" min="0" max="1000" value="0" aria-label="جایگاه پخش"></article>'}
function note(t){var c=feed.querySelectorAll('.tm');c.forEach(function(x){x.textContent=t})}
function download(r){
  var name=(String(r.title).replace(/[\\/:*?"<>|#%\n]+/g,' ').trim().slice(0,60)||'masir')+'.mp3';
  var P=window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform()&&Capacitor.Plugins.Downloader;
  if(P){P.save({url:r.src,name:name}).then(function(){note('دانلود شروع شد (پیشرفت در اعلان‌ها)')}).catch(function(){note('دانلود انجام نشد')});return}
  var a=document.createElement('a');a.href=r.src;a.download=name;a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove();
}
function msg(t,retry){feed.innerHTML='<div class="xempty">'+ms(retry?'wifi_off':'headphones')+t+(retry?'<button class="btn" data-retry>تلاش دوباره</button>':'')+'</div>'}
function add(items){
  if(!list.length&&items.length)feed.innerHTML='';
  items.forEach(function(r){list.push(r);feed.insertAdjacentHTML('beforeend',html(r,list.length-1))});
}
function more(){
  if(busy||done||filter=='liked')return;
  busy=true;var g=gen;
  fetchMore().then(function(x){
    if(g!=gen)return;busy=false;
    if(!list.length){if(done)msg(MasirSources.active(filter).length?'چیزی پیدا نشد. عبارت دیگری جست‌وجو کنید.':'برای این بخش منبعی روشن نیست. از تنظیمات یک منبع اضافه کنید.');else more()}
  }).catch(function(){if(g!=gen)return;busy=false;if(!list.length)msg('اتصال به کتابخانه برقرار نشد. اینترنت را بررسی کنید.',true)});
}
function draw(){
  stop(au);stop(nx);ni=null;cur=null;list=[];states={};busy=done=false;gen++;feed.scrollTop=0;
  if(filter=='liked'){add(Object.keys(likes).map(function(k){return likes[k]}).filter(function(r){return r.src}));auto();if(!list.length)msg('هنوز صوتی را نپسندیده‌اید.');return}
  msg('در حال دریافت از کتابخانه…');more();
}
function card(){return cur===null?null:feed.querySelector('[data-x="'+cur+'"]')}
function icon(){var c=card();if(c)c.querySelector('.pp').innerHTML=ms(au.paused?'play_arrow':'pause')}
function stop(a){a.pause();if(a.getAttribute('src')){a.removeAttribute('src');a.load()}}
function prepare(){var i=cur+1;if(cur===null||!list[i]||ni===i)return;stop(nx);ni=i;nx.preload='auto';nx.src=list[i].src}
function load(i){
  if(i===cur)return;
  stop(au);icon();var c=card();if(c)c.classList.remove('playing');cur=i;
  if(ni===i){var t=au;au=nx;nx=t;ni=null}else{stop(nx);ni=null;au.preload='auto';au.src=list[i].src}
  bind();au.muted=muted;
  if(i>list.length-4)more();
}
function play(){au.play().catch(function(){icon()})}
function auto(){if(cur===null&&list.length&&$('explore').classList.contains('on')){load(0);play()}}
function bind(){
  nx.onplay=nx.onpause=nx.onplaying=nx.onwaiting=nx.ontimeupdate=nx.onerror=nx.onended=null;
  au.onplay=au.onpause=function(){icon();var c=card();if(c)c.classList.toggle('playing',!au.paused)};
  au.onwaiting=function(){var c=card();if(c)c.querySelector('.tm').textContent='در حال بارگذاری…'};
  au.onplaying=function(){var c=card();if(c)c.querySelector('.tm').textContent='';prepare()};
  au.ontimeupdate=function(){var c=card();if(!c||!au.duration)return;c.querySelector('input').value=au.currentTime/au.duration*1000;c.querySelector('.tm').textContent=mm(au.currentTime)+' / '+mm(au.duration)};
  au.onerror=function(){var c=card();if(c)c.querySelector('.tm').textContent='این صوت پخش نشد. فایل یا اینترنت را بررسی کنید.'};
  au.onended=function(){var n=feed.querySelector('[data-x="'+(cur+1)+'"]');if(n)n.scrollIntoView({behavior:'smooth'});else icon()};
}
var tm;
feed.onscroll=function(){clearTimeout(tm);tm=setTimeout(function(){var i=Math.round(feed.scrollTop/feed.clientHeight);if(list[i]&&i!==cur&&$('explore').classList.contains('on')){load(i);play()}},80)};
feed.oninput=function(e){var c=e.target.closest('.reel');if(+c.dataset.x===cur&&au.duration)au.currentTime=e.target.value/1000*au.duration};
feed.onclick=function(e){
  if(e.target.closest('[data-retry]')){draw();return}
  var b=e.target.closest('[data-a]');if(!b)return;
  var i=+b.closest('.reel').dataset.x,r=list[i];
  if(b.dataset.a=='play'){if(i===cur&&!au.paused)au.pause();else{load(i);play()}}
  else if(b.dataset.a=='dl')download(r);
  else if(b.dataset.a=='mute'){muted=!muted;au.muted=muted;feed.querySelectorAll('[data-a=mute] .ms').forEach(function(x){x.textContent=muted?'volume_off':'volume_up'})}
  else{if(likes[r.id])delete likes[r.id];else likes[r.id]=r;b.classList.toggle('liked');try{localStorage.setItem('masir_likes',JSON.stringify(likes))}catch(x){}}
};
$('chips').onclick=function(e){var b=e.target.closest('button');if(!b)return;filter=b.dataset.f;this.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x==b)});draw()};
$('xform').onsubmit=function(e){e.preventDefault();query=$('xq').value.replace(/[^\p{L}\p{M}\p{N} \u200c]/gu,' ').trim();$('xq').blur();if(filter=='liked')$('chips').querySelector('button').click();else draw()};
var started=false;
document.addEventListener('masir-sources',function(){if(started)draw()});
function watch(){var on=$('explore').classList.contains('on');$('app').classList.toggle('black',on);if(!on){au.pause();stop(nx);ni=null}else if(!started){started=true;draw()}}
new MutationObserver(watch).observe($('explore'),{attributes:true,attributeFilter:['class']});
watch();
})();
