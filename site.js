// Ticker text: edit here
var news=["3 projects out now · Project Hail Coding, Habit Tracker, Auto Texter Pro","Habit Tracker v1.1 in progress","One more project on the way","Free · Open source · Private"];
var tk=document.getElementById('tk');if(tk){var t=news.map(function(n){return '<b>✦</b>'+n}).join('');tk.innerHTML=t+t}

// Letter-by-letter title
var h=document.getElementById('title');
if(h){var s=h.textContent;h.innerHTML='';[].forEach.call(s,function(c,i){var e=document.createElement('span');e.textContent=c===' '?'\u00a0':c;e.style.animationDelay=(i*.07)+'s,'+(2+i*.15)+'s';h.appendChild(e)})}

// Scroll reveal
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
document.querySelectorAll('.rv').forEach(function(e){io.observe(e)});

// Custom cursor
var c1=document.querySelector('.cur'),c2=document.querySelector('.cur2'),x=0,y=0,rx=0,ry=0;
addEventListener('mousemove',function(e){x=e.clientX;y=e.clientY;c1.style.left=x+'px';c1.style.top=y+'px'});
(function f(){rx+=(x-rx)*.15;ry+=(y-ry)*.15;c2.style.left=rx+'px';c2.style.top=ry+'px';requestAnimationFrame(f)})();
document.querySelectorAll('a,button,.card,summary').forEach(function(e){e.addEventListener('mouseenter',function(){c2.classList.add('big')});e.addEventListener('mouseleave',function(){c2.classList.remove('big')})});
