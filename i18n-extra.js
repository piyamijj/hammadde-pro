/* FA ek sözlüğü: i18n.js'ten ÖNCE yüklenir; uzun ifadeleri önce çevirir. Hesap kodu değişmez. */
(function(){
if((function(){try{return localStorage.getItem('lang')}catch(e){return null}})()!=='fa')return;
var FA={
'Parti (ton, girdi) – satın alınan':'محموله (تن، ورودی) – خریداری‌شده','Satış tonu (ton ürün)':'تناژ فروش (تن محصول)','Kazanç / ton (satış − maliyet)':'سود / تن (فروش − هزینه)','Toplam kazanç':'کل سود','Girdi partisi':'محموله ورودی','fire sonrası':'پس از ضایعات','ürün; parti kazancı':'محصول؛ سود محموله',
'Satış tonu üzerinden toplam':'جمع بر اساس تناژ فروش','Toplam maliyet = ':'کل هزینه = ','Satış geliri = ':'درآمد فروش = ','Toplam kazanç = ':'کل سود = ',' (satış − maliyet)':' (فروش − هزینه)','Satış tonu ':'تناژ فروش ',
'Fire sonrası verim':'بازده پس از ضایعات','ürün satmak için':'محصول برای فروش','t girdi gerekir':'تن ورودی لازم است','Alınan ':'خریداری‌شده ','t girdiden ':'تن ورودی ','t ürün çıkar':'تن محصول به دست می‌آید',
'Pozitif kazanç':'سود مثبت','Negatif kazanç':'سود منفی','ton satışta toplam':'تن فروش، مجموع','girdi partisinde':'تن ورودی، سود','Satış için gereken girdi (ton)':'ورودی لازم برای فروش (تن)','Fire sonrası satılabilir ürün (ton)':'محصول قابل فروش پس از ضایعات (تن)',
'Marj ve kazanç':'حاشیه و سود','Parti kazancı (girdi partisi)':'سود محموله (محموله ورودی)','Satış geliri (girdi partisi, ':'درآمد فروش (محموله ورودی، ','Toplam maliyet / ton ürün':'کل هزینه / تن محصول','USD/ton ürün':'دلار/تن محصول','PDF indir':'دانلود PDF','parti toplamı':'جمع محموله','alış fiyatı girin':'قیمت خرید را وارد کنید',
'Fire kaybı (alışa dahil, bilgi)':'زیان ضایعات (در خرید گنجانده، اطلاعاتی)','alış maliyetinin içinde, ayrıca eklenmez':'در هزینه خرید گنجانده شده، جداگانه اضافه نمی‌شود','Fire kaybı':'زیان ضایعات',
'İran çıkış maliyeti (B8) = alış + fire + fason':'هزینه خروج ایران (B8) = خرید + ضایعات + قراردادی','İran alış (B5)':'خرید ایران (B5)','Fason işçilik (B6)':'دستمزد قراردادی (B6)','Fire etkisi':'اثر ضایعات',
'Hammadde Pro – Maliyet ve marj raporu':'هامادده پرو – گزارش هزینه و حاشیه سود','Girdiler':'ورودی‌ها','Satılacak ürün (ton)':'محصول قابل فروش (تن)','Alış (USD/ton)':'خرید (دلار/تن)','Satış fiyatı (USD/ton)':'قیمت فروش (دلار/تن)',
'Katkı reçetesi (tahmini)':'دستورالعمل افزودنی (تخمینی)','KDV nakit bağlama (indirilebilir)':'نقد مسدودشده ارزش افزوده (قابل کسر)','Uyarılar':'هشدارها','Arbitraj özeti':'خلاصه آربیتراژ','Marj':'حاشیه سود',
'Fason ücreti, katkı reçetesi ve ek mali yük tahmini/doğrulanmamış varsayımlardır; fiyatlar kullanıcı listesi ve elle girişten gelir. Yatırım/hukuk danışmanlığı değildir.':'کارمزد قراردادی، دستورالعمل افزودنی و بار مالی اضافی فرض‌های تخمینی/تأییدنشده‌اند؛ قیمت‌ها از لیست کاربر و ورود دستی می‌آیند. مشاوره سرمایه‌گذاری/حقوقی نیست.'
};
var keys=Object.keys(FA).sort(function(a,b){return b.length-a.length});
function tx(s){if(!s)return s;var o=s;for(var i=0;i<keys.length;i++){if(o.indexOf(keys[i])>-1)o=o.split(keys[i]).join(FA[keys[i]]);}return o;}
var EX={'Tür':'نوع','Renk':'رنگ','KDV':'ارزش افزوده'};
function walk(n){
 if(n.nodeType===3){var p=n.parentNode&&n.parentNode.nodeName;if(p==='SCRIPT'||p==='STYLE')return;var t=EX[n.nodeValue.trim()]||tx(n.nodeValue);if(t!==n.nodeValue)n.nodeValue=t;return;}
 if(n.nodeType!==1||n.nodeName==='SCRIPT'||n.nodeName==='STYLE')return;
 for(var c=n.firstChild;c;c=c.nextSibling)walk(c);
}
function go(){walk(document.body);var busy=false;new MutationObserver(function(ms){if(busy)return;busy=true;ms.forEach(function(m){if(m.type==='characterData')walk(m.target);m.addedNodes.forEach(walk);});busy=false;}).observe(document.body,{childList:true,characterData:true,subtree:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
