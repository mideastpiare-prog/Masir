(function(){
var B=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.Bars,g=function(i){return document.getElementById(i)};
function msg(t){g('iomsg').textContent=t}
g('quit').onclick=function(){if(B&&B.quit)B.quit();else window.close()};
g('exp').onclick=function(){
  var d={};for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k!='masir_pin')d[k]=localStorage.getItem(k)}
  var text=JSON.stringify({app:'masir',data:d}),name='masir-backup-'+new Date().toISOString().slice(0,10)+'.json';
  if(B&&B.saveFile)B.saveFile({name:name,text:text}).then(function(){msg('فایل پشتیبان ذخیره شد.')},function(){msg('ذخیره انجام نشد.')});
  else{var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text]));a.download=name;a.click()}};
g('imp').onchange=function(){var f=this.files[0],el=this;if(!f)return;f.text().then(function(t){
  var o=JSON.parse(t);if(o.app!='masir'||!o.data)throw 0;
  Object.keys(o.data).forEach(function(k){if(k!='masir_pin')localStorage.setItem(k,o.data[k])});
  Storage.prototype.setItem=function(){};location.reload()}).catch(function(){msg('این فایل پشتیبان معتبر نیست.')});el.value=''};
})();
