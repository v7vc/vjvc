/* Christmas theme — remove the <script> tag to switch it off */
(function(){
  function boot(){
    var meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content='#0B1A14';
    if(document.title.indexOf('🎄')<0)document.title='🎄 '+document.title;

    var h1=document.querySelector('h1');
    if(h1){
      var target=h1.querySelector('.gradient-text')||h1;
      target.classList.add('xmas-hat');

      var host=h1.closest('.hero')||h1.closest('section,header');
      if(host&&host!==document.body&&host.clientWidth>200){
        host.classList.add('xmas-host');
        var cols=['#E63946','#FFD166','#2FBF71','#4CC9F0','#FF8FAB'];
        var n=Math.max(8,Math.min(22,Math.round(host.clientWidth/48)));
        var w=document.createElement('div');w.className='xmas-lights';w.setAttribute('aria-hidden','true');
        for(var i=0;i<n;i++){var b=document.createElement('i');
          b.style.setProperty('--c',cols[i%cols.length]);b.style.setProperty('--d',(i*0.37%2.4).toFixed(2)+'s');w.appendChild(b);}
        host.appendChild(w);
      }

      var g=document.createElement('div');g.className='xmas-greet';
      var cs=getComputedStyle(h1);
      if(cs.textAlign==='center'||cs.alignSelf==='center'||(h1.parentElement&&getComputedStyle(h1.parentElement).alignItems==='center'))g.classList.add('center');
      var setG=function(){g.textContent=document.documentElement.lang==='fa'?'🎄 کریسمس مبارک و سال نو میلادی مبارک':'🎄 Merry Christmas & Happy New Year';};
      setG();h1.after(g);
      new MutationObserver(setG).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    }

    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    var c=document.createElement('canvas');c.id='xmas-snow';c.setAttribute('aria-hidden','true');document.body.appendChild(c);
    var x=c.getContext('2d'),W,H,dpr=Math.min(devicePixelRatio||1,2),fl=[];
    function size(){W=innerWidth;H=innerHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);}
    size();addEventListener('resize',size);
    var N=Math.round(Math.min(120,Math.max(40,W/12)));
    for(var i=0;i<N;i++)fl.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.6+.8,s:Math.random()*.9+.35,p:Math.random()*6.28,d:Math.random()*.6+.2});
    var t=0,run=true;
    document.addEventListener('visibilitychange',function(){run=!document.hidden;if(run)loop();});
    function loop(){
      if(!run)return;t+=.01;x.clearRect(0,0,W,H);x.fillStyle='#fff';
      for(var i=0;i<fl.length;i++){var f=fl[i];f.y+=f.s;f.x+=Math.sin(t+f.p)*f.d;
        if(f.y>H+5){f.y=-5;f.x=Math.random()*W;}
        x.globalAlpha=.35+f.r/4.5;x.beginPath();x.arc(f.x,f.y,f.r,0,6.283);x.fill();}
      requestAnimationFrame(loop);
    }
    loop();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
