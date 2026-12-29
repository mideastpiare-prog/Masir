(function(){
var L=[['fa','فارسی'],['ar','العربية'],['en','English'],['zh','中文'],['hi','हिन्दी'],['es','Español'],['fr','Français'],['ru','Русский'],['ur','اردو'],['tr','Türkçe']];
var T=`سلام|سلام|Hello|你好|नमस्ते|Hola|Bonjour|Привет|سلام|Merhaba
خانه|الرئيسية|Home|首页|होम|Inicio|Accueil|Главная|ہوم|Ana sayfa
قرآن|القرآن|Quran|古兰经|क़ुरआन|Corán|Coran|Коран|قرآن|Kur'an
کاوش|استكشاف|Explore|探索|खोजें|Explorar|Explorer|Обзор|دریافت|Keşfet
بیشتر|المزيد|More|更多|और|Más|Plus|Ещё|مزید|Daha
تنظیمات|الإعدادات|Settings|设置|सेटिंग्स|Ajustes|Réglages|Настройки|ترتیبات|Ayarlar
برنامه روزانه|البرنامج اليومي|Daily plan|每日计划|दैनिक योजना|Plan diario|Programme du jour|План на день|روزانہ پروگرام|Günlük plan
برنامه امروز|برنامج اليوم|Today's plan|今日计划|आज की योजना|Plan de hoy|Programme d'aujourd'hui|План на сегодня|آج کا پروگرام|Bugünün planı
برنامه|البرنامج|Plan|计划|योजना|Plan|Programme|План|پروگرام|Plan
برنامه‌ها|البرامج|Plans|计划|योजनाएँ|Planes|Programmes|Планы|پروگرام|Planlar
نماز اول وقت|الصلاة في أول وقتها|Prayer on time|按时礼拜|समय पर नमाज़|Oración puntual|Prière à l'heure|Намаз вовремя|اول وقت نماز|Vaktinde namaz
تلاوت قرآن|تلاوة القرآن|Quran recitation|诵读古兰经|क़ुरआन पाठ|Recitar el Corán|Lecture du Coran|Чтение Корана|تلاوت قرآن|Kur'an tilaveti
ذکر خیر|الذكر|Remembrance|记主|ज़िक्र|Recuerdo de Dios|Invocation|Зикр|ذکر|Zikir
محاسبه نفس|محاسبة النفس|Self-reflection|自省|आत्मचिंतन|Examen de conciencia|Examen de conscience|Самоотчёт|محاسبہ نفس|Nefis muhasebesi
ثبت برنامه|حفظ البرنامج|Save plan|保存计划|योजना सहेजें|Guardar plan|Enregistrer|Сохранить план|پروگرام محفوظ کریں|Planı kaydet
چله‌نشینی|الأربعينية|40-day retreat|四十天修行|40 दिन साधना|Retiro de 40 días|Retraite de 40 jours|40 дней|چلہ|Çile (40 gün)
ترک گناه|ترك الذنوب|Quit sin|戒除罪过|पाप त्याग|Dejar el pecado|Quitter le péché|Отказ от греха|ترک گناہ|Günahı bırakma
مطالعه|المطالعة|Reading|阅读|अध्ययन|Lectura|Lecture|Чтение|مطالعہ|Okuma
ادامه مطالعه|متابعة القراءة|Continue reading|继续阅读|पढ़ना जारी रखें|Seguir leyendo|Continuer|Продолжить|مطالعہ جاری رکھیں|Okumaya devam
سوره‌ها|السور|Surahs|章节|सूरह|Suras|Sourates|Суры|سورتیں|Sureler
جزءها|الأجزاء|Juz|卷|पारे|Juz|Juz|Джузы|پارے|Cüzler
ذخیره‌شده‌ها|المحفوظات|Saved|收藏|सहेजे गए|Guardados|Enregistrés|Сохранённое|محفوظ شدہ|Kaydedilenler
ذخیره|حفظ|Save|保存|सहेजें|Guardar|Enregistrer|Сохранить|محفوظ کریں|Kaydet
اوقات شرعی|أوقات الصلاة|Prayer times|礼拜时间|नमाज़ का समय|Horarios de oración|Heures de prière|Время намаза|اوقات نماز|Namaz vakitleri
نمودار پیشرفت|مخطط التقدم|Progress chart|进度图|प्रगति चार्ट|Progreso|Progression|Прогресс|پیش رفت|İlerleme
مناسبت‌های مذهبی|المناسبات الدينية|Religious occasions|宗教节日|धार्मिक अवसर|Fechas religiosas|Fêtes religieuses|Религиозные даты|مذہبی مواقع|Dini günler
داستان زندگی علما|سير العلماء|Scholars' lives|学者生平|विद्वानों की जीवनी|Vidas de sabios|Vies des savants|Жизнь учёных|علما کی سوانح|Âlimlerin hayatı
یادآوری‌ها|التذكيرات|Reminders|提醒|रिमाइंडर|Recordatorios|Rappels|Напоминания|یاد دہانیاں|Hatırlatıcılar
داده‌ها|البيانات|Data|数据|डेटा|Datos|Données|Данные|ڈیٹا|Veriler
درباره برنامه|حول التطبيق|About|关于|ऐप के बारे में|Acerca de|À propos|О программе|ایپ کے بارے میں|Hakkında
عبادت و خودسازی|العبادة وتزكية النفس|Worship & growth|功修|इबादत|Adoración|Adoration|Поклонение|عبادت|İbadet
پوسته|المظهر|Theme|主题|थीम|Tema|Thème|Тема|تھیم|Tema
روشن|فاتح|Light|浅色|हल्का|Claro|Clair|Светлая|روشن|Açık
تاریک|داكن|Dark|深色|गहरा|Oscuro|Sombre|Тёмная|تاریک|Koyu
مثل گوشی|حسب الهاتف|System|跟随系统|सिस्टम|Sistema|Système|Системная|فون کے مطابق|Sistem
فونت قرآن|خط القرآن|Quran font|经文字体|क़ुरआन फ़ॉन्ट|Fuente del Corán|Police du Coran|Шрифт Корана|قرآنی فونٹ|Kur'an yazı tipi
مداحی|المدائح|Eulogies|颂词|मदाही|Elegías|Éloges|Мадхия|منقبت|Ağıtlar
ثبت وضعیت امروز|تسجيل اليوم|Log today|记录今天|आज दर्ज करें|Registrar hoy|Noter aujourd'hui|Отметить сегодня|آج درج کریں|Bugünü kaydet
شروع دوباره از صفر|البدء من جديد|Start over|重新开始|फिर शुरू करें|Empezar de nuevo|Recommencer|Начать заново|دوبارہ شروع کریں|Baştan başla
مشاهده جزئیات|عرض التفاصيل|Details|详情|विवरण|Detalles|Détails|Подробнее|تفصیل|Ayrıntılar`;
var D={};T.split('\n').forEach(function(l){var a=l.split('|');D[a[0]]=a});
var lang=localStorage.getItem('masir_lang'),orig=new WeakMap();
function idx(){for(var i=0;i<L.length;i++)if(L[i][0]==lang)return i;return 0}
function walk(root){var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),n,i=idx();
  while(n=w.nextNode()){var o=orig.get(n);if(o===undefined)o=n.nodeValue;var a=D[o.trim()];if(!a)continue;orig.set(n,o);var v=o.replace(o.trim(),a[i]);if(n.nodeValue!==v)n.nodeValue=v}}
var st=document.createElement('style');st.textContent='.qt{direction:rtl}#lp{position:fixed;inset:0;z-index:99;background:#1b4a35;display:flex;flex-direction:column;justify-content:center;gap:14px;padding:32px}#lp button{font:600 20px sans-serif;padding:18px;border:0;border-radius:16px;background:#f3ecdc;color:#1b4a35}';document.head.appendChild(st);
function apply(){var h=document.documentElement;h.lang=lang||'fa';h.dir=['fa','ar','ur'].indexOf(h.lang)>-1?'rtl':'ltr';walk(document.body)}
window.MasirLang={list:L,get:function(){return lang||'fa'},set:function(c){lang=c;localStorage.setItem('masir_lang',c);apply()}};
var q=[],t=0;
new MutationObserver(function(ms){ms.forEach(function(m){var e=m.target;if(!e.closest('#rbody,#feed'))q.push(e)});if(!t&&q.length)t=requestAnimationFrame(function(){t=0;q.splice(0).forEach(walk)})}).observe(document.body,{childList:true,subtree:true});
apply();
if(!lang){var p=document.createElement('div');p.id='lp';p.innerHTML=L.slice(0,3).map(function(x){return'<button data-l="'+x[0]+'">'+x[1]+'</button>'}).join('');document.body.appendChild(p);p.onclick=function(e){var b=e.target.closest('[data-l]');if(b){MasirLang.set(b.dataset.l);p.remove()}}}
})();
