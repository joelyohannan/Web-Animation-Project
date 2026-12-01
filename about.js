document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav-links');
 if(toggle&&nav) toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
 const items=document.querySelectorAll('.reveal');
 if('IntersectionObserver' in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.12});items.forEach(el=>io.observe(el));}else items.forEach(el=>el.classList.add('visible'));
});

document.addEventListener('DOMContentLoaded',()=>{
 const canvas=document.getElementById('natureCanvas');if(!canvas)return;
 const ctx=canvas.getContext('2d');let frame=0;
 function draw(){const w=canvas.width,h=canvas.height;ctx.clearRect(0,0,w,h);
 const sky=ctx.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#a9c9c6');sky.addColorStop(1,'#f1e9cf');ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
 ctx.fillStyle='#91aa91';ctx.beginPath();ctx.moveTo(0,h*.68);ctx.lineTo(w*.22,h*.28);ctx.lineTo(w*.43,h*.68);ctx.lineTo(w*.66,h*.35);ctx.lineTo(w,h*.72);ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.fill();
 ctx.fillStyle='#557a62';ctx.beginPath();ctx.moveTo(0,h*.8);ctx.quadraticCurveTo(w*.45,h*.53,w,h*.82);ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.fill();
 ctx.fillStyle='rgba(255,245,195,.9)';ctx.beginPath();ctx.arc(w*.78,h*.22,Math.min(w,h)*(.075+.008*Math.sin(frame/20)),0,Math.PI*2);ctx.fill();
 ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=3;for(let i=0;i<5;i++){let x=(frame*1.1+i*150)%(w+40)-20;ctx.beginPath();ctx.moveTo(x,h*.18+i*9);ctx.lineTo(x+20,h*.18+i*9);ctx.stroke();}
 frame++;requestAnimationFrame(draw)}
 draw();
});
