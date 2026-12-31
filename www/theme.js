/* پوسته‌ها: «سبزکرم» رنگ‌های اصلی است؛ بقیه فقط رنگ‌ها را جایگزین می‌کنند */
(function(){
var K=['primary','dark','accent','bg','card','sec','text','mut','line','sel'];
var N=['اصلی','سبز تیره','طلایی','پس‌زمینه','کارت‌ها','پس‌زمینه‌ی دوم','متن','متن کم‌رنگ','خط‌ها','انتخاب‌شده'];
function pal(s){var o={};s.split(' ').forEach(function(c,i){o[K[i]]='#'+c});return o}
var OLIVE=pal('687C4A 405735 C5A45B FFFFFF FFFFFF F6F7F4 252A24 777D73 E9EBE6 E5EBDD');
var MAIN=pal('1F4D36 0F2C20 C9A45C FFFFFF FFFFFF F6F7F4 1D2A22 7A8478 E9EBE6 E9EFE9');
var BG={white:pal2('FFFFFF FFFFFF F6F7F4 E9EBE6'),cream:pal2('F6F0E4 FFFAF0 EEE5D3 E4DCCB')};
function pal2(s){var c=s.split(' ');return{bg:'#'+c[0],card:'#'+c[1],sec:'#'+c[2],line:'#'+c[3]}}
function load(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var EDIT=[['primary','رنگ اصلی'],['text','متن'],['mut','متن کم‌رنگ']];
var skin=load('masir_skin','main'),bg=load('masir_bg','white'),user={},old=load('masir_palette',{});
skin=skin=='custom'||skin=='olive'?'custom':'main';
EDIT.forEach(function(e){if(old[e[0]])user[e[0]]=old[e[0]]});
function hex(c){return'#'+c.map(function(v){return(256+Math.round(v)).toString(16).slice(1)}).join('').toUpperCase()}
function mix(a,b,n){var y=rgb(b);return hex(rgb(a).map(function(v,i){return v*(1-n)+y[i]*n}))}
function P(){var p=Object.assign({},skin=='main'?MAIN:OLIVE,BG[bg]||BG.white);
 if(skin=='custom'){Object.assign(p,user);if(user.primary){p.dark=mix(user.primary,'#000000',.35);p.sel=mix(user.primary,'#FFFFFF',.86)}}return p}
function same(){return skin=='main'&&bg=='cream'}
function rgb(h){return[1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})}
function hsl(c){var r=c[0]/255,g=c[1]/255,b=c[2]/255,M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m,l=(M+m)/2,h=0;
 if(d){h=M==r?(g-b)/d%6:M==g?(b-r)/d+2:(r-g)/d+4;h=(h*60+360)%360}return[h,d?d/(1-Math.abs(2*l-1)):0,l]}
function fromHsl(h,s,l){var a=s*Math.min(l,1-l);return[0,8,4].map(function(n){var k=(n+h/30)%12;return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1))))})}
function pick(c,night){
 var x=hsl(c),h=x[0],s=x[1],l=x[2],p=P();
 if(s<.05||l>.985)return c;
 var warm=h>=25&&h<66,cool=(h>=66&&h<180)||(h>=195&&h<245);
 if(!warm&&!cool)return c;
 if(skin=='main'&&!(warm&&l>=.7))return c;
 if(warm&&s>=.35&&l>.3&&l<.85)return rgb(p.accent);
 if(night){var H=hsl(rgb(p.primary));return fromHsl(H[0],Math.min(s,H[1]),l)}
 if(warm){return l>=.955?rgb(p.card):l>=.885?rgb(p.bg):l>=.85?rgb(p.sec):l>=.7?rgb(p.line):l<.25?rgb(p.text):c}
 if(l<.19)return rgb(s>.3?p.dark:p.text);
 if(l>=.8)return rgb(s>.2?p.sel:p.sec);
 if(s<=.2)return rgb(p.mut);
 if(l<.55)return rgb(p.primary);
 return rgb(p.primary).map(function(v){return Math.round((v+255)/2)});
}
var RE=/#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![\w-])|rgba?\([^)]*\)/gi;
function conv(t,night){return t.replace(RE,function(m){
 var c,a=1;
 if(m[0]=='#'){var h=m.slice(1);if(h.length<5)h=h.replace(/./g,'$&$&');c=rgb('#'+h);if(h.length==8)a=parseInt(h.slice(6),16)/255}
 else{var v=m.match(/[\d.]+/g);if(!v||v.length<3)return m;c=[+v[0],+v[1],+v[2]];if(v[3]!=null)a=+v[3]}
 var o=pick(c,night);if(o===c)return m;return'rgba('+o.join(',')+','+(+a.toFixed(3))+')'})}
function css(t){if(same())return t;return t.replace(/([^{}]*)\{([^{}]*)\}/g,function(_,sel,body){
 return sel+'{'+body.replace(/(:)([^;]+)/g,function(__,c,v){return c+(/url\(/.test(v)?v:conv(v,/\.night/.test(sel)))})+'}'})}
var mem=new WeakMap();
function swap(el,key,get,set,fn){var cur=get();if(cur==null)return;var m=mem.get(el)||{};mem.set(el,m);
 var r=m[key];if(!r||cur!==r.out)r=m[key]={src:cur};r.out=fn(r.src);if(r.out!==cur)set(r.out)}
function paint(el){
 if(el.nodeType!=1||el.tagName=='SCRIPT'||(el.tagName!='STYLE'&&!['style','fill','stroke','stop-color'].some(function(a){return/#|rgb/.test(el.getAttribute(a))}))||el.closest('#skinbox,#bgbox,#boot,#boot+style'))return;
 if(el.tagName=='STYLE')return swap(el,'css',function(){return el.textContent},function(v){el.textContent=v},css);
 ['style','fill','stroke','stop-color'].forEach(function(a){
  swap(el,a,function(){return el.getAttribute(a)},function(v){el.setAttribute(a,v)},function(s){
   return same()||/url\(/.test(s)?s:conv(s,document.documentElement.classList.contains('night'))})})}
function tree(n){paint(n);if(n.querySelectorAll)n.querySelectorAll('style,[style],[fill],[stroke],[stop-color]').forEach(paint)}
function apply(){tree(document.documentElement);document.dispatchEvent(new Event('visibilitychange'))}
new MutationObserver(function(l){l.forEach(function(m){
 if(m.type=='attributes')paint(m.target);
 else{if(m.target.tagName=='STYLE')paint(m.target);m.addedNodes.forEach(tree)}})})
 .observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['style','fill','stroke','stop-color']});
function opts(attr,cur,list){return'<div class="seg">'+list.map(function(x){return'<button class="opt'+(cur==x[0]?' on':'')+'" '+attr+'="'+x[0]+'">'+x[1]+'</button>'}).join('')+'</div>'}
function inner(){var h=opts('data-skin',skin,[['main','پوسته اصلی'],['custom','دلخواه']]);
 if(skin=='custom'){var p=P();h+=EDIT.map(function(e){return'<label style="display:flex;align-items:center;justify-content:space-between;margin-top:10px;font-size:14px">'+e[1]+'<input type="color" data-pal="'+e[0]+'" value="'+p[e[0]].toLowerCase()+'" style="width:44px;height:32px;border:0;padding:0;background:none"></label>'}).join('')+
  '<button class="opt" data-skin="reset">بازنشانی رنگ‌های دلخواه</button>'}
 return h}
function redraw(){var a=document.getElementById('skinbox'),b=document.getElementById('bgbox');if(a)a.innerHTML=inner();if(b)b.innerHTML=opts('data-bg',bg,[['white','سفید'],['cream','کرم']])}
document.addEventListener('click',function(e){var b=e.target.closest('[data-skin],[data-bg]');if(!b)return;var v=b.dataset.skin;
 if(b.dataset.bg){bg=b.dataset.bg;save('masir_bg',bg)}
 else{if(v=='reset'){user={};save('masir_palette',user);v='custom'}skin=v;save('masir_skin',v)}
 apply();redraw()});
document.addEventListener('change',function(e){var k=e.target.dataset&&e.target.dataset.pal;if(!k)return;
 user[k]=e.target.value.toUpperCase();save('masir_palette',user);apply();redraw()});
window.MasirSkin={box:function(){return'<div class="sl2t">پوسته</div><div class="grp" id="skinbox">'+inner()+'</div><div class="sl2t">پس‌زمینه</div><div class="grp" id="bgbox">'+opts('data-bg',bg,[['white','سفید'],['cream','کرم']])+'</div>'},
 map:function(c){return same()?c:conv(c,false)}};
apply();
})();
