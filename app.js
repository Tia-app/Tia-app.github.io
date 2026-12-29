(function(){var d=document,h=d.documentElement,t=d.getElementById('theme');
if(t){t.addEventListener('click',function(){var n=h.dataset.theme==='light'?'dark':'light';h.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}})}
var m=d.getElementById('menu'),n=d.getElementById('links');
if(m&&n){m.addEventListener('click',function(){var o=n.classList.toggle('open');m.setAttribute('aria-expanded',o?'true':'false')})}
d.querySelectorAll('[data-lang]').forEach(function(a){a.addEventListener('click',function(){try{localStorage.setItem('lang',a.getAttribute('data-lang'))}catch(e){}})});
var r=d.querySelectorAll('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});r.forEach(function(e){io.observe(e)})}else{r.forEach(function(e){e.classList.add('in')})}
})();

/* TIA interactive preview, product tour and device-aware download */
(function(){
 var d=document,w=window,lang=(d.documentElement.lang||"fa").slice(0,2);
 var sample={
  fa:{summary:["خلاصه‌ی گفتگو","جلسه فردا ساعت ۱۱ برگزار می‌شود. سارا طرح اولیه و تقسیم وظایف را بررسی می‌کند؛ فایل‌های مرجع امشب ارسال می‌شوند و خروجی نهایی پنج‌شنبه آماده خواهد شد."],translate:["ترجمه‌ی پیام نمونه","«برای جلسه‌ی فردا، بیایید پیش‌نویس اولیه را مرور کنیم و بعد وظایف هر نفر را مشخص کنیم.»"],transcript:["متن ویس نمونه","سلام، فقط یادآوری کنم که جلسه فردا ساعت یازده شروع می‌شود. لطفاً فایل‌های نهایی را قبل از جلسه در گروه بفرستید."]},
  en:{summary:["Conversation summary","The meeting is tomorrow at 11. Sarah will review the first draft and assign tasks; reference files will be sent tonight and the final version is due Thursday."],translate:["Translation · Persian to English","The meeting starts tomorrow at 11. Please send the final files before the meeting."],transcript:["Sample voice transcription","Hi, just a reminder that tomorrow’s meeting starts at eleven. Please share the final files in the group before the meeting."]}
 };
 d.querySelectorAll("[data-demo-action]").forEach(function(btn){btn.addEventListener("click",function(){
  var pair=(sample[lang]||sample.fa)[btn.getAttribute("data-demo-action")];if(!pair)return;
  d.querySelectorAll("[data-demo-action]").forEach(function(b){var on=b===btn;b.classList.toggle("is-active",on);b.setAttribute("aria-pressed",on?"true":"false")});
  var label=d.querySelector("[data-demo-label]"),out=d.querySelector("[data-demo-output]");if(label)label.textContent=pair[0];if(out)out.textContent=pair[1];
 })});
 var ua=(w.navigator.userAgent||"")+" "+(w.navigator.platform||""),platform="other",target=lang==="en"?"/en/download":"/download",cta=lang==="en"?"Choose a version":"انتخاب نسخه",note=lang==="en"?"Choose Windows, Android or the web version.":"نسخه‌ی ویندوز، اندروید یا وب را انتخاب کن.";
 if(/Android/i.test(ua)){platform="android";target="https://myket.ir/app/com.example.tia";cta=lang==="en"?"Get TIA for Android":"دریافت تیا برای اندروید";note=lang==="en"?"Android detected. TIA is available from Myket.":"دستگاه اندرویدی تشخیص داده شد؛ دریافت تیا از مایکت."}
 else if(/Windows/i.test(ua)){platform="windows";target="https://github.com/taha201324/tia-releases/releases/download/v1.4.0/Tia-Windows-Setup.zip";cta=lang==="en"?"Download TIA for Windows":"دانلود تیا برای ویندوز";note=lang==="en"?"Windows detected. Download the Windows 10/11 package.":"ویندوز تشخیص داده شد؛ بسته‌ی مخصوص ویندوز ۱۰ و ۱۱."}
 else if(/iPhone|iPad|iPod/i.test(ua)){platform="ios";target="/app/";cta=lang==="en"?"Open TIA in your browser":"باز کردن تیا در مرورگر";note=lang==="en"?"Open the web version in your browser.":"نسخه‌ی مخصوص iOS در این صفحه فهرست نشده؛ نسخه‌ی وب را باز کن."}
 d.querySelectorAll("[data-smart-download]").forEach(function(a){a.href=target;a.textContent=cta;a.setAttribute("data-tia-platform",platform)});
 d.querySelectorAll("[data-smart-download-note]").forEach(function(p){p.textContent=note});
 // Dispatch a local conversion event only. No cookie, identifier or network request is used.
 d.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-tia-track]");if(!a)return;try{w.dispatchEvent(new CustomEvent("tia:conversion",{detail:{event:a.getAttribute("data-tia-track"),platform:a.getAttribute("data-tia-platform")||platform}}))}catch(_){}});

})();
