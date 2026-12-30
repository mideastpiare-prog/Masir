/* حساب کتاب: دریافتی و خرج، طلب و بدهی، یادآور سال خمسی. همه در localStorage گوشی */
(function(){
var K='masir_hesab',box=document.getElementById('dbox');
var D={t:[],p:[],kh:null};
try{var s=JSON.parse(localStorage.getItem(K));if(s)D={t:s.t||[],p:s.p||[],kh:s.kh||null}}catch(e){}
var lang=window.MasirLang?MasirLang.get():'fa';
var CATS={out:['خوراک','رفت‌وآمد','قبض','خانه','درمان','پوشاک','آموزش','صدقه و هدیه','سایر'],in:['حقوق','کار آزاد','هدیه','فروش','سایر']};
var MONTHS=['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'];
var view='t',off=0,form=null,root=null;

function esc(s){return String(s).replace(/[&<>"]/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function fa(s){return String(s).replace(/\d/g,function(d){return'۰۱۲۳۴۵۶۷۸۹'[d]})}
function latin(s){return String(s).replace(/[۰-۹]/g,function(d){return d.charCodeAt(0)-1776}).replace(/[٠-٩]/g,function(d){return d.charCodeAt(0)-1632})}
function num(n){return fa(Math.abs(n).toLocaleString('en-US'))}
function money(n){return'<bdi dir="ltr">'+(n<0?'−':'')+num(n)+'</bdi>'}
function pad(n){return(n<10?'0':'')+n}
function iso(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
function day(shift){var n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate()+(shift||0),12)}
var pf=new Intl.DateTimeFormat('en-US-u-ca-persian-nu-latn',{year:'numeric',month:'numeric',day:'numeric'});
function shamsi(d){var o={};pf.formatToParts(d).forEach(function(x){if(x.type!='literal')o[x.type]=parseInt(x.value,10)});return{y:o.year,m:o.month,d:o.day}}
function fromIso(s){var a=s.split('-');return new Date(+a[0],a[1]-1,+a[2],12)}
function dayLabel(s){var p=shamsi(fromIso(s));return fa(p.d)+' '+(lang=='fa'?MONTHS[p.m-1]:new Intl.DateTimeFormat(lang+'-u-ca-persian',{month:'long'}).format(fromIso(s)))}
function save(){try{localStorage.setItem(K,JSON.stringify(D))}catch(e){alert('ذخیره انجام نشد.')}draw()}
function sum(list){var i=0,o=0;list.forEach(function(x){if(x.k=='in')i+=x.m;else o+=x.m});return{i:i,o:o,r:i-o}}

/* ماه جاری منهای off ماه */
function month(){var now=shamsi(day()),n=now.y*12+now.m-1-off;return{y:Math.floor(n/12),m:n%12+1}}
function monthView(){
  var mo=month(),list=D.t.filter(function(x){var p=shamsi(fromIso(x.date));return p.y==mo.y&&p.m==mo.m})
    .sort(function(a,b){return a.date<b.date?1:a.date>b.date?-1:b.id-a.id}),s=sum(list);
  var mid=day();for(var i=0;i<800;i++){mid=day(-i);var p=shamsi(mid);if(p.y==mo.y&&p.m==mo.m)break}
  var title=lang=='fa'?MONTHS[mo.m-1]+' '+fa(mo.y):new Intl.DateTimeFormat(lang+'-u-ca-persian',{month:'long',year:'numeric'}).format(mid);
  var h='<div class="grp lsum"><div class="lnav"><button data-off="1" aria-label="ماه قبل"><span class="ms">chevron_right</span></button><b>'+title+'</b><button data-off="-1" aria-label="ماه بعد"'+(off?'':' disabled')+'><span class="ms">chevron_left</span></button></div>'+
    '<div class="lbal'+(s.r<0?' neg':'')+'"><small>مانده (تومان)</small><strong>'+money(s.r)+'</strong></div>'+
    '<div class="lio"><div><small>دریافتی</small><b class="pos">'+money(s.i)+'</b></div><div><small>خرج</small><b class="neg">'+money(s.o)+'</b></div></div></div>';
  if(!list.length)return h+'<p class="sl2t dempty">در این ماه چیزی ثبت نشده است.</p>';
  var last='';
  list.forEach(function(x){
    if(x.date!=last){h+=(last?'</div>':'')+'<div class="sl2t">'+dayLabel(x.date)+'</div><div class="grp">';last=x.date}
    h+='<div class="dr" data-hold="'+x.id+'"><div class="nt" dir="auto"><b>'+esc(x.c)+'</b><small>'+esc(x.d)+'</small></div><b class="'+(x.k=='in'?'pos':'neg')+'"><bdi dir="ltr">'+(x.k=='in'?'+':'−')+num(x.m)+'</bdi></b></div>';
  });
  return h+'</div>';
}

function debtRow(x){return'<div class="dr" data-hold="'+x.id+'"><div class="nt" dir="auto"><b>'+esc(x.n)+'</b><small>'+esc(x.d)+'</small></div><b class="'+(x.w=='me'?'pos':'neg')+'">'+money(x.m)+'</b><button class="lset" data-settle="'+x.id+'">'+(x.done?'برگرداندن':'تسویه شد')+'</button></div>'}
function debtView(){
  var h='';
  [['me','بدهکاران به من'],['i','بدهی‌های من']].forEach(function(g){
    var l=D.p.filter(function(x){return x.w==g[0]&&!x.done}),t=l.reduce(function(a,x){return a+x.m},0);
    h+='<div class="lhead"><b>'+g[1]+'</b><b>'+money(t)+'</b></div>'+(l.length?'<div class="grp">'+l.map(debtRow).join('')+'</div>':'<p class="sl2t">موردی ثبت نشده است.</p>');
  });
  var done=D.p.filter(function(x){return x.done});
  if(done.length)h+='<div class="sl2t">تسویه شده‌ها</div><div class="grp dn">'+done.map(debtRow).join('')+'</div>';
  return h;
}

/* فقط تاریخ و جمع؛ حکم شرعی محاسبه نمی‌شود */
function find(kh,from,step){for(var i=from;i<400;i++){var d=day(i*step),p=shamsi(d);if(p.m==kh.m&&p.d==kh.d)return d}return null}
function opts(n,sel,label){var h='';for(var i=1;i<=n;i++)h+='<option value="'+i+'"'+(i==sel?' selected':'')+'>'+label(i)+'</option>';return h}
function khumsView(){
  var kh=D.kh,now=shamsi(day()),h='';
  if(kh){
    var next=find(kh,0,1),last=find(kh,1,-1),left=Math.round((next-day())/864e5);
    var s=sum(D.t.filter(function(x){return x.date>iso(last)&&x.date<=iso(day())}));
    h+='<div class="grp lsum"><div class="lbal"><small>سر سال خمسی</small><strong>'+fa(kh.d)+' '+MONTHS[kh.m-1]+'</strong><small>'+(left?fa(left)+' روز مانده':'امروز است')+'</small></div>'+
      '<div class="lbal'+(s.r<0?' neg':'')+'"><small>مانده‌ی ثبت‌شده در این سال (تومان)</small><strong>'+money(s.r)+'</strong></div></div>';
  }
  var m=kh?kh.m:now.m,d=kh?kh.d:now.d;
  return h+'<form class="grp df" data-f="kh"><b>تاریخ سر سال خمسی</b><div class="lpick"><select class="sin" name="d" aria-label="روز">'+opts(31,d,fa)+'</select><select class="sin" name="m" aria-label="ماه">'+opts(12,m,function(i){return MONTHS[i-1]})+'</select></div><button class="dadd">ذخیره‌ی تاریخ</button></form>'+
    '<p class="sl2t">این بخش حکم شرعی خمس را محاسبه نمی‌کند. برای محاسبه به نظر مرجع تقلید خود رجوع کنید.</p>';
}

function seg(name,list,sel){return'<div class="lseg">'+list.map(function(x){return'<label><input type="radio" name="'+name+'" value="'+x[0]+'" data-r="'+name+'"'+(x[0]==sel?' checked':'')+'><span>'+x[1]+'</span></label>'}).join('')+'</div>'}
function catOptions(k){return CATS[k].map(function(c){return'<option>'+c+'</option>'}).join('')}
function modal(){
  var money='<input class="sin" name="m" inputmode="numeric" placeholder="مبلغ (تومان)" autocomplete="off" required>';
  var body=form=='t'?'<h3>ثبت سریع</h3>'+seg('k',[['out','خرج'],['in','دریافتی']],'out')+money+'<select class="sin" name="c" aria-label="دسته">'+catOptions('out')+'</select><input class="sin" name="d" placeholder="توضیح">'
    :'<h3>طلب و بدهی</h3>'+seg('w',[['me','به من بدهکار است'],['i','من بدهکارم']],'me')+'<input class="sin" name="n" placeholder="نام شخص" required>'+money+'<input class="sin" name="d" placeholder="توضیح">';
  return'<div class="dmodal"><form class="grp df" data-f="'+form+'">'+body+'<button class="dadd">ثبت</button><button type="button" class="dcancel" data-lclose>انصراف</button></form></div>';
}

function draw(){
  if(!root||!root.isConnected)return;
  var list=root.querySelector('.dlist'),top=list?list.scrollTop:0;
  root.innerHTML='<div class="lsub">'+[['t','دخل و خرج'],['p','طلب و بدهی'],['k','خمس']].map(function(v){return'<button data-view="'+v[0]+'"'+(v[0]==view?' class="on"':'')+'>'+v[1]+'</button>'}).join('')+'</div>'+
    '<div class="dlist">'+(view=='t'?monthView():view=='p'?debtView():khumsView())+'</div>'+
    (view=='k'?'':'<button class="dadd" data-ladd>+ افزودن</button>')+(form?modal():'');
  root.querySelector('.dlist').scrollTop=top;
}

box.addEventListener('click',function(e){
  if(!root||!root.contains(e.target))return;
  var b;
  if((b=e.target.closest('[data-view]'))){view=b.dataset.view;draw();root.querySelector('.dlist').scrollTop=0}
  else if((b=e.target.closest('[data-off]'))){off=Math.max(0,off+ +b.dataset.off);draw()}
  else if(e.target.closest('[data-ladd]')){form=view;draw();root.querySelector('.dmodal [name='+(form=='t'?'m':'n')+']').focus()}
  else if(e.target.closest('[data-lclose]')||e.target.classList.contains('dmodal')){form=null;draw()}
  else if((b=e.target.closest('[data-settle]'))){D.p.forEach(function(x){if(x.id==b.dataset.settle)x.done=!x.done});save()}
  else if((b=e.target.closest('.trash'))){var keep=function(x){return x.id!=b.dataset.del};D.t=D.t.filter(keep);D.p=D.p.filter(keep);save()}
});
box.addEventListener('change',function(e){
  if(e.target.dataset.r=='k')e.target.form.c.innerHTML=catOptions(e.target.value);
});
box.addEventListener('input',function(e){
  var f=e.target.form;if(!f||!root||!root.contains(f)||e.target.name!='m'||f.dataset.f=='kh')return;
  var v=latin(e.target.value).replace(/\D/g,'').slice(0,13);
  e.target.value=v?num(+v):'';
});
box.addEventListener('submit',function(e){
  var f=e.target,kind=f.dataset.f;if(!kind)return;e.preventDefault();
  if(kind=='kh'){var m=+f.elements.m.value,max=m<7?31:m<12?30:29;D.kh={m:m,d:Math.min(+f.elements.d.value,max)};save();return}
  var amount=+latin(f.elements.m.value).replace(/\D/g,''),desc=f.elements.d.value.trim();
  if(!amount){f.elements.m.value='';f.elements.m.focus();return}
  if(kind=='t'){D.t.push({id:Date.now(),k:f.elements.k.value,m:amount,c:f.elements.c.value,d:desc,date:iso(day())});off=0}
  else{var n=f.elements.n.value.trim();if(!n)return;D.p.push({id:Date.now(),w:f.elements.w.value,n:n,m:amount,d:desc,done:false})}
  form=null;save();
});
window.MasirLedger={mount:function(el){root=el;form=null;draw()}};
})();
