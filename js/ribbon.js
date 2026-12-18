// A projected particle surface and a pair of short spectral traces.
// The shape breathes with the short demo. This is decorative, not measured model output.
(() => {
  const canvas=document.querySelector('#ribbon'), ctx=canvas.getContext('2d');
  const base=document.createElement('canvas'), pen=base.getContext('2d');
  const field=document.createElement('canvas'), g=field.getContext('2d');
  const tau=Math.PI*2,{sin,cos,abs,pow,exp,round}=Math;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let w,h,cx,cy,r,d,visible=true,raf,last=0;
  const colors=['#50f6cf','#53ece9','#4dc4ff','#498cff','#8b76ff','#93fff2'];
  const gauss=(x,w)=>exp(-(x*x)/(w*w));
  let seed=23;
  function noise(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  function circle(p,x,y,rr){p.beginPath();p.arc(x,y,rr,0,tau)}
  function glow(x,y,size,color) {
    const grd=pen.createRadialGradient(x,y,0,x,y,size);
    grd.addColorStop(0,color);grd.addColorStop(1,'rgba(2,13,24,0)');
    pen.fillStyle=grd;pen.fillRect(x-size,y-size,2*size,2*size);
  }
  function backdrop(){
    seed=2027;
    const p=pen;
    p.clearRect(0,0,w,h);
    p.globalCompositeOperation='lighter';
    glow(cx-r*.34,cy,r*1.64,'#06635a82');glow(cx+r*.57,cy+.21*r,1.71*r,'#203b9c80');
    p.globalCompositeOperation='source-over';
    p.lineWidth=.8;
    for(let i=0;i<1020;i++){
      const x=w*noise(),y=h*noise();
      const a=1-abs(y/h*2-1);
      p.globalAlpha=(.12+noise()*.72)*Math.min(1,x/w*5,a*2);
      p.fillStyle=colors[round(noise()*5)];
      const s=.35+pow(noise(),8)*1.8;p.fillRect(x,y,s,s);
    }
    p.globalAlpha=1;
    // Reference arcs, degree divisions and a faint center line.
    for(const ring of [1.12,1.28,1.55]){
      p.strokeStyle=ring===1.12?'#52dccc4b':'#75bfe533';
      p.setLineDash(ring===1.28?[2,6]:[]);
      circle(p,cx,cy,r*ring);p.stroke();
    }
    p.setLineDash([]);
    for(let i=0;i<144;i++){
      const a=i*tau/144;
      p.strokeStyle=i%12===0?'#91f8edaa':'#829dca5b';
      p.beginPath();p.moveTo(cx+r*1.16*cos(a),cy+r*1.16*sin(a));
      const len=i%12===0?.052:.022;
      p.lineTo(cx+r*(1.16+len)*cos(a),cy+r*(1.16+len)*sin(a));p.stroke();
    }
    p.globalCompositeOperation='lighter';
    const line=p.createLinearGradient(0,cy,w,cy);
    line.addColorStop(0,'#1bcdb600');line.addColorStop(.2,'#2aecc8');
    line.addColorStop(.55,'#51dffd');line.addColorStop(.82,'#549eff');line.addColorStop(1,'#a297ff');
    p.fillStyle=line;p.globalAlpha=.39;p.fillRect(0,cy-.36,w,.72);
    p.strokeStyle=line;
    const gap= w>520?3.9:3.2;
    for(let side of [-1,1]){
      const length=side>0?w-cx:cx;
      for(let k=0;k*gap<length-r*.62;k++){
        const x=cx+side*(r*.62+k*gap),u=(k*gap)/(length-r*.62);
        const profile=.08+.77*gauss(u-.25,.07)+.42*gauss(u-.52,.08)+.9*gauss(u-.78,.055);
        const ampl=r*.43*profile*(noise()*.76+.22);
        p.globalAlpha=Math.min(1,u*6)*.68;
        p.lineWidth=1.24;
        p.beginPath();p.moveTo(x,cy-ampl);p.lineTo(x,cy+ampl);p.stroke();
      }
    }
    p.globalAlpha=1;p.globalCompositeOperation='source-over';
    const mask=p.createLinearGradient(0,0,0,h);
    mask.addColorStop(0,'transparent');mask.addColorStop(.12,'black');mask.addColorStop(.88,'black');mask.addColorStop(1,'transparent');
    p.globalCompositeOperation='destination-in';p.fillStyle=mask;p.fillRect(0,0,w,h);
    p.globalCompositeOperation='source-over';
  }
  function particleSurface(){
    const s=g;
    s.clearRect(0,0,w,h);seed=401;
    s.globalCompositeOperation='lighter';
    const swirl=s.createLinearGradient(cx-r,cy-r*.6,cx+r*.82,cy+r*.66);
    swirl.addColorStop(0,'#23efa0');swirl.addColorStop(.28,'#29e6be');swirl.addColorStop(.48,'#28e5ef');
    swirl.addColorStop(.7,'#2294f5');swirl.addColorStop(.91,'#605ef5');swirl.addColorStop(1,'#9475ff');
    s.fillStyle=swirl;s.strokeStyle=swirl;
    const rows=h>230?104:67, cols=h>230?232:160;
    // Latitude rings of a perturbed sphere. Rotate before perspective projection.
    for(let j=0;j<=rows;j++){
      const lat=(j/rows-.5)*Math.PI, cl=cos(lat),sl=sin(lat);
      const count=round(cols*Math.max(.08,cl));
      s.beginPath();
      for(let i=0;i<=count;i++){
        const u=i/count*tau;
        const m=sin(3*u+5*lat-.2)*.078+sin(5*u-4*lat+1.75)*.065+cos(2*u+2*lat+.56)*.06;
        const radius=.874+m*cl*cl+.046*sin(8*lat+3*sin(u)*cl);
        const x=cl*cos(u)*radius,y=sl*radius,z=cl*sin(u)*radius;
        const yy=y*.88-z*.475,zz=y*.475+z*.88;
        const perspective=1/(1-zz*.24);
        const x1=(x*.87+yy*.493)*perspective,y1=(yy*.87-x*.493)*perspective;
        const xx=cx+r*x1,py=cy+r*y1;
        const bright=.19+.75*Math.max(0,zz)+.2*pow(abs(sin(u*2+lat*3)),4);
        const point=(.58+.93*bright+noise()**9)*Math.min(1.35,r/124);
        s.globalAlpha=Math.min(.9,bright*(.72+noise()*.36));
        s.fillRect(xx-point/2,py-point/2,point,point);
        if(!i)s.moveTo(xx,py);else s.lineTo(xx,py);
      }
      s.globalAlpha=j%9===0?.28:.115;s.lineWidth=j%9===0?.75:.42;s.stroke();
    }
    // Strands through the surface make the two directions of the signal legible.
    for(let j=0;j<48;j++){
      const a=j/47;
      s.beginPath();
      for(let i=0;i<=160;i++){
        const x=i/80-1;
        const q=Math.sqrt(Math.max(1-x*x,0));
        const y=.34*sin(4*x+a*2.7-.63)*q-.55*x+q*(.5-a)*.66;
        const xx=cx+x*r*.835, yy=cy+y*r*.88;
        if(i===0)s.moveTo(xx,yy);else s.lineTo(xx,yy);
        s.globalAlpha=.42*pow(q,.8);
        if(i%2===0)s.fillRect(xx,yy,.98,.98);
      }
      s.globalAlpha=.13;s.lineWidth=.6;s.stroke()
    }
    s.globalCompositeOperation='source-over';s.globalAlpha=1;
  }
  function paint(ms){
    if(!w)return;
    const t=ms/1000, delta=motion.matches?0:sin(t*.63)*.012;
    ctx.clearRect(0,0,w,h);ctx.drawImage(base,0,0,w,h);
    ctx.save();ctx.translate(cx,cy);
    ctx.scale(1+delta,1+delta);ctx.rotate(delta*2.7);
    ctx.globalCompositeOperation='lighter';
    ctx.drawImage(field,-cx,-cy,w,h);
    ctx.globalAlpha=.25;
    ctx.filter='blur(4px)';
    ctx.drawImage(field,-cx,-cy,w,h);
    ctx.filter='none';ctx.globalAlpha=1;
    ctx.restore();
    for(let k=0;k<12;k++){
      const a=k*2.387+t*(.056+.027*(k%4));
      const radius=r*[1.12,1.28,1.55][k%3];
      const x=cx+radius*cos(a),y=cy+radius*sin(a);
      if(y<9||y>h-9)continue;
      ctx.fillStyle=k%3===0?'#abfff2':'#80e8ff';
      ctx.shadowColor='#37d6ff';ctx.shadowBlur=9;
      circle(ctx,x,y,k%3===0?2.06:1.32);ctx.fill();ctx.shadowBlur=0;
    }
  }
  function resize(){
    const box=canvas.getBoundingClientRect();w=box.width;h=box.height;
    if(!w||!h)return;
    d=Math.min(devicePixelRatio||1,2);
    for(const c of [canvas,base,field]){
      c.width=round(w*d);c.height=round(h*d);
      c.getContext('2d').setTransform(d,0,0,d,0,0)
    }
    r=Math.min(w*.354,h*.394);
    cx=w*(h<228?.5:.55);cy=h*.5;
    backdrop();particleSurface();paint(0)
  }
  function animate(ms){
    if(!visible||motion.matches||document.hidden)return;
    if(ms-last>58){paint(ms);last=ms}
    raf=requestAnimationFrame(animate)
  }
  function update(){cancelAnimationFrame(raf);raf=requestAnimationFrame(animate)}
  if(window.ResizeObserver)new ResizeObserver(resize).observe(canvas);
  else window.addEventListener('resize',resize);
  if(window.IntersectionObserver)new IntersectionObserver(([e])=>{visible=e.isIntersecting;update()}).observe(canvas);
  document.addEventListener('visibilitychange',update);
  const updateMotion=()=>{paint(0);update()};
  if(motion.addEventListener)motion.addEventListener('change',updateMotion);
  else motion.addListener(updateMotion);
  resize()
})();
