// Animated page backgrounds for the project pages. Pick one with <body class="fx" data-fx="network|heatmap|rain">
(function(){
var mode=document.body.getAttribute('data-fx');if(!mode)return;
var cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');
cv.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;z-index:-1;pointer-events:none';
document.body.insertBefore(cv,document.body.firstChild);
var cx=cv.getContext('2d'),W=0,H=0,mx=-9999,my=-9999,dpr=Math.min(window.devicePixelRatio||1,2),M={};
addEventListener('mousemove',function(e){mx=e.clientX;my=e.clientY});
addEventListener('touchmove',function(e){mx=e.touches[0].clientX;my=e.touches[0].clientY},{passive:true});
document.addEventListener('mouseleave',function(){mx=my=-9999});
function rnd(n){return Math.random()*n}

// 1) NETWORK: glowing nodes joined by lines, pushed away by the cursor (Project Hail Coding: many AIs, one workflow)
var P=[],R=140;
M.network={
 init:function(){var n=W<700?55:110;P=[];for(var i=0;i<n;i++){var a=rnd(6.28),s=.3+rnd(.5);P.push({x:rnd(W),y:rnd(H),bx:Math.cos(a)*s,by:Math.sin(a)*s,vx:0,vy:0,r:.9+rnd(1.8),h:180+rnd(140),hs:(rnd(1)-.5)*.3,ph:rnd(6.28)})}},
 frame:function(){
  cx.clearRect(0,0,W,H);var i,j,p,q,dx,dy,d,f;
  for(i=0;i<P.length;i++){p=P[i];dx=p.x-mx;dy=p.y-my;d=Math.sqrt(dx*dx+dy*dy);
   if(d<180&&d>0){f=Math.pow((180-d)/180,2)*.4;p.vx+=dx/d*f;p.vy+=dy/d*f}
   p.vx+=(p.bx-p.vx)*.02;p.vy+=(p.by-p.vy)*.02;p.x+=p.vx;p.y+=p.vy;
   if(p.x<-20)p.x=W+20;if(p.x>W+20)p.x=-20;if(p.y<-20)p.y=H+20;if(p.y>H+20)p.y=-20;
   p.h=(p.h+p.hs+360)%360;p.ph+=.03}
  cx.lineWidth=1;
  for(i=0;i<P.length;i++){p=P[i];for(j=i+1;j<P.length;j++){q=P[j];dx=p.x-q.x;dy=p.y-q.y;d=dx*dx+dy*dy;
   if(d<R*R){cx.strokeStyle='hsla('+p.h+',100%,65%,'+((1-Math.sqrt(d)/R)*.5)+')';cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(q.x,q.y);cx.stroke()}}}
  for(i=0;i<P.length;i++){p=P[i];var c='hsl('+p.h+',100%,68%)';cx.shadowBlur=12+Math.sin(p.ph)*5;cx.shadowColor=c;cx.fillStyle=c;cx.beginPath();cx.arc(p.x,p.y,p.r+Math.sin(p.ph)*.5,0,6.283);cx.fill()}
  cx.shadowBlur=0}
};

// 2) HEATMAP: a habit heatmap that fills in, with streaks racing across rows (Habit Tracker)
var C,cols,rows,S=30,streaks=[];
M.heatmap={
 init:function(){cols=Math.ceil(W/S)+1;rows=Math.ceil(H/S)+1;C=new Float32Array(cols*rows);streaks=[]},
 frame:function(){
  cx.clearRect(0,0,W,H);var k,r,c,i,v,b,l,col,s;
  for(k=0;k<3;k++)C[(rnd(C.length))|0]=.35+rnd(.5);
  if(Math.random()<.06)streaks.push({r:(rnd(rows))|0,c:(rnd(cols/2))|0,n:0,len:6+((rnd(9))|0),t:0});
  for(k=streaks.length-1;k>=0;k--){s=streaks[k];s.t++;if(s.t%5===0){if(s.c<cols)C[s.r*cols+s.c]=1.4;s.c++;s.n++}if(s.n>=s.len||s.c>=cols)streaks.splice(k,1)}
  for(r=0;r<rows;r++)for(c=0;c<cols;c++){i=r*cols+c;v=C[i];b=0;
   var dx=c*S+S/2-mx;if(dx<140&&dx>-140){var dy=r*S+S/2-my,d=Math.sqrt(dx*dx+dy*dy);if(d<140)b=(1-d/140)*.8}
   l=v+b;if(l>1.4)l=1.4;
   col=l>1.05?'236,72,153':l>.6?'241,211,139':l>.25?'201,164,92':'143,137,122';
   cx.fillStyle='rgba('+col+','+(.05+Math.min(l,1)*.5)+')';cx.fillRect(c*S,r*S,S-5,S-5);C[i]=v*.985}}
};

// 3) RAIN: letters typing themselves down the screen, faster near the cursor (Auto Texter Pro)
var D=[],CH='abcdefghijklmnopqrstuvwxyz0123456789@#$%&*+=<>/{}';
M.rain={
 init:function(){D=[];for(var i=0,n=Math.ceil(W/22);i<n;i++)D.push({x:i*22+4,y:rnd(H),sp:.7+rnd(1.2),t:0,h:[],col:Math.random()<.18?'6,182,212':Math.random()<.1?'236,72,153':'241,211,139'})},
 frame:function(){
  cx.clearRect(0,0,W,H);cx.font='15px Consolas,monospace';var i,k,c,sp,dx,dy;
  for(i=0;i<D.length;i++){c=D[i];sp=c.sp;dx=c.x-mx;dy=c.y-my;if(dx<110&&dx>-110&&dy<170&&dy>-170)sp*=3;
   c.y+=sp;c.t+=sp;if(c.t>18){c.t=0;c.h.unshift({y:c.y,ch:CH.charAt((rnd(CH.length))|0)});if(c.h.length>16)c.h.pop()}
   if(c.y-300>H){c.y=-20;c.h=[]}
   for(k=0;k<c.h.length;k++){cx.fillStyle='rgba('+c.col+','+((1-k/16)*.5)+')';cx.fillText(c.h[k].ch,c.x,c.h[k].y)}
   cx.fillStyle='rgba(255,246,214,.9)';cx.fillText(CH.charAt((rnd(CH.length))|0),c.x,c.y)}}
};

function size(){W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);M[mode].init()}
if(!M[mode])return;
var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(size,150)});
size();
if(matchMedia('(prefers-reduced-motion:reduce)').matches){for(var z=0;z<40;z++)M[mode].frame()}
else(function loop(){M[mode].frame();requestAnimationFrame(loop)})();
})();
