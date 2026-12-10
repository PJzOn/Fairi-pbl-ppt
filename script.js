(() => {
 const deck=document.getElementById('deck'); const slides=[...document.querySelectorAll('.slide')];
 const counter=document.getElementById('counter'), progress=document.getElementById('progress'), prev=document.getElementById('prev'), next=document.getElementById('next'), dots=document.getElementById('dots'); let active=0;
 slides.forEach((_,i)=>{const b=document.createElement('button');b.setAttribute('aria-label',`Go to slide ${i+1}`);b.addEventListener('click',()=>go(i));dots.appendChild(b)});
 const dotButtons=[...dots.children];
 function go(i){active=Math.max(0,Math.min(slides.length-1,i));slides[active].scrollIntoView({behavior:'smooth',inline:'start',block:'nearest'});update()}
 function update(){const center=deck.scrollLeft+deck.clientWidth/2;let best=0,dist=Infinity;slides.forEach((s,i)=>{const d=Math.abs(s.offsetLeft+s.offsetWidth/2-center);if(d<dist){dist=d;best=i}});active=best;counter.textContent=`${String(active+1).padStart(2,'0')} / ${String(slides.length).padStart(2,'0')}`;progress.style.width=`${(active+1)/slides.length*100}%`;prev.disabled=active===0;next.disabled=active===slides.length-1;dotButtons.forEach((d,i)=>d.classList.toggle('active',i===active));}
 prev.addEventListener('click',()=>go(active-1));next.addEventListener('click',()=>go(active+1));deck.addEventListener('scroll',()=>requestAnimationFrame(update),{passive:true});window.addEventListener('resize',update);
 document.addEventListener('keydown',e=>{if(['ArrowRight','PageDown'].includes(e.key)){e.preventDefault();go(active+1)}else if(['ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();go(active-1)}else if(e.key==='Home'){go(0)}else if(e.key==='End'){go(slides.length-1)}});
 const fairi=document.getElementById('fairi');function blink(){if(!fairi)return;fairi.classList.add('blink');setTimeout(()=>fairi.classList.remove('blink'),180);setTimeout(blink,2600+Math.random()*2600)}setTimeout(blink,1800);update();
})();
