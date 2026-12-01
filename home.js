const nav=document.querySelector('.nav'),toggle=document.querySelector('.menu-toggle');toggle?.addEventListener('click',()=>{nav.classList.toggle('open');toggle.setAttribute('aria-expanded',nav.classList.contains('open'))});
const canvas=document.getElementById('portraitCanvas'),ctx=canvas.getContext('2d');let w,h,particles=[];
function resize(){const r=canvas.getBoundingClientRect();w=canvas.width=r.width*devicePixelRatio;h=canvas.height=r.height*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);w=r.width;h=r.height;particles=Array.from({length:75},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*2+0.5,v:Math.random()*.45+.15,a:Math.random()*6.28}))}
window.addEventListener('resize',resize);resize();
function draw(){ctx.clearRect(0,0,w,h);let cx=w/2,cy=h/2;
particles.forEach(p=>{p.y-=p.v;if(p.y<0)p.y=h;p.x+=Math.sin(p.a+=.008)*.25;ctx.fillStyle=`rgba(126,190,255,${.18+p.r*.12})`;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill()});
const pulse=1+Math.sin(Date.now()*.0012)*.025;
ctx.save();ctx.translate(cx,cy);ctx.scale(pulse,pulse);
const g=ctx.createRadialGradient(0,-15,8,0,0,110);g.addColorStop(0,'#8edfff');g.addColorStop(.45,'#5b85d8');g.addColorStop(1,'#202b57');
ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,0,90,115,0,0,Math.PI*2);ctx.fill();
ctx.fillStyle='#111a31';ctx.beginPath();ctx.ellipse(0,-55,77,58,0,Math.PI,Math.PI*2);ctx.fill();ctx.fillRect(-72,-54,144,30);
ctx.fillStyle='#a8c8ff';ctx.beginPath();ctx.ellipse(-29,-8,5,3,0,0,Math.PI*2);ctx.ellipse(29,-8,5,3,0,0,Math.PI*2);ctx.fill();
ctx.strokeStyle='#d0e8ff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,28,18,.15,Math.PI-.15);ctx.stroke();
ctx.restore();
ctx.strokeStyle='rgba(120,180,255,.25)';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(cx,cy,130,48,-.4,0,Math.PI*2);ctx.stroke();
const t=Date.now()*.0005;ctx.fillStyle='#8ceaff';ctx.beginPath();ctx.arc(cx+130*Math.cos(t),cy+48*Math.sin(t-.4),4,0,Math.PI*2);ctx.fill();requestAnimationFrame(draw)}
draw();
