/* جشن نسخه‌ی تازه: کاغذرنگی سه‌بعدی + کارت «نسخه‌ی جدید رسید» */
(function(){
  var d=document,w=window,VER='3.1.0';
  var en=(d.documentElement.lang||'fa').slice(0,2)==='en';
  var T=en?{title:'TIA '+VER+' is here!',sub:'Channel comments, dice and darts, message effects, chat swipes and more.',dl:'Download',news:'What’s new',close:'Close',again:'Celebrate again'}
          :{title:'تیا '+VER+' رسید!',sub:'نظر زیر پست کانال، تاس و دارت، جلوه‌های پیام، کشیدن گفتگو و کلی تازه‌ی دیگر.',dl:'دانلود',news:'تازه‌ها',close:'بستن',again:'دوباره جشن بگیر'};
  var reduce=w.matchMedia&&w.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var colors=['#f43f5e','#f59e0b','#facc15','#34d399','#22d3ee','#4f8cff','#8b7bff','#ec4899'];
  var running=false;

  function confetti(){
    if(reduce||running)return;
    running=true;
    var c=d.createElement('canvas');c.className='party-cv';c.setAttribute('aria-hidden','true');d.body.appendChild(c);
    var x=c.getContext('2d'),W,H,dpr=Math.min(w.devicePixelRatio||1,2);
    function size(){W=w.innerWidth;H=w.innerHeight;c.width=W*dpr;c.height=H*dpr}
    size();w.addEventListener('resize',size);
    var F=600,N=W<700?170:320,P=[];
    function rnd(a,b){return a+Math.random()*(b-a)}
    for(var i=0;i<N;i++){
      var burst=i<N*0.45,side=i%2?1:-1;
      P.push({
        x:burst?side*W*0.5:rnd(-W*0.7,W*0.7), y:burst?H*0.35:rnd(-H*1.6,-H*0.55), z:rnd(-250,450),
        vx:burst?-side*rnd(3,11):rnd(-1,1), vy:burst?rnd(-17,-6):rnd(1,3), vz:rnd(-2,2),
        rx:rnd(0,6.28),ry:rnd(0,6.28),rz:rnd(0,6.28), sx:rnd(.05,.18),sy:rnd(.04,.14),sz:rnd(-.08,.08),
        w:rnd(8,15),h:rnd(5,10),c:colors[i%colors.length],ribbon:i%11===0
      });
    }
    var start=performance.now(),last=start;
    function frame(now){
      var k=Math.min((now-last)/16.7,3);last=now;
      var age=now-start;
      x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H);
      x.globalAlpha=age>5500?Math.max(0,1-(age-5500)/1500):1;
      P.sort(function(a,b){return b.z-a.z});
      for(var i=0;i<P.length;i++){
        var p=P[i];
        p.vy+=0.18*k;p.vx*=Math.pow(.985,k);if(p.vy>3.4)p.vy=3.4;
        p.x+=(p.vx+Math.sin(p.rx)*0.8)*k;p.y+=p.vy*k;p.z+=p.vz*k;
        p.rx+=p.sx*k;p.ry+=p.sy*k;p.rz+=p.sz*k;
        var s=F/(F+p.z),X=W/2+p.x*s,Y=H/2+p.y*s;
        if(Y>H+40||X<-60||X>W+60)continue;
        x.save();x.translate(X,Y);x.rotate(p.rz);x.scale(s*Math.cos(p.ry),s*Math.cos(p.rx));
        x.fillStyle=p.c;
        var ww=p.ribbon?p.w*0.35:p.w,hh=p.ribbon?p.h*4:p.h;
        x.fillRect(-ww/2,-hh/2,ww,hh);
        if(Math.cos(p.rx)*Math.cos(p.ry)<0){x.fillStyle='rgba(0,0,0,.28)';x.fillRect(-ww/2,-hh/2,ww,hh)}
        x.restore();
      }
      if(age<7000)w.requestAnimationFrame(frame);
      else{w.removeEventListener('resize',size);c.remove();running=false}
    }
    w.requestAnimationFrame(frame);
  }

  function card(){
    if(d.querySelector('.party-card'))return;
    var base=en?'/en':'';
    var el=d.createElement('aside');el.className='party-card';el.setAttribute('role','status');
    el.innerHTML='<button type="button" class="party-x" aria-label="'+T.close+'">×</button>'
      +'<div class="party-cake" aria-hidden="true">🎂</div><div><b>'+T.title+'</b><p>'+T.sub+'</p>'
      +'<div class="party-acts"><a class="btn btn-p btn-s" href="'+base+'/download">'+T.dl+'</a><a class="btn btn-g btn-s" href="'+base+'/changelog">'+T.news+'</a></div></div>';
    d.body.appendChild(el);
    el.querySelector('.party-x').addEventListener('click',function(){el.remove()});
  }

  var again=d.createElement('button');again.type='button';again.className='party-again';again.textContent='🎉';
  again.setAttribute('aria-label',T.again);again.title=T.again;
  again.addEventListener('click',function(){card();confetti()});
  d.body.appendChild(again);

  var seen=false;
  try{seen=sessionStorage.getItem('party')===VER;sessionStorage.setItem('party',VER)}catch(e){}
  if(!seen)setTimeout(function(){confetti();card()},600);
})();
