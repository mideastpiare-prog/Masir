/* روی اندروید، پخش ریلز به سرویس بومی سپرده می‌شود تا در پس‌زمینه ادامه یابد */
window.NativeAudio=function(queue){
  var C=window.Capacitor,P=C&&C.isNativePlatform&&C.isNativePlatform()&&C.Plugins.Player;
  if(!P)return null;
  var src='',sent='',pos=0,dur=0,paused=true,loop=false,muted=false;
  var a={native:true,external:false,preload:'',
    get src(){return src},set src(v){src=v;sent='';pos=dur=0},
    get paused(){return paused},get duration(){return dur},
    get currentTime(){return pos},set currentTime(v){pos=v;P.control({action:'seek',position:v})},
    get loop(){return loop},set loop(v){loop=v;P.control({loop:v})},
    get muted(){return muted},set muted(v){muted=v;P.control({muted:v})},
    getAttribute:function(){return src||null},removeAttribute:function(){src=sent=''},load:function(){},
    play:function(){
      a.external=false;paused=false;
      if(sent===src)return P.control({action:'resume'});
      sent=src;var q=queue(),i=q.findIndex(function(x){return x.url===src});
      if(a.onplay)a.onplay();
      P.control({loop:loop,muted:muted});
      return P.play({items:q,index:Math.max(0,i)});
    },
    pause:function(){if(!src)return;paused=true;P.control({action:'pause'});if(a.onpause)a.onpause()},
    sync:function(){if(sent)P.queue({items:queue()})}
  };
  function apply(s){
    if(s.url&&window.MasirQA&&MasirQA.owns(s.url)){
      a.external=s.playing;paused=true;sent='';if(a.onforeign)a.onforeign();return}
    if(!src){a.external=!!s.url&&s.playing;return}
    if(s.url&&s.url!==src){
      if(s.event!=='track'&&s.event!=='state')return;
      src=sent=s.url;if(a.ontrack)a.ontrack(s.url);
    }
    pos=s.position;dur=s.duration;
    var f={play:'onplaying',pause:'onpause',waiting:'onwaiting',time:'ontimeupdate',error:'onerror',ended:'onended'}[s.event];
    if(s.event!=='track'&&s.event!=='waiting')paused=!s.playing;
    if(s.event==='play'&&a.onplay)a.onplay();
    if(s.event==='state'&&a.onpause)a.onpause();
    if(f&&a[f])a[f]();
  }
  P.addListener('player',apply);
  P.state().then(apply);
  document.addEventListener('visibilitychange',function(){if(!document.hidden)P.state().then(apply)});
  return a;
};
