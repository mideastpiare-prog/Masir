(function(){
var $=function(i){return document.getElementById(i)},data={},wait={},B=window.HBOOKS||[],cur=0,page=0,N=10;
function get(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
function put(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var saved=get('masir_hsaved',[]),size=get('masir_hsize',24),tab='d',seq=0;
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
window.HadithData=function(i,l){data[i]=l;(wait[i]||[]).forEach(function(f){f()});delete wait[i]};
function load(i){return new Promise(function(ok,no){if(data[i])return ok();if(wait[i])return wait[i].push(ok);
 wait[i]=[ok];var s=document.createElement('script');s.src='hadith/h'+i+'.js';s.onerror=function(){delete wait[i];no()};document.body.appendChild(s)})}
function norm(s){return s.replace(/[\u064b-\u065f\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/ة/g,'ه')}
function card(b,h){var k=b+':'+h[0],on=saved.indexOf(k)>=0;
 return'<div class="ab" data-k="'+k+'"><div class="hn"><span>'+esc(B[b][0])+' — حدیث '+h[0]+'</span><button class="ic" data-save="'+k+'">'+(on?'★':'☆')+'</button></div>'+
 (h[1]?'<div class="qt" style="--fs:'+size+'px">'+esc(h[1])+'</div>':'')+(h[2]?'<div class="tr">'+esc(h[2])+'</div>':'')+(h[3]?'<small class="hr">'+esc(h[3])+'</small>':'')+'</div>'}
function list(){
 var my=++seq,L=$('hlist'),q=norm($('hs').value.trim()),last=get('masir_hlast',null);
 document.querySelectorAll('#dtab button').forEach(function(b){b.classList.toggle('on',b.dataset.t==tab)});
 $('hs').style.display=tab=='d'?'none':'';
 $('hcont').style.display=tab=='h'&&last&&B[last[0]]?'block':'none';
 if(last&&B[last[0]]){$('hlb').textContent=B[last[0]][0];$('hlp').textContent='صفحه '+(last[1]+1)}
 if(tab=='d'){L.innerHTML='<button class="opt" data-book="doa">پنج دعای مجالس<small>عاشورا، توسل، کمیل، ندبه، سمات</small></button>';return}
 if(tab=='s'){var ids=saved.map(function(k){return k.split(':').map(Number)});
  L.innerHTML=ids.length?'':'<div class="quote">هنوز حدیثی ذخیره نکرده‌اید.</div>';
  Promise.all(ids.map(function(x){return load(x[0])})).then(function(){if(my!=seq)return;
   L.innerHTML+=ids.map(function(x){var h=data[x[0]].find(function(h){return h[0]==x[1]});return h?card(x[0],h):''}).join('')});return}
 if(q.length<3){L.innerHTML=B.map(function(b,i){return'<button class="opt" data-hb="'+i+'">'+esc(b[0])+'<small>'+b[1]+' حدیث</small></button>'}).join('');return}
 L.innerHTML='<div class="quote">در حال جستجو…</div>';
 Promise.all(B.map(function(b,i){return load(i)})).then(function(){if(my!=seq)return;var out=[];
  for(var i=0;i<B.length&&out.length<50;i++)for(var j=0;j<data[i].length&&out.length<50;j++){var h=data[i][j];if(norm(h[1]+' '+h[2]).indexOf(q)>=0)out.push(card(i,h))}
  L.innerHTML=out.join('')||'<div class="quote">چیزی پیدا نشد.</div>'})}
function show(){var l=data[cur],max=Math.ceil(l.length/N)-1;page=Math.max(0,Math.min(page,max));
 $('hsu').textContent=B[cur][0];$('hinfo').textContent=l.length+' حدیث';
 $('hbody').innerHTML=l.slice(page*N,page*N+N).map(function(h){return card(cur,h)}).join('');$('hbody').scrollTop=0;
 $('hpg').textContent=(page+1)+' / '+(max+1);$('hpb').style.width=(page+1)/(max+1)*100+'%';put('masir_hlast',[cur,page])}
function open(b,p){load(b).then(function(){cur=b;page=p;show();document.querySelector('#hgo').click()})}
$('dmain').addEventListener('click',function(e){var t=e.target.closest('[data-t]'),b=e.target.closest('[data-hb]');
 if(t&&t!==$('dmain')){tab=t.dataset.t;list()}else if(b){var i=+b.dataset.hb,l=get('masir_hlast',null);open(i,l&&l[0]==i?l[1]:0)}
 else if(e.target.closest('#hcont')){var x=get('masir_hlast');open(x[0],x[1])}});
document.addEventListener('click',function(e){var s=e.target.closest('[data-save]');
 if(s){var k=s.dataset.save,i=saved.indexOf(k);i<0?saved.push(k):saved.splice(i,1);put('masir_hsaved',saved);s.textContent=i<0?'★':'☆';return}
 if(e.target.closest('[data-go="dmain"]'))list();
 var id=(e.target.closest('#hnext,#hprev,#hbig,#hsmall,#hpg')||{}).id;if(!id)return;
 if(id=='hnext')page++;else if(id=='hprev')page--;else if(id=='hbig')size=Math.min(40,size+2);else if(id=='hsmall')size=Math.max(18,size-2);
 else{var n=parseInt(prompt('شماره صفحه'),10);if(n)page=n-1}
 put('masir_hsize',size);show()});
var tm;$('hs').addEventListener('input',function(){clearTimeout(tm);tm=setTimeout(list,400)});
list();
})();
