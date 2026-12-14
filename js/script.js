(() => {
 const root=document.documentElement,langBtn=document.getElementById('lang'),themeBtn=document.getElementById('theme'),menuBtn=document.getElementById('menu'),nav=document.getElementById('nav'),toast=document.getElementById('toast');
 let lang=localStorage.getItem('pn-language')||'fa',theme=localStorage.getItem('pn-theme')||'dark',toastTimer;
 const notify=(message)=>{toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2200)};
 function setLanguage(next){lang=next==='en'?'en':'fa';root.lang=lang;root.dir=lang==='fa'?'rtl':'ltr';document.querySelectorAll('[data-fa][data-en]').forEach(el=>{el.innerHTML=el.dataset[lang]});langBtn.textContent=lang==='fa'?'EN':'FA';localStorage.setItem('pn-language',lang);document.title=lang==='fa'?'پوریا نوری | دانشجوی مهندسی هوش مصنوعی': 'Pouria Nouri | AI Engineering Student';}
 function setTheme(next){theme=next==='light'?'light':'dark';root.dataset.theme=theme;themeBtn.textContent=theme==='dark'?'☼':'☾';localStorage.setItem('pn-theme',theme)}
 langBtn.addEventListener('click',()=>setLanguage(lang==='fa'?'en':'fa'));themeBtn.addEventListener('click',()=>setTheme(theme==='dark'?'light':'dark'));
 menuBtn.addEventListener('click',()=>{nav.classList.toggle('open');menuBtn.setAttribute('aria-expanded',String(nav.classList.contains('open')))});
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
 document.getElementById('year').textContent=new Date().getFullYear();
 const sections=[...document.querySelectorAll('main section[id]')],links=[...nav.querySelectorAll('a')];
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){links.forEach(a=>a.classList.toggle('active',a.hash==='#'+entry.target.id))}}),{rootMargin:'-35% 0px -55% 0px'});
 sections.forEach(section=>observer.observe(section));
 function onScroll(){const max=document.documentElement.scrollHeight-innerHeight;document.getElementById('progress').style.width=(max>0?scrollY/max*100:0)+'%'}addEventListener('scroll',onScroll,{passive:true});onScroll();
 // Harmless keyboard Easter egg: type POURIA.
 let typed='';addEventListener('keydown',e=>{if(e.target.matches('input,textarea,[contenteditable=true]'))return;typed=(typed+e.key.toUpperCase()).slice(-6);if(typed==='POURIA'){notify(lang==='fa'?'همیشه در حال یادگیری ✦':'Always learning ✦');document.body.animate([{filter:'brightness(1)'},{filter:'brightness(1.25)'},{filter:'brightness(1)'}],{duration:700});typed=''}});
 setLanguage(lang);setTheme(theme);
})();