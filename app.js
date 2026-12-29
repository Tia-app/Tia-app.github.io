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
 var tour=d.querySelector("[data-product-tour]");if(!tour)return;
 var slides=[
 {img:"/shot-hero-chats.svg",altFa:"گفتگوها و استوری‌ها در تیا",altEn:"Chats and stories in TIA",kFa:"گفتگوها",kEn:"Conversations",hFa:"گفتگوها در یک نگاه",hEn:"Every conversation at a glance",pFa:"چت‌ها، گروه‌ها و استوری‌ها را در یک فضای منظم دنبال کن.",pEn:"Keep chats, groups and stories together in one organized space."},
 {img:"/shot-ai-summary.svg",altFa:"خلاصه و ترجمه در دستیار تیا",altEn:"Summary and translation in TIA",kFa:"دستیار هوشمند",kEn:"AI assistant",hFa:"از پیام‌های بلند، نکته‌های مهم را بیرون بکش",hEn:"Find the key points in long conversations",pFa:"گفتگو را خلاصه کن و بدون خواندن تک‌تک پیام‌ها از موضوع جا نمان.",pEn:"Summarize a conversation and catch up without reading every message."},
 {img:"/shot-channels.svg",altFa:"نمای کانال‌های تیا",altEn:"TIA channels screen",kFa:"کانال‌ها",kEn:"Channels",hFa:"کانال‌ها و خبرها را دنبال کن",hEn:"Follow channels and updates",pFa:"پست‌ها را ببین و محتوای مهم را در دسترس نگه دار.",pEn:"Browse channel posts and keep important updates close."},
 {img:"/shot-story.svg",altFa:"نمای استوری در تیا",altEn:"Stories in TIA",kFa:"استوری",kEn:"Stories",hFa:"لحظه‌هایت را به اشتراک بگذار",hEn:"Share your moments",pFa:"استوری بگذار، واکنش بگیر و با دنبال‌کننده‌ها در ارتباط بمان.",pEn:"Post stories, get reactions and stay connected with followers."},
 {img:"/windows-ai.svg",altFa:"نسخه‌ی ویندوز تیا و دستیار هوشمند",altEn:"TIA for Windows with its assistant",kFa:"ویندوز",kEn:"Windows",hFa:"روی کامپیوتر هم همراهت است",hEn:"TIA is ready on your computer too",pFa:"نسخه‌ی ویندوز را نصب کن و در کنار موبایل، روی دسکتاپ هم ادامه بده.",pEn:"Install the Windows version and continue on desktop as well as mobile."}
 ];
 var image=tour.querySelector("[data-tour-image]"),counter=tour.querySelector("[data-tour-counter]"),kicker=tour.querySelector("[data-tour-kicker]"),step=tour.querySelector("[data-tour-step]"),heading=tour.querySelector("[data-tour-heading]"),desc=tour.querySelector("[data-tour-description]"),progress=tour.querySelector("[data-tour-progress]"),status=tour.querySelector("[data-tour-status]"),play=tour.querySelector("[data-tour-play]");
 var index=0,playing=false,elapsed=0,timer=null;
 var msg=lang==="en"?{play:"Play 30-second tour",pause:"Pause tour",done:"Tour complete. Press play to watch again.",ready:"Press play to begin. Each screen stays for 6 seconds.",paused:"Tour paused."}:{play:"پخش معرفی ۳۰ ثانیه‌ای",pause:"توقف معرفی",done:"معرفی تمام شد؛ برای تماشای دوباره پخش را بزن.",ready:"برای شروع، پخش را بزن. هر نما ۶ ثانیه نمایش داده می‌شود.",paused:"معرفی متوقف شد."};
 function render(){var s=slides[index];if(image){image.src=s.img;image.alt=lang==="en"?s.altEn:s.altFa}if(counter)counter.textContent=String(index+1).padStart(2,"0")+" / 05";if(kicker)kicker.textContent=lang==="en"?s.kEn:s.kFa;if(step)step.textContent=lang==="en"?"Step "+(index+1)+" · 6 seconds":"مرحله "+(index+1)+" · ۶ ثانیه";if(heading)heading.textContent=lang==="en"?s.hEn:s.hFa;if(desc)desc.textContent=lang==="en"?s.pEn:s.pFa;if(progress)progress.style.width=(playing?Math.min(100,elapsed/30000*100):0)+"%"}
 function stop(message){playing=false;if(timer)w.clearInterval(timer);timer=null;elapsed=0;if(play){play.textContent=msg.play;play.setAttribute("aria-pressed","false")}if(status)status.textContent=message||msg.paused;if(progress)progress.style.width="0%"}
 function nextFrame(){if(index===slides.length-1){index=0;stop(msg.done);render();return}index++;render()}
 function tick(){elapsed+=100;if(elapsed%6000===0)nextFrame();if(playing&&progress)progress.style.width=Math.min(100,elapsed/30000*100)+"%"}
 function start(){if(playing)return;playing=true;elapsed=0;if(play){play.textContent=msg.pause;play.setAttribute("aria-pressed","true")}if(status)status.textContent="";render();timer=w.setInterval(tick,100)}
 if(play)play.addEventListener("click",function(){playing?stop(msg.paused):start()});
 var prev=tour.querySelector("[data-tour-prev]"),next=tour.querySelector("[data-tour-next]");
 if(prev)prev.addEventListener("click",function(){stop(msg.paused);index=(index+slides.length-1)%slides.length;render()});
 if(next)next.addEventListener("click",function(){stop(msg.paused);index=(index+1)%slides.length;render()});
 d.addEventListener("visibilitychange",function(){if(d.hidden&&playing)stop(msg.paused)});
 render();
})();
