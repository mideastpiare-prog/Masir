/* کتابخانه: صفحه‌های کتاب عیناً از فایل چاپی نمایش داده می‌شوند */
(function(){
var IDX={"doa":[["زیارت عاشورا",2],["دعای توسل",6],["دعای کمیل",9],["دعای ندبه",15],["دعای سمات",22],["حدیث کساء",26],["دعا برای ختم مجلس",29],["سفارش به نماز شب، زیارت جامعه و عاشورا",31]],"sah":[["ستایش خدای عزوجل",11],["درود بر محمّد و آل محمّد",21],["دعا بر حاملان عرش",25],["دعا بر آنان که به پیامبران ایمان آورده‌اند",32],["دعا برای خود و نزدیکانش",38],["دعا به وقت صبح و شام",43],["دعا به وقت مهمّات و رنج",51],["دعا در پناه بردن به خداوند",54],["دعا در شوق به آمرزش",57],["دعا در پناه بردن به خداوند",60],["دعا در عاقبت به خیری",62],["دعا در اقرار به گناه",64],["دعا در طلب حاجت‌ها",71],["دعا در دادخواهی از ستمگران",77],["دعا به وقت بیماری",82],["دعا در طلب بخشش و آمرزش گناهان",85],["دعا هنگامی که نام شیطان برده می‌شد",96],["دعا در دفع بلاها و سختی‌ها",102],["دعا به وقت درخواست باران",104],["دعا در مکارم اخلاق",107],["دعا به هنگام محزون شدن از امری",123],["دعا در سختی و گرفتاری",130],["دعا برای تندرستی",138],["دعا برای پدر و مادر",143],["دعا برای فرزندان",150],["دعا برای همسایگان و دوستان",157],["دعا برای مرزداران",160],["دعا در ترس از خدا",172],["دعا به وقت تنگی رزق",175],["دعا برای ادای وام",177],["دعا در توبه و بازگشت",180],["دعا در نماز شب",192],["دعا در درخواست خیر و نیکی",205],["دعا به هنگام گرفتاری",207],["دعا در رضا به قضای حق",210],["دعا به وقت شنیدن رعد",212],["دعا در شکر",215],["دعا در عذرخواهی از حق",221],["دعا در طلب عفو",223],["دعا به وقت یاد مرگ",229],["دعا در درخواست پرده‌پوشی",232],["دعا به وقت ختم قرآن",234],["دعا به وقت دیدن ماه نو",246],["دعا به وقت فرا رسیدن ماه رمضان",249],["دعا به هنگام وداع ماه رمضان",259],["دعا در روز عید فطر و جمعه",279],["دعای حضرت در روز عرفه",286],["دعا در روز عید قربان و جمعه",324],["دعا در دفع مکر دشمنان",337],["دعا در ترس از حق",345],["دعا در تضرّع و زاری به درگاه حق",349],["دعا در اصرار در طلب",355],["دعا در فروتنی",360],["دعا در رفع اندوه‌ها",363]],"K":[2,8,10,13,13,14,14,15,15,15,16,16,17,17,18,18,20,21,22,23,23,24,25,26,27,28,29,31,33,34,34,34,36,37,39,39,40,41,41,42,42,43,43,44,44,45,46,46,47,47,48,48,49,49,50,50,51,51,52,52,53,53,53,54,55,56,56,57,57,58,58,59,60,60,61,61,62,62,62,63,64,64,64,71,72,73,74,77,77,78,80,91,92,94,95,95,96,98,98,99,100,101,102,103,104,106,107,108,110,114,115,118,118,120,122,124,125,125,126,127,127,128,130,130,132,133,134,135,136,137,138,139,140,141,142,142,143,144,145,145,146,146,147,148,149,150,151,153,154,155,156,158,159,161,162,164,166,168,168,169,173,174,175,177,178,183,184,185,185,186,187,187,189,190,191,192,196,197,198,198,199,200,204,208,208,211,216,217,218,219,221,223,238,242,243,245,246,246,250,252,252,253,253,254,255,256,256,257,257,258,260,261,261,262,263,264,267,268,268,269,269,273,275,277,278,278,279,280,280,281,283,283,283,284,285,285,286,286,287,288,288],"N":[290,290,291,292,293,293,294,294,294,296,297,298,298,299,299,300,300,301,302,302,303,303,304,304,305,307,308,311,314,315,315,329,330,330,331,332,333,333,334,335,335,337,337,338,339,343,343,344,345,345,346,347,348,366,366,367,368,368,369,369,370,371,372,373,375,376,376,377,377,379,380,381,381,382,382,383,383,384,384],"H":[386,386,386,386,386,386,386,386,386,387,387,387,387,387,387,387,387,387,387,387,388,388,388,388,388,388,388,388,388,388,389,390,390,390,390,390,390,391,391,391,391,391,392,392,392,392,392,393,393,393,393,393,393,393,393,393,393,393,393,393,393,393,394,394,394,394,394,394,394,394,394,394,394,394,394,394,395,395,395,396,396,396,396,396,396,396,396,396,397,397,397,397,397,398,398,398,398,398,398,399,399,399,399,399,400,400,400,400,401,401,401,401,401,402,402,402,402,402,402,402,403,403,403,403,403,403,404,404,404,404,404,405,406,406,406,406,406,406,406,406,406,407,407,407,407,407,407,409,409,409,410,410,410,410,410,410,410,411,411,411,411,411,411,411,411,411,411,411,411,411,411,412,412,412,412,412,412,412,412,412,412,412,412,412,412,412,412,413,413,413,413,413,413,414,414,414,414,414,414,414,414,415,415,415,415,415,415,415,416,416,416,416,416,416,416,416,416,416,417,417,417,417,417,417,417,417,417,417,418,418,418,418,418,418,419,419,419,419,419,419,419,419,419,420,420,420,420,420,420,420,420,420,421,421,421,421,421,421,421,422,426,426,426,426,426,426,427,427,427,427,428,428,428,429,429,429,429,429,429,429,429,430,430,430,430,430,430,430,430,431,431,431,431,431,431,432,432,432,432,432,432,432,432,432,433,433,433,433,433,433,433,433,433,434,434,434,434,434,434,434,435,435,435,435,435,435,435,435,436,436,436,436,436,436,436,436,436,436,437,437,437,437,437,437,437,437,438,438,438,438,438,438,439,439,439,439,439,439,439,440,440,440,440,440,440,440,440,441,441,441,442,442,442,443,443,444,444,444,444,444,444,445,445,445,445,445,445,445,446,446,446,446,446,446,446,446,446,446,447,447,447,447,447,447,447,448,448,448,448,448,448,448,448,448,448,448,449,449,450,450,450,450,450,450,451,451,451,451,451,451,451,451,452,452,452,452,452,452,452,453,453,453,453,453,453,453,453,453,453,453,453,454,454,454,454,454,454,454,454,454,455,455,455,455,455,455,455,455,456,456,456,456,456,456,456,457,457,457,457,457]};

var $=function(i){return document.getElementById(i)};
function fa(n){return String(n).replace(/\d/g,function(d){return'۰۱۲۳۴۵۶۷۸۹'[d]})}
function en(s){return String(s).replace(/[۰-۹]/g,function(d){return'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)})}
function get(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v===null?d:v}catch(e){return d}}
function put(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var BOOKS={doa:{t:'پنج دعای مجالس',s:'عاشورا، توسل، کمیل، ندبه، سمات',f:'doa',first:2},
 sahifeh:{t:'صحیفه سجادیه',s:'۵۴ دعا با ترجمه‌ی فارسی',f:'sahifeh',first:11},
 nahj:{t:'نهج‌البلاغه',s:'خطبه‌ها، نامه‌ها، حکمت‌ها',f:'nahj',first:2}};
var css=document.createElement('style');css.textContent=`
#bk{position:absolute;inset:0;z-index:60;display:none;flex-direction:column;background:var(--cream);color:var(--ink)}
#bk.on{display:flex}
#bk header{background:linear-gradient(135deg,#0f2c20,#1f5a41);color:#fff;padding:calc(10px + env(safe-area-inset-top,0px)) 12px 12px;display:flex;align-items:center;gap:8px;border-bottom:3px solid #c9a45c;flex:none}
#bk header h2{flex:1;margin:0;font-size:19px;text-align:center;font-family:'Aref Ruqaa',Vazirmatn,serif;color:#f3e3ae}
#bk button{font:inherit;cursor:pointer;border:0;color:inherit}
#bk header button{width:38px;height:38px;border-radius:12px;background:#ffffff1f;color:#fff;flex:none}
#bkseg{display:flex;gap:6px;padding:8px 14px 0;flex:none}
#bkseg button{flex:1;padding:8px;border-radius:99px;background:var(--card);border:1px solid var(--line);font-size:14px}
#bkseg button.on{background:#1f4d36;color:#fff;border-color:#c9a45c}
#bkbody{flex:1;overflow:auto;padding:12px 14px}
.bkhero{border:2px solid #c9a45c;outline:1px solid #c9a45c;outline-offset:4px;border-radius:18px;margin:4px 4px 16px;padding:16px;text-align:center;background:linear-gradient(160deg,#1f5a41,#0f2c20);color:#f3e3ae}
.bkhero b{display:block;font:700 28px 'Aref Ruqaa',Vazirmatn,serif}.bkhero small{color:#e8e2d0;display:block}
.bkhero button{margin-top:10px;padding:8px 22px;border-radius:99px;background:#c9a45c;color:#0f2c20!important;font-weight:700}
#bk .bkrow{display:flex;align-items:center;gap:12px;width:100%;text-align:right;background:var(--card);border-radius:18px;padding:11px 12px;margin-bottom:9px;box-shadow:0 3px 10px #0000000f}
.bkrow i{flex:none;width:36px;height:36px;display:grid;place-items:center;font-style:normal;font-size:13px;color:#f3e3ae;background:#1f4d36;clip-path:polygon(50% 0,65% 15%,85% 15%,85% 35%,100% 50%,85% 65%,85% 85%,65% 85%,50% 100%,35% 85%,15% 85%,15% 65%,0 50%,15% 35%,15% 15%,35% 15%)}
.bkrow span{flex:1;line-height:1.7}.bkrow small{color:var(--mut)}
#bkq{width:100%;box-sizing:border-box;padding:11px 14px;margin-bottom:10px;border-radius:14px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:inherit}
#bkpage{flex:1;overflow:auto;padding:10px;touch-action:pan-x pan-y}
#bksheet{background:#fbf5e6;border:2px solid #c9a45c;border-radius:14px;padding:5px;box-shadow:0 6px 20px #0002;margin:0 auto;min-height:60%}
#bksheet>div{border:1px solid #c9a45c88;border-radius:9px;padding:8px 6px}
#bksheet canvas{display:block;width:100%;mix-blend-mode:multiply}
#bk.dark #bkpage{background:#0d120f}
#bk.dark #bksheet{filter:invert(.9) hue-rotate(180deg)}
#bkfoot{flex:none;display:flex;align-items:center;gap:8px;padding:8px 12px calc(8px + env(safe-area-inset-bottom,0px));background:var(--card);border-top:1px solid var(--line)}
#bkfoot button{min-width:38px;height:38px;border-radius:12px;background:#1f4d36;color:#fff}
#bkfoot input{flex:1;min-width:0;accent-color:#1f4d36}
#bkn{font-size:13px;min-width:62px;text-align:center}
.tiles [data-book]{cursor:pointer}.tiles .bkwide{grid-column:1/-1}`;
document.head.appendChild(css);
var box=document.createElement('div');box.id='bk';box.dir='rtl';document.getElementById('app').appendChild(box);
var book,tab='K',page=1,total=0,zoom=1,mode='list',lang=get('masir_bk_lang','ar'),lib,docs={},job=0;
function file(){return book=='nahj'?'nahj-'+lang:BOOKS[book].f}
function pdf(n){
  if(!lib)lib=import('./lib/pdf.min.js').then(function(p){p.GlobalWorkerOptions.workerSrc='lib/pdf.worker.min.js';return p});
  if(!docs[n])docs[n]=lib.then(function(p){return p.getDocument({url:'books/'+n+'.pdf'}).promise}).catch(function(e){delete docs[n];throw e});
  return docs[n]}
function head(title,extra){return'<header><button data-b="back" aria-label="بازگشت">→</button><h2>'+title+'</h2>'+(extra||'<span style="width:38px"></span>')+'</header>'}
function rows(){
  if(book=='doa')return IDX.doa.map(function(x,i){return[i+1,x[0],x[1]]});
  if(book=='sahifeh')return[['✦','مقدمه و اسناد صحیفه',6]].concat(IDX.sah.map(function(x,i){return[i+1,x[0],x[1]]}));
  var w={K:'خطبه',N:'نامه',H:'حکمت'}[tab];return IDX[tab].map(function(p,i){return[i+1,w+' '+fa(i+1),p]})}
function row(r){return'<button class="bkrow" data-p="'+r[2]+'"><i>'+fa(r[0])+'</i><span>'+r[1]+'</span><small>ص '+fa(r[2])+'</small></button>'}
function filter(q){q=en(q.trim());var a=rows();if(q)a=a.filter(function(r){return/^\d+$/.test(q)?String(r[0])==q:r[1].indexOf(q)>-1});
  $('bklist').innerHTML=a.map(row).join('')||'<p style="text-align:center">چیزی پیدا نشد.</p>'}
function list(){mode='list';job++;var B=BOOKS[book],last=get('masir_bk_'+book,0),marks=get('masir_bm_'+book,[]);
  box.innerHTML=head(B.t)+(book=='nahj'?'<div id="bkseg">'+[['K','خطبه‌ها'],['N','نامه‌ها'],['H','حکمت‌ها']].map(function(x){return'<button data-t="'+x[0]+'"'+(tab==x[0]?' class="on"':'')+'>'+x[1]+'</button>'}).join('')+'</div>':'')+
  '<div id="bkbody"><div class="bkhero"><b>'+B.t+'</b><small>'+B.s+'</small><button data-p="'+(last||B.first)+'">'+(last?'ادامه مطالعه · صفحه '+fa(last):'شروع مطالعه')+'</button></div>'+
  (marks.length?'<p>نشان‌شده‌ها</p>'+marks.map(function(p){return row(['★','صفحه '+fa(p),p])}).join('')+'<p>فهرست</p>':'')+
  '<input id="bkq" placeholder="جست‌وجو در فهرست (نام یا شماره)"><div id="bklist"></div></div>';
  filter('');$('bkq').oninput=function(){filter(this.value)}}
function read(p){mode='read';page=p;zoom=1;
  box.innerHTML=head(BOOKS[book].t,'<button data-b="mark" id="bkm" aria-label="نشان‌گذاری">☆</button><button data-b="dark" aria-label="حالت شب">☾</button>')+
  (book=='nahj'?'<div id="bkseg"><button data-l="ar">متن عربی</button><button data-l="fa">ترجمه‌ی فارسی</button></div>':'')+
  '<div id="bkpage"><div id="bksheet"><div><canvas id="bkc"></canvas></div></div></div><div id="bkfoot"><button data-b="prev" aria-label="صفحه‌ی قبل">›</button><button data-b="out" aria-label="کوچک‌تر">−</button><input type="range" id="bkr" min="1" dir="rtl" aria-label="صفحه"><span id="bkn"></span><button data-b="in" aria-label="بزرگ‌تر">+</button><button data-b="next" aria-label="صفحه‌ی بعد">‹</button></div>';
  $('bkr').onchange=function(){page=+this.value;draw()};
  var el=$('bkpage'),x,y;
  el.ontouchstart=function(e){x=e.touches.length==1?e.touches[0].clientX:null;y=e.touches[0].clientY};
  el.ontouchend=function(e){if(x==null||zoom>1)return;var dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)turn(dx>0?1:-1)};
  draw()}
function turn(d){var p=Math.max(1,Math.min(total||1,page+d));if(p!=page){page=p;draw()}}
function mark(){var m=get('masir_bm_'+book,[]);$('bkm').textContent=m.indexOf(page)>-1?'★':'☆'}
/* حاشیه‌ی سفید صفحه بریده می‌شود تا متن روی گوشی درشت‌تر دیده شود */
function bounds(pg){var v=pg.getViewport({scale:200/pg.getViewport({scale:1}).width}),c=document.createElement('canvas');c.width=Math.ceil(v.width);c.height=Math.ceil(v.height);
  var g=c.getContext('2d',{willReadFrequently:true});g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);
  return pg.render({canvas:c,canvasContext:g,viewport:v}).promise.then(function(){var d=g.getImageData(0,0,c.width,c.height).data,a=c.width,b=c.height,r=0,t=0;
    for(var y=0;y<c.height;y++)for(var x=0;x<c.width;x++){var i=(y*c.width+x)*4;if(d[i]+d[i+1]+d[i+2]<690){if(x<a)a=x;if(x>r)r=x;if(y<b)b=y;if(y>t)t=y}}
    if(r<=a)return[0,0,1,1];var p=3;return[Math.max(0,a-p)/c.width,Math.max(0,b-p)/c.height,Math.min(c.width,r+p)/c.width,Math.min(c.height,t+p)/c.height]})}
function draw(){var my=++job,n=file();put('masir_bk_'+book,page);$('bkr').value=page;$('bkn').textContent=fa(page)+(total?' / '+fa(total):'');mark();
  box.querySelectorAll('[data-l]').forEach(function(b){b.classList.toggle('on',b.dataset.l==lang)});
  pdf(n).then(function(d){if(my!=job)return;total=d.numPages;$('bkr').max=total;$('bkr').value=page;$('bkn').textContent=fa(page)+' / '+fa(total);
    return d.getPage(page).then(function(pg){return bounds(pg).then(function(b){if(my!=job)return;
      $('bksheet').style.width=zoom*100+'%';
      var w=($('bkc').parentNode.clientWidth-12)*Math.min(window.devicePixelRatio||1,2.5),base=pg.getViewport({scale:1}),s=Math.min(w/((b[2]-b[0])*base.width),8),v=pg.getViewport({scale:s}),
        c=document.createElement('canvas');c.id='bkc';c.width=Math.round((b[2]-b[0])*v.width);c.height=Math.round((b[3]-b[1])*v.height);
      return pg.render({canvas:c,canvasContext:c.getContext('2d'),viewport:v,transform:[1,0,0,1,-b[0]*v.width,-b[1]*v.height]}).promise.then(function(){if(my!=job)return;$('bkc').replaceWith(c);$('bkpage').scrollTop=0})})})})
  .catch(function(e){console.error(e);if(my==job&&$('bkn'))$('bkn').textContent='خطا در باز کردن'})}
function open(k){book=k;box.classList.add('on');list()}
function back(){if(mode=='read')list();else{box.classList.remove('on');box.innerHTML=''}}
var old=window.goBack;window.goBack=function(){if(box.classList.contains('on')){back();return true}return old()};
document.addEventListener('click',function(e){var t=e.target.closest('[data-book]');if(t)open(t.dataset.book)});
box.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;e.stopPropagation();var a=b.dataset.b;
  if(b.dataset.p)read(+b.dataset.p);
  else if(b.dataset.t){tab=b.dataset.t;list()}
  else if(b.dataset.l){lang=b.dataset.l;put('masir_bk_lang',lang);draw()}
  else if(a=='back')back();else if(a=='next')turn(1);else if(a=='prev')turn(-1);
  else if(a=='in'||a=='out'){zoom=Math.max(1,Math.min(2.5,zoom+(a=='in'?.25:-.25)));draw()}
  else if(a=='dark')box.classList.toggle('dark');
  else if(a=='mark'){var m=get('masir_bm_'+book,[]),i=m.indexOf(page);if(i>-1)m.splice(i,1);else m.push(page);put('masir_bm_'+book,m.sort(function(x,y){return x-y}));mark()}
});
})();
