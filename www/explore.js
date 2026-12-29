(function(){
var $=function(i){return document.getElementById(i)};
var css=`
#explore{overflow:hidden;padding:0!important;background:#000!important;position:relative}
#explore>.top{display:none}
#explore>#feed{flex:1 1 0;min-height:0;overflow-y:auto;scroll-snap-type:y mandatory;scrollbar-width:none;background:#000}
#explore .reel{position:relative;height:100%;scroll-snap-align:start;scroll-snap-stop:always;overflow:hidden;background:#121212;color:#fff}
#explore .cv{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
#explore .cv>.ms{font-size:96px;color:#444}
#explore .cv img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
#explore .shade{position:absolute;left:0;right:0;bottom:0;height:320px;background:linear-gradient(transparent,#0000008c)}
#explore .reel.loading .cv:after{content:'';position:absolute;inset:0;background:linear-gradient(transparent,#ffffff1a,transparent);animation:shim 1.4s linear infinite}
@keyframes shim{from{transform:translateY(-70%)}to{transform:translateY(100%)}}
#explore .pp{position:absolute;inset:0;width:100%;background:none;border:0;color:#fff;cursor:pointer}
#explore .pp .ms{font-size:48px;width:72px;height:72px;line-height:72px;border-radius:50%;background:#00000059;font-variation-settings:'FILL' 1}
#explore .reel.playing .pp .ms,#explore .reel.loading .pp .ms{opacity:0}
#explore .side{position:absolute;left:6px;bottom:92px;display:flex;flex-direction:column;align-items:center;gap:16px}
#explore .side button{width:56px;padding:0;background:none;border:0;color:#fff;font:11px Vazirmatn,sans-serif;cursor:pointer;text-shadow:0 1px 3px #0008}
#explore .side .ms{display:block;font-size:30px;font-variation-settings:'FILL' 1}
#explore .side [data-a=like] .ms{font-variation-settings:'FILL' 0}
#explore .side .liked .ms{font-variation-settings:'FILL' 1}
#explore .who{position:absolute;right:14px;left:70px;bottom:20px;display:flex;align-items:center;gap:8px;text-align:right}
#explore .who i{flex:0 0 32px;height:32px;border-radius:50%;background:#3a3a3c;display:flex;align-items:center;justify-content:center;font-style:normal;font-weight:700;font-size:14px}
#explore .who span{min-width:0;font-weight:700;font-size:14px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
#explore .tm{position:absolute;left:70px;right:14px;bottom:62px;font-size:12px;text-align:right;direction:rtl}
#explore .reel input[type=range]{position:absolute;bottom:0;left:0;width:100%;height:16px;margin:0;-webkit-appearance:none;appearance:none;background:none;direction:ltr}
#explore input[type=range]::-webkit-slider-runnable-track{height:16px;background:linear-gradient(90deg,#fff var(--p,0%),#fff4 var(--p,0%)) bottom/100% 2px no-repeat}
#explore input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:1px;height:16px;opacity:0}
#explore .side button.on{color:#ffd35a}
#mini{display:none;align-items:center;gap:8px;background:#1c1c1e;color:#fff;padding:6px 10px;font:700 13px Vazirmatn,sans-serif;cursor:pointer}
#mini.on{display:flex}
#mini>span{flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
#mini button{border:0;background:none;color:#fff;cursor:pointer;padding:4px}
.xempty{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;color:#ccc;line-height:2;padding:0 32px}
#xbar{position:absolute;z-index:4;left:0;right:0;top:env(safe-area-inset-top,0px);height:0;direction:ltr}
#xbar button{position:absolute;width:40px;height:40px;padding:0;border:0;border-radius:50%;background:none;color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center}
#xbar svg{width:24px;height:24px;fill:currentColor}
#xbar [data-t=more]{left:6px;top:12px}
#xbar [data-t=filter]{left:48px;top:12px}
#xbar [data-t=down]{right:12px;top:14px;background:#ffffff29}
#xbar [data-t=down] svg{width:28px;height:28px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
#xdlg{position:absolute;z-index:6;inset:0;display:none;align-items:center;justify-content:center;background:#0009;padding:28px}
#explore.filters #xdlg{display:flex}
#xdlg .box{width:100%;background:#2b2b2e;color:#fff;border-radius:28px;padding:22px}
#xdlg h3{margin:0 0 12px;font:700 20px Vazirmatn,sans-serif}
#xq{width:100%;box-sizing:border-box;border:0;background:#ffffff14;color:#fff;border-radius:23px;height:46px;padding:0 18px;font:14px Vazirmatn,sans-serif}
#xdlg .chips{display:flex;flex-direction:column;margin:8px 0}
#xdlg .chips button{display:flex;justify-content:space-between;align-items:center;border:0;background:none;color:#fff;padding:13px 4px;font:14px Vazirmatn,sans-serif;text-align:right;cursor:pointer}
#xdlg .chips button:after{content:'';width:16px;height:16px;border-radius:50%;border:2px solid #999}
#xdlg .chips button.on:after{border:6px solid #fff;width:8px;height:8px}
#xdlg .x{border:0;background:none;color:#fff;font:700 14px Vazirmatn,sans-serif;float:left;padding:6px;cursor:pointer}
.tabs .nv{display:none}
#app.black{background:#000}
#app.black #tabs{margin:0;padding:8px 22px calc(env(safe-area-inset-bottom,0px) + 14px);background:#000!important;border:0;box-shadow:none;position:relative;gap:2px;isolation:isolate}
#app.black #tabs:before{content:'';position:absolute;z-index:-1;left:22px;right:22px;top:8px;bottom:calc(env(safe-area-inset-bottom,0px) + 14px);border-radius:99px;background:#1c1c1e;border:1px solid #ffffff1f}
#app.black #tabs button{margin:5px 0;padding:6px 0;gap:2px;border-radius:99px;font:400 10.5px Vazirmatn,sans-serif;color:#b0b0b0!important;background:none}
#app.black #tabs button:first-child{margin-inline-start:5px}
#app.black #tabs button:last-child{margin-inline-end:5px}
#app.black #tabs button.on{color:#fff!important;background:#ffffff24;font-weight:700}
#app.black #tabs .ms{display:none}
#app.black #tabs .nv{display:block;width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
#app.black #tabs button.on .nv{transform:scale(1.12)}`;
/* آیکون‌های ناوبری: همان رسم‌های نوا */
var NV={home:['M5 10.6 12 4.7l7 5.9V18a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 5 18z','M10 20.5v-3.7a2 2 0 0 1 4 0v3.7'],
daily:['M11 5l1.9 5.1L18 12l-5.1 1.9L11 19l-1.9-5.1L4 12l5.1-1.9z','M18.5 3.5v3.5M16.75 5.25h3.5'],
quran:['M10 3.5h4A5 5 0 0 1 19 8.5v7a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5v-7a5 5 0 0 1 5-5z','M9 10.5h6M9 14.5h3.5'],
explore:['M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17z','M15.6 8.4l-2 5.2-5.2 2 2-5.2z'],
more:['M5 7h14M5 12h14M5 17h14']};
document.querySelectorAll('#tabs button').forEach(function(b){var p=NV[b.dataset.go];if(p)b.insertAdjacentHTML('afterbegin','<svg class="nv" viewBox="0 0 24 24">'+p.map(function(d){return'<path d="'+d+'"/>'}).join('')+'</svg>')});
function sv(d){return'<svg viewBox="0 0 24 24"><path d="'+d+'"/></svg>'}
var bar=document.createElement('div');bar.id='xbar';
bar.innerHTML='<button data-t="more" aria-label="تنظیمات">'+sv('M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z')+'</button><button data-t="filter" aria-label="دسته‌ها و جست‌وجو">'+sv('M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z')+'</button><button data-t="down" aria-label="بازگشت به خانه">'+sv('M7 9.5l5 5 5-5')+'</button>';
$('explore').appendChild(bar);
var dlg=document.createElement('div');dlg.id='xdlg';dlg.innerHTML='<div class="box"><h3>دسته‌ها</h3></div>';
dlg.firstChild.appendChild($('xform'));dlg.firstChild.appendChild($('chips'));
dlg.firstChild.insertAdjacentHTML('beforeend','<button class="x">بستن</button>');
$('explore').appendChild(dlg);
function shut(){$('explore').classList.remove('filters')}
dlg.onclick=function(e){if(e.target===dlg||e.target.closest('.x'))shut()};
var back=window.goBack;window.goBack=function(){if($('explore').classList.contains('on')&&$('explore').classList.contains('filters')){shut();return true}return back()};
bar.onclick=function(e){var b=e.target.closest('button');if(!b)return;var t=b.dataset.t;
  if(t=='filter')$('explore').classList.add('filters');
  else if(t=='down')document.querySelector('#tabs button').click();
  else document.querySelector('[data-settings]').click()};
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var feed=$('feed'),au=new Audio(),nx=new Audio(),ni=null,muted=false,loop=false,list=[],cur=null,filter='maddahi',likes={},states={},busy=false,done=false,gen=0,query='';
try{likes=JSON.parse(localStorage.getItem('masir_likes')||'{}')}catch(e){}
function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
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
    var art=(m.files||[]).filter(function(f){return /\.(jpe?g|png)$/i.test(f.name)&&!/thumb|spectrogram|waveform/i.test(f.name)})[0];
    var img=art?IA+'download/'+encodeURIComponent(d.identifier)+'/'+art.name.split('/').map(encodeURIComponent).join('/'):IA+'services/img/'+encodeURIComponent(d.identifier);
    return(m.files||[]).filter(function(f){return /\.mp3$/i.test(f.name)&&f.private!='true'}).slice(0,5).map(function(f){
      return{img:img,id:d.identifier+'/'+f.name,type:type,title:f.title||f.name.split('/').pop().replace(/\.mp3$/i,''),by:[].concat(f.creator||d.creator||d.title||'').join('، '),src:IA+'download/'+encodeURIComponent(d.identifier)+'/'+f.name.split('/').map(encodeURIComponent).join('/')}});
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
        return u?{img:deep(d,/^https:\/\/\S+\.(jpe?g|png|webp)(\?\S*)?$/i),id:'k'+d.id,type:'maddahi',title:d.title||d.name||'مداحی',by:who.name||who.title||(typeof who=='string'?who:''),src:u}:null}).catch(function(){return null});
    })).then(function(r){r=r.filter(Boolean);if(!r.length)st.done=true;return r});
  });
}
function custom(src,st){
  return J(src.url).then(function(x){
    st.done=true;var q=query.toLowerCase();
    return(Array.isArray(x)?x:[]).filter(function(r){return r&&/^https:/.test(r.src)&&(r.type||src.type)==filter&&(String(r.title)+' '+(r.by||'')).toLowerCase().indexOf(q)>-1})
      .map(function(r){return{img:r.img,id:src.id+':'+(r.id||r.src),type:filter,title:r.title,by:r.by||'',src:r.src}});
  });
}
function archive(st){
  return(st.queue.length?Promise.resolve():find(filter,st).then(function(d){st.queue=d;if(!d.length)st.done=true})).then(function(){
    var t=filter;return Promise.all(st.queue.splice(0,list.length?4:1).map(function(d){return tracks(d,t)}))}).then(function(a){return[].concat.apply([],a)});
}
/* کانال عمومی تلگرام از صفحه‌ی t.me/s خوانده می‌شود */
function page(u){
  var H=plugin('CapacitorHttp');
  if(H)return H.get({url:u,responseType:'text',connectTimeout:20000,readTimeout:20000}).then(function(r){if(r.status!=200)throw 0;return r.data});
  return fetch(u).then(function(r){if(!r.ok)throw 0;return r.text()});
}
function telegram(src,st){
  return page('https://t.me/s/'+src.channel+(st.before?'?before='+st.before:'')).then(function(h){
    var d=new DOMParser().parseFromString(h,'text/html'),out=[],min=0,q=query.toLowerCase();
    d.querySelectorAll('.tgme_widget_message[data-post]').forEach(function(p){
      var post=p.getAttribute('data-post'),n=+post.split('/')[1];if(n&&(!min||n<min))min=n;
      var a=p.querySelector('audio[src]'),v=p.querySelector('video[src]'),m=a||v;
      if(!m||!/^https:/.test(m.getAttribute('src')))return;
      var t=p.querySelector('.tgme_widget_message_text:not(.js-message_reply_text)'),text='';
      if(t){t.querySelectorAll('br').forEach(function(x){x.replaceWith('\n')});text=t.textContent.trim()}
      if(q&&text.toLowerCase().indexOf(q)<0)return;
      var th=p.querySelector('.tgme_widget_message_video_thumb'),img=th&&(th.getAttribute('style')||'').match(/url\(['"]?(https:[^'")]+)/);
      out.push({id:'tg'+post,type:src.type,title:text.split('\n')[0].slice(0,80)||(a?'پیام صوتی':'ویدیو'),by:'@'+src.channel,src:m.getAttribute('src'),img:img?img[1]:null,ext:a?'ogg':'mp4'});
    });
    if(!min||min<=1||min==st.before)st.done=true;st.before=min;
    return out.reverse();
  });
}
function fetchMore(){
  var act=MasirSources.active(filter);
  if(!act.length){done=true;return Promise.resolve([])}
  var failed=0,live=[];
  return Promise.all(act.map(function(src){
    var st=states[src.id]||(states[src.id]={page:1,queue:[],done:false});
    if(st.done)return[];
    live.push(st);
    var p=src.kind=='ia'?archive(st):src.kind=='nasheed'?nasheed(st):src.kind=='kashoob'?noheh(st):src.kind=='tg'?telegram(src,st):custom(src,st);
    var g=gen;return p.then(function(x){if(g!=gen)return 0;add(x);if(x.length)auto();return x.length}).catch(function(){failed++;return 0});
  })).then(function(a){
    var n=a.reduce(function(t,v){return t+(v.length||v||0)},0);
    if(live.length&&failed==live.length&&!n)throw 0;
    done=act.every(function(x){return states[x.id].done});
    return n;
  });
}
function cover(r){var u=r.img||(r.src.indexOf(IA+'download/')===0?IA+'services/img/'+r.src.split('/')[4]:'');u=/^https:/.test(u)?esc(u):'';
  return'<div class="cv">'+ms('music_note')+(u?'<img loading="lazy" alt="" src="'+u+'" onerror="this.remove()">':'')+'</div>'}
function html(r,i){var who=r.by||'مسیر';return'<article class="reel" data-x="'+i+'">'+cover(r)+'<div class="shade"></div><button class="pp" data-a="play" aria-label="پخش">'+ms('play_arrow')+'</button><div class="side"><button data-a="like" class="'+(likes[r.id]?'liked':'')+'">'+ms('bookmark')+'ذخیره</button><button data-a="share">'+ms('share')+'هم‌رسانی</button><button data-a="mute">'+ms(muted?'volume_off':'volume_up')+'صدا</button><button data-a="loop" class="'+(loop?'on':'')+'">'+ms(loop?'repeat_one':'repeat')+'تکرار</button><button data-a="dl">'+ms('download')+'دانلود</button></div><div class="who" dir="rtl"><i>'+esc(who.charAt(0))+'</i><span>'+esc(r.title)+(r.by?' · '+esc(r.by):'')+'</span></div><span class="tm"></span><input type="range" min="0" max="1000" value="0" aria-label="جایگاه پخش"></article>'}
function share(r){
  if(navigator.share){navigator.share({title:r.title,url:r.src}).catch(function(){});return}
  if(navigator.clipboard)navigator.clipboard.writeText(r.src).then(function(){note('پیوند صوت کپی شد')}).catch(function(){note('کپی پیوند انجام نشد')});
}
function note(t){var c=feed.querySelectorAll('.tm');c.forEach(function(x){x.textContent=t})}
function download(r){
  var name=(String(r.title).replace(/[\\/:*?"<>|#%\n]+/g,' ').trim().slice(0,60)||'masir')+'.'+(r.ext||'mp3');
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
  if(filter=='liked'){add(Object.keys(likes).reverse().map(function(k){return likes[k]}).filter(function(r){return r.src}));auto();if(!list.length)msg('هنوز صوتی را ذخیره نکرده‌اید.');return}
  msg('در حال دریافت از کتابخانه…');more();
}
function plugin(n){return window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform()&&Capacitor.Plugins[n]}
function keep(){try{localStorage.setItem('masir_likes',JSON.stringify(likes))}catch(x){}}
function source(r){var f=likes[r.id]&&likes[r.id].file;return f&&plugin('Offline')?Capacitor.convertFileSrc(f):r.src}
function favorite(r,b){
  var O=plugin('Offline');
  if(likes[r.id]){delete likes[r.id];keep();b.classList.remove('liked');if(O)O.remove({id:r.id}).catch(function(){});return}
  var item={ext:r.ext,img:r.img,id:r.id,type:r.type,title:r.title,by:r.by,src:r.src};
  likes[r.id]=item;keep();b.classList.add('liked');
  if(!O){note('به ذخیره‌شده‌ها رفت');return}
  note('در حال ذخیره برای پخش آفلاین…');
  O.save({id:r.id,url:r.src}).then(function(x){
    if(!likes[r.id]){O.remove({id:r.id});return}
    likes[r.id].file=x.path;
    var old=x.removed||[];Object.keys(likes).forEach(function(k){if(old.indexOf(likes[k].file)>-1)delete likes[k]});
    keep();note(old.length?'ذخیره شد؛ قدیمی‌ترها برای جا باز کردن حذف شدند':'ذخیره شد؛ بدون اینترنت هم پخش می‌شود');
  }).catch(function(){note('به فهرست رفت، ولی فایل برای آفلاین ذخیره نشد')});
}
var mp=document.createElement('div');mp.id='mini';
mp.innerHTML='<button data-m="play" aria-label="پخش یا توقف"><span class="ms">pause</span></button><span></span><button data-m="close" aria-label="بستن پخش"><span class="ms">close</span></button>';
$('app').insertBefore(mp,$('tabs'));
var closed=true;
function mini(){
  if(!au.paused)closed=false;
  mp.classList.toggle('on',!closed&&cur!==null&&!$('explore').classList.contains('on'));
  if(cur!==null)mp.querySelector('span:not(.ms)').textContent=list[cur].title;
  mp.querySelector('.ms').textContent=au.paused?'play_arrow':'pause';
}
mp.onclick=function(e){var b=e.target.closest('button');if(!b){document.querySelector('#tabs [data-go=explore]').click();return}
  if(b.dataset.m=='play'){if(au.paused)play();else au.pause()}else{closed=true;au.pause();mini()}};
function card(){return cur===null?null:feed.querySelector('[data-x="'+cur+'"]')}
function icon(){var c=card();if(c)c.querySelector('.pp').innerHTML=ms(au.paused?'play_arrow':'pause')}
function stop(a){a.pause();if(a===au){closed=true}if(a.getAttribute('src')){a.removeAttribute('src');a.load()}}
function prepare(){var i=cur+1;if(cur===null||!list[i]||ni===i)return;stop(nx);ni=i;nx.preload='auto';nx.src=source(list[i])}
function load(i){
  if(i===cur)return;
  stop(au);icon();var c=card();if(c)c.classList.remove('playing');cur=i;
  if(ni===i){var t=au;au=nx;nx=t;ni=null}else{stop(nx);ni=null;au.preload='auto';au.src=source(list[i])}
  bind();au.muted=muted;au.loop=loop;nx.loop=false;
  if(i>list.length-4)more();
}
function play(){au.play().catch(function(){icon()})}
function auto(){if(cur===null&&list.length&&$('explore').classList.contains('on')){load(0);play()}}
function bind(){
  nx.onplay=nx.onpause=nx.onplaying=nx.onwaiting=nx.ontimeupdate=nx.onerror=nx.onended=null;
  au.onplay=au.onpause=function(){icon();mini();var c=card();if(c)c.classList.toggle('playing',!au.paused)};
  au.onwaiting=function(){var c=card();if(c)c.classList.add('loading')};
  au.onplaying=function(){var c=card();if(c){c.classList.remove('loading');c.querySelector('.tm').textContent=''}prepare()};
  au.ontimeupdate=function(){var c=card();if(!c||!au.duration)return;c.querySelector('input').value=au.currentTime/au.duration*1000;c.querySelector('input').style.setProperty('--p',au.currentTime/au.duration*100+'%')};
  au.onerror=function(){var c=card();if(c)c.classList.remove('loading');if(c)c.querySelector('.tm').textContent='این صوت پخش نشد. فایل یا اینترنت را بررسی کنید.'};
  au.onended=function(){var n=feed.querySelector('[data-x="'+(cur+1)+'"]');
    if(!n){icon();mini()}else if($('explore').classList.contains('on'))n.scrollIntoView({behavior:'smooth'});else{load(cur+1);play()}};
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
  else if(b.dataset.a=='share')share(r);
  else if(b.dataset.a=='loop'){loop=!loop;au.loop=loop;feed.querySelectorAll('[data-a=loop]').forEach(function(x){x.classList.toggle('on',loop);x.querySelector('.ms').textContent=loop?'repeat_one':'repeat'})}
  else if(b.dataset.a=='mute'){muted=!muted;au.muted=muted;feed.querySelectorAll('[data-a=mute] .ms').forEach(function(x){x.textContent=muted?'volume_off':'volume_up'})}
  else favorite(r,b);
};
$('chips').onclick=function(e){var b=e.target.closest('button');if(!b)return;filter=b.dataset.f;this.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x==b)});shut();draw()};
$('xform').onsubmit=function(e){e.preventDefault();query=$('xq').value.replace(/[^\p{L}\p{M}\p{N} \u200c]/gu,' ').trim();$('xq').blur();shut();if(filter=='liked')$('chips').querySelector('button').click();else draw()};
var started=false;
document.addEventListener('masir-sources',function(){if(started)draw()});
function watch(){var on=$('explore').classList.contains('on');$('app').classList.toggle('black',on);var B=window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform()&&Capacitor.Plugins.Bars;if(B)B.dark({on:on});if(on&&!started){started=true;if(navigator.onLine===false&&Object.keys(likes).length)$('chips').querySelector('[data-f=liked]').click();else draw()}
  else if(on&&cur!==null){feed.scrollTop=cur*feed.clientHeight;icon();var c=card();if(c)c.classList.toggle('playing',!au.paused)}
  mini()}
new MutationObserver(watch).observe($('explore'),{attributes:true,attributeFilter:['class']});
watch();
})();
