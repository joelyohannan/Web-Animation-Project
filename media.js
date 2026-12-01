document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav-links');
 if(toggle&&nav) toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
 const items=document.querySelectorAll('.reveal');
 if('IntersectionObserver' in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.12});items.forEach(el=>io.observe(el));}else items.forEach(el=>el.classList.add('visible'));
});

document.addEventListener('DOMContentLoaded',()=>{
 const canvas=document.getElementById('natureCanvas');
 if(!canvas)return;
 const ctx=canvas.getContext('2d');
 const W=canvas.width,H=canvas.height;
 let t=0,raf=0;
 const clouds=[{x:90,y:78,s:1.0},{x:430,y:108,s:.72},{x:760,y:65,s:.9}];
 const motes=Array.from({length:24},(_,i)=>({x:(i*137)%W,y:190+(i*47)%170,r:1+(i%3)*.55,v:.18+(i%5)*.06}));
 function cloud(x,y,s){
   ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='rgba(255,255,255,.55)';
   ctx.beginPath();ctx.arc(0,8,22,0,Math.PI*2);ctx.arc(24,0,29,0,Math.PI*2);ctx.arc(53,10,20,0,Math.PI*2);ctx.arc(29,17,24,0,Math.PI*2);ctx.fill();ctx.restore();
 }
 function ridge(points,color){
   ctx.beginPath();ctx.moveTo(0,H);
   points.forEach(([x,y])=>ctx.lineTo(x,y));
   ctx.lineTo(W,H);ctx.closePath();ctx.fillStyle=color;ctx.fill();
 }
 function tree(x,base,size,color){
   ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(x,base-size);ctx.lineTo(x-size*.48,base-size*.38);
   ctx.lineTo(x-size*.23,base-size*.38);ctx.lineTo(x-size*.62,base-size*.05);
   ctx.lineTo(x+size*.62,base-size*.05);ctx.lineTo(x+size*.23,base-size*.38);
   ctx.lineTo(x+size*.48,base-size*.38);ctx.closePath();ctx.fill();
   ctx.fillRect(x-size*.055,base-size*.08,size*.11,size*.24);
 }
 function draw(){
   const sky=ctx.createLinearGradient(0,0,0,H);
   sky.addColorStop(0,'#9ebfbd');sky.addColorStop(.55,'#d9dfd0');sky.addColorStop(1,'#f2e8ce');
   ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);
   // warm late-afternoon glow
   const glow=ctx.createRadialGradient(760,118,8,760,118,190);
   glow.addColorStop(0,'rgba(255,238,184,.55)');glow.addColorStop(1,'rgba(255,238,184,0)');
   ctx.fillStyle=glow;ctx.fillRect(550,0,410,330);
   ctx.fillStyle='#fff0c5';ctx.beginPath();ctx.arc(760,118,35+Math.sin(t*.018)*1.8,0,Math.PI*2);ctx.fill();
   clouds.forEach(c=>{cloud(c.x,c.y,c.s);c.x+=.19*c.s;if(c.x>W+85)c.x=-100});
   // far snowy peaks
   ridge([[0,260],[105,155],[165,218],[260,105],[345,224],[455,142],[540,226],[650,125],[760,230],[865,158],[960,250]],'#9aafa9');
   ctx.fillStyle='rgba(248,248,232,.82)';
   [[260,105,31],[455,142,23],[650,125,28],[865,158,20]].forEach(([x,y,r])=>{
     ctx.beginPath();ctx.moveTo(x-r,y+r*.78);ctx.lineTo(x,y);ctx.lineTo(x+r,y+r*.8);ctx.lineTo(x+r*.35,y+r*.55);ctx.lineTo(x,y+r*.72);ctx.lineTo(x-r*.32,y+r*.5);ctx.closePath();ctx.fill();
   });
   ridge([[0,305],[115,210],[205,294],[350,190],[470,305],[600,218],[735,305],[850,218],[960,300]],'#718f7d');
   ridge([[0,340],[150,270],[275,335],[430,255],[565,345],[720,265],[850,335],[960,285]],'#557964');
   // lake / river
   const water=ctx.createLinearGradient(0,315,0,H);water.addColorStop(0,'#8eaaa0');water.addColorStop(1,'#496f68');
   ctx.fillStyle=water;ctx.fillRect(0,315,W,H-315);
   // soft reflections
   for(let i=0;i<38;i++){
     const x=(i*79+(t*(.45+(i%4)*.12)))%(W+70)-35;
     const y=333+(i*17)%82;
     const len=18+(i%6)*10;
     ctx.strokeStyle=`rgba(235,239,216,${.10+(i%4)*.035})`;ctx.lineWidth=1+(i%2);
     ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+len*.5,y+Math.sin(t*.025+i)*2,x+len,y);ctx.stroke();
   }
   // dark forest edges, framing the scene
   for(let i=0;i<17;i++){
     const x=i*27-4;tree(x,380+(i%3)*10,65+(i%4)*13,'#365b4c');
   }
   for(let i=0;i<16;i++){
     const x=W-i*30+3;tree(x,386+(i%4)*8,72+(i%3)*15,'#315747');
   }
   // floating pollen / firefly-like light
   motes.forEach(m=>{
     m.x+=m.v;if(m.x>W+5)m.x=-5;
     m.y+=Math.sin(t*.02+m.x*.015)*.12;
     ctx.fillStyle='rgba(255,244,195,.72)';ctx.beginPath();ctx.arc(m.x,m.y,m.r,0,Math.PI*2);ctx.fill();
   });
   // gentle foreground vignette
   const vignette=ctx.createLinearGradient(0,H-60,0,H);
   vignette.addColorStop(0,'rgba(28,59,47,0)');vignette.addColorStop(1,'rgba(28,59,47,.16)');
   ctx.fillStyle=vignette;ctx.fillRect(0,H-60,W,60);
   t++;raf=requestAnimationFrame(draw);
 }
 draw();
 document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf)}else{cancelAnimationFrame(raf);draw()}});
});
