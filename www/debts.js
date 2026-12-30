(function(){
var K='masir_debts',box=document.getElementById('dbox');
var D=[];try{D=JSON.parse(localStorage.getItem(K))||[]}catch(e){}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function row(x){return'<div class="dr"><button class="dk'+(x.done?' on':'')+'" data-t="'+x.id+'"><span class="ms">'+(x.done?'check':'')+'</span></button><div class="nt" dir="auto"><b>'+esc(x.n)+'</b><small>'+esc(x.a)+'</small></div><button class="ic" data-x="'+x.id+'"><span class="ms">close</span></button></div>'}
function draw(){box.innerHTML=[['a','حق‌الله','عنوان (مثلاً نماز قضا)'],['n','حق‌الناس','نام شخص']].map(function(g){
  var all=D.filter(function(x){return x.g==g[0]}),open=all.filter(function(x){return!x.done}),done=all.filter(function(x){return x.done});
  return'<div class="dsec"><h3>'+g[1]+'</h3><form class="grp df" data-g="'+g[0]+'"><input class="sin" name="n" placeholder="'+g[2]+'" required><input class="sin" name="a" placeholder="مقدار یا توضیح"><button class="dadd">افزودن</button></form>'+
    (open.length?'<div class="grp">'+open.map(row).join('')+'</div>':'')+
    (done.length?'<div class="sl2t">تأیید شده‌ها</div><div class="grp dn">'+done.map(row).join('')+'</div>':'')+'</div>'}).join('')}
function save(){localStorage.setItem(K,JSON.stringify(D));draw()}
box.addEventListener('submit',function(e){e.preventDefault();var f=e.target;if(!f.n.value.trim())return;D.push({id:Date.now(),g:f.dataset.g,n:f.n.value.trim(),a:f.a.value.trim(),done:false});save()});
box.addEventListener('click',function(e){var t=e.target.closest('[data-t]'),x=e.target.closest('[data-x]');
  if(t){D.forEach(function(i){if(i.id==t.dataset.t)i.done=!i.done});save()}
  if(x){if(!x.dataset.sure){x.dataset.sure=1;x.firstChild.textContent='delete';return}D=D.filter(function(i){return i.id!=x.dataset.x});save()}});
draw();
})();
