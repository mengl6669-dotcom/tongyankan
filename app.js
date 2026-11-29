const menu=document.querySelector('.menu');menu.addEventListener('click',()=>{const open=document.querySelector('nav').classList.toggle('open');menu.setAttribute('aria-expanded',open)});const canvas=document.querySelector('#portal');if(canvas){const ctx=canvas.getContext('2d');let w,h,dpr=Math.min(devicePixelRatio||1,2);function resize(){w=canvas.clientWidth;h=canvas.clientHeight;canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}resize();window.addEventListener('resize',resize);const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;let tick=0;function frame(){ctx.clearRect(0,0,w,h);const x=w*.70,y=h*.48,r=Math.min(w*.37,h*.48);const glow=ctx.createRadialGradient(x,y,1,x,y,r*1.45);glow.addColorStop(0,'#77a8a020');glow.addColorStop(.45,'#508d8620');glow.addColorStop(1,'#07151800');ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);ctx.save();ctx.translate(x,y);ctx.rotate(-.18);for(let i=0;i<96;i++){ctx.beginPath();for(let j=0;j<=200;j++){let a=j/200*Math.PI*2;let rr=r*(.46+i/130)+Math.sin(a*3+tick*.002+i*.10)*r*.065+Math.cos(a*7-tick*.001+i*.02)*r*.018;let px=Math.cos(a)*rr*(.78+Math.sin(i*.035)*.16),py=Math.sin(a)*rr; j?ctx.lineTo(px,py):ctx.moveTo(px,py)}ctx.strokeStyle=i%5===0?'rgba(206,171,119,.32)':'rgba(125,185,174,.14)';ctx.lineWidth=i%5===0?.8:.55;ctx.stroke()}ctx.restore();for(let i=0;i<45;i++){let px=(Math.sin(i*41.3)*.5+.5)*w,py=(Math.cos(i*27.7)*.5+.5)*h;ctx.fillStyle='rgba(215,204,174,'+(.1+.15*(Math.sin(tick*.008+i)*.5+.5))+')';ctx.beginPath();ctx.arc(px,py,i%7===0?1.3:.6,0,Math.PI*2);ctx.fill()}tick++;if(!reduced&&!document.hidden)requestAnimationFrame(frame)}frame();document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!reduced)frame()})}
const picker = document.querySelector('.locale-picker');
if (picker) {
  const updateLinks = () => {
    for (const link of picker.querySelectorAll('a')) {
      const target = new URL(link.href);
      target.search = location.search;
      target.hash = location.hash;
      link.href = target.href;
    }
  };
  updateLinks();
  window.addEventListener('hashchange', updateLinks);
  document.addEventListener('click', event => {
    if (!picker.contains(event.target)) picker.open = false;
  });
  picker.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      picker.open = false;
      picker.querySelector('summary').focus();
    }
  });
}
