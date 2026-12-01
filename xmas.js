/* Christmas theme — remove the <script> tag to switch it off */
(function(){
  function boot(){
    var meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content='#0B1A14';
    if(document.title.indexOf('🎄')<0)document.title='🎄 '+document.title;

    var h1=document.querySelector('h1');
    if(h1){
      var target=h1.querySelector('.gradient-text');
      if(target){
        var wrap=document.createElement('span');wrap.className='xmas-wrap';
        target.parentNode.insertBefore(wrap,target);
        var hat=document.createElement('span');hat.className='xmas-hat';hat.setAttribute('aria-hidden','true');
        wrap.appendChild(hat);wrap.appendChild(target);
      }else{
        h1.classList.add('xmas-wrap');
        var hat2=document.createElement('span');hat2.className='xmas-hat';hat2.setAttribute('aria-hidden','true');
        h1.insertBefore(hat2,h1.firstChild);
      }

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
    var N=W<700?22:40;
    for(var i=0;i<N;i++)fl.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.8+.8,s:Math.random()*.7+.4,p:Math.random()*6.28,d:Math.random()*.5+.2});
    var t=0,run=true,last=0;
    document.addEventListener('visibilitychange',function(){run=!document.hidden;if(run)requestAnimationFrame(loop);});
    function loop(ts){
      if(!run)return;requestAnimationFrame(loop);
      if(ts-last<33)return;last=ts;
      t+=.02;x.clearRect(0,0,W,H);x.fillStyle='rgba(255,255,255,.8)';x.beginPath();
      for(var i=0;i<fl.length;i++){var f=fl[i];f.y+=f.s*2;f.x+=Math.sin(t+f.p)*f.d*2;
        if(f.y>H+5){f.y=-5;f.x=Math.random()*W;}
        x.moveTo(f.x+f.r,f.y);x.arc(f.x,f.y,f.r,0,6.283);}
      x.fill();
    }
    requestAnimationFrame(loop);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
