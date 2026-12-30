(function(){
var K='masir_debts',box=document.getElementById('dbox');
var D=[];try{D=JSON.parse(localStorage.getItem(K))||[]}catch(e){}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function row(x){return'<div class="dr" data-hold="'+x.id+'"><button class="dk'+(x.done?' on':'')+'" data-tick="'+x.id+'"><span class="ms">'+(x.done?'check':'')+'</span></button><div class="nt" dir="auto"><b>'+esc(x.n)+'</b><small>'+esc(x.a)+'</small></div></div>'}
var G={a:['حق‌الله','عنوان (مثلاً نماز قضا)'],n:['حق‌الناس','نام شخص'],h:['حساب کتاب','']},cur='a',adding=false;
function draw(){
  var all=D.filter(function(x){return x.g==cur}),open=all.filter(function(x){return!x.done}),done=all.filter(function(x){return x.done});
  var tabs='<div class="dtabs">'+['a','n','h'].map(function(g){return'<button data-g="'+g+'"'+(g==cur?' class="on"':'')+'>'+G[g][0]+'</button>'}).join('')+'</div>';
  if(cur=='h'){box.innerHTML=tabs+'<div class="lbox"></div>';MasirLedger.mount(box.lastChild);return}
  box.innerHTML=tabs+'<div class="dlist">'+
    (open.length?'<div class="grp">'+open.map(row).join('')+'</div>':'<p class="sl2t dempty">موردی ثبت نشده است.</p>')+
    (done.length?'<div class="sl2t">تأیید شده‌ها</div><div class="grp dn">'+done.map(row).join('')+'</div>':'')+
    '</div><button class="dadd" data-new>+ افزودن</button>'+
    (adding?'<div class="dmodal"><form class="grp df"><h3>'+G[cur][0]+'</h3><input class="sin" name="n" placeholder="'+G[cur][1]+'" required><input class="sin" name="a" placeholder="مقدار یا توضیح"><button class="dadd">ثبت</button><button type="button" class="dcancel" data-cancel>انصراف</button></form></div>':'');
}
function save(){localStorage.setItem(K,JSON.stringify(D));draw()}
box.addEventListener('submit',function(e){if(cur=='h')return;e.preventDefault();var f=e.target;if(!f.n.value.trim())return;D.push({id:Date.now(),g:cur,n:f.n.value.trim(),a:f.a.value.trim(),done:false});adding=false;save()});
box.addEventListener('click',function(e){
  var g=e.target.closest('[data-g]');if(g){cur=g.dataset.g;adding=false;draw();return}
  if(cur=='h')return;
  if(e.target.closest('[data-new]')){adding=true;draw();box.querySelector('.df input').focus();return}
  if(e.target.closest('[data-cancel]')||e.target.classList.contains('dmodal')){adding=false;draw();return}var t=e.target.closest('[data-tick]'),x=e.target.closest('.trash');
  if(t){D.forEach(function(i){if(i.id==t.dataset.tick)i.done=!i.done});save()}
  if(x){D=D.filter(function(i){return i.id!=x.dataset.del});save()}});
draw();
})();
