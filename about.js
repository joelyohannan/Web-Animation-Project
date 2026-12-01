// About page JavaScript

// Mobile navigation and gentle scroll-in effects.
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav-links');
if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));
}
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(item => revealObserver.observe(item));


// Draws a moving night-time mountain scene using the HTML5 Canvas API.
function startLandscape(canvasId, seedOffset) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width = 0, height = 0, frame = 0, animationId;
  const clouds = [
    { x: .12, y: .22, s: .85, speed: .00020 },
    { x: .68, y: .16, s: 1.15, speed: .00013 },
    { x: .42, y: .31, s: .62, speed: .00017 }
  ];
  const lights = Array.from({ length: 24 }, (_, i) => ({
    x: ((i * 47 + seedOffset * 19) % 97) / 100,
    y: .55 + ((i * 29) % 39) / 100,
    phase: i * 1.7,
    size: 1 + (i % 3) * .55
  }));
  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(280, rect.width);
    height = Math.max(200, rect.height);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function cloud(x, y, scale) {
    ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
    ctx.fillStyle = 'rgba(218,230,218,.18)';
    ctx.beginPath(); ctx.arc(0,8,17,Math.PI*.5,Math.PI*1.5);
    ctx.arc(20,-1,22,Math.PI,Math.PI*1.85); ctx.arc(43,8,16,Math.PI*1.5,Math.PI*.5);
    ctx.closePath(); ctx.fill(); ctx.restore();
  }
  function mountain(points, color) {
    ctx.beginPath(); ctx.moveTo(points[0][0]*width,height);
    points.forEach(point => ctx.lineTo(point[0]*width,point[1]*height));
    ctx.lineTo(width,height); ctx.closePath(); ctx.fillStyle=color; ctx.fill();
  }
  function draw() {
    frame++;
    const sky = ctx.createLinearGradient(0,0,0,height);
    sky.addColorStop(0,'#152f32'); sky.addColorStop(.58,'#52766d'); sky.addColorStop(1,'#b2b99a');
    ctx.fillStyle=sky; ctx.fillRect(0,0,width,height);
    const glow=ctx.createRadialGradient(width*.78,height*.22,3,width*.78,height*.22,height*.25);
    glow.addColorStop(0,'rgba(239,235,195,.23)'); glow.addColorStop(1,'rgba(239,235,195,0)');
    ctx.fillStyle=glow; ctx.fillRect(0,0,width,height);
    ctx.beginPath(); ctx.arc(width*.78,height*.22,Math.max(12,height*.045),0,Math.PI*2); ctx.fillStyle='#e8e4c8'; ctx.fill();
    for(let i=0;i<45;i++){
      const x=(i*83%997)/997*width, y=(i*37%390)/1000*height;
      const alpha=.25+.55*(Math.sin(frame*.025+i)+1)/2;
      ctx.fillStyle=`rgba(245,245,218,${alpha})`; ctx.fillRect(x,y,i%5===0?2:1,i%5===0?2:1);
    }
    clouds.forEach(c=>{c.x+=c.speed*width;if(c.x>1.2)c.x=-.15;cloud(c.x*width,c.y*height,c.s);});
    mountain([[0,.63],[.12,.42],[.22,.57],[.38,.30],[.52,.59],[.68,.38],[.82,.61],[.94,.43],[1,.57]],'#344f49');
    mountain([[0,.72],[.18,.52],[.31,.69],[.49,.48],[.67,.72],[.84,.50],[1,.69]],'#263f39');
    ctx.fillStyle='rgba(225,229,207,.72)';
    [[.38,.30],[.68,.38],[.94,.43]].forEach(([x,y])=>{
      ctx.beginPath();ctx.moveTo(x*width,y*height);ctx.lineTo((x-.035)*width,(y+.085)*height);
      ctx.lineTo((x-.012)*width,(y+.067)*height);ctx.lineTo(x*width,(y+.10)*height);
      ctx.lineTo((x+.02)*width,(y+.065)*height);ctx.lineTo((x+.04)*width,(y+.09)*height);ctx.closePath();ctx.fill();
    });
    mountain([[0,.79],[.08,.64],[.16,.80],[.25,.65],[.34,.83],[.45,.68],[.56,.84],[.68,.66],[.78,.82],[.89,.65],[1,.82]],'#1b3932');
    ctx.fillStyle='#17342d';ctx.fillRect(0,height*.83,width,height*.17);
    for(let i=0;i<18;i++){
      const x=i/17*width,base=height*(.88+(i%3)*.025),h=height*(.12+(i%4)*.025);
      ctx.fillStyle=i%2?'#142f29':'#1b3b31';ctx.beginPath();ctx.moveTo(x,base-h);ctx.lineTo(x-h*.34,base);ctx.lineTo(x+h*.34,base);ctx.closePath();ctx.fill();
    }
    lights.forEach(light=>{
      const x=(light.x*width+Math.sin(frame*.012+light.phase)*15+width)%width;
      const y=light.y*height+Math.cos(frame*.018+light.phase)*8;
      const pulse=.25+.65*(Math.sin(frame*.045+light.phase)+1)/2;
      ctx.beginPath();ctx.arc(x,y,light.size+pulse,0,Math.PI*2);
      ctx.fillStyle=`rgba(230,224,147,${pulse})`;ctx.fill();
    });
    animationId=requestAnimationFrame(draw);
  }
  const resizeObserver=new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  resize(); draw();
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden) cancelAnimationFrame(animationId);
    else {cancelAnimationFrame(animationId);draw();}
  });
}

startLandscape('natureCanvas', 1);
