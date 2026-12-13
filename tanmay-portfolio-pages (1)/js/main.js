var EMAIL="tanmaygajbhiye006@gmail.com";
var IC={
 ig:'<svg viewBox="0 0 24 24"><path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm0 2a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3H7zm5 3.5a4.5 4.5 0 110 9 4.5 4.5 0 010-9zm0 2a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM17.5 6a1 1 0 110 2 1 1 0 010-2z"/></svg>',
 x:'<svg viewBox="0 0 24 24"><path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.3l4.4 5.9L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z"/></svg>',
 gh:'<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 00-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 015 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0012 2z"/></svg>',
 ml:'<svg viewBox="0 0 24 24"><path d="M3 5h18a1 1 0 011 1v12a1 1 0 01-1 1H3a1 1 0 01-1-1V6a1 1 0 011-1zm1.500 2L12 12.500 19.500 7H4.500zM4 9.200V17h16V9.200l-8 5.800-8-5.800z"/></svg>'
};
document.querySelectorAll('[data-soc]').forEach(function(e){
 e.innerHTML='<a href="https://www.instagram.com/usernameistanmay" target="_blank" rel="noopener" aria-label="Instagram @usernameistanmay" title="@usernameistanmay">'+IC.ig+'</a>'+
 '<a href="https://x.com/TanmayGOfficial" target="_blank" rel="noopener" aria-label="X @TanmayGOfficial" title="@TanmayGOfficial">'+IC.x+'</a>'+
 '<a href="#" aria-label="GitHub" title="GitHub link coming soon">'+IC.gh+'</a>'+
 '<button data-copy aria-label="Copy email" title="Copy email">'+IC.ml+'</button>';
});
var toast=document.getElementById('toast'),tt;
function copy(addr){
 function ok(){toast.classList.add('v');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('v')},1800)}
 try{navigator.clipboard.writeText(addr||EMAIL).then(ok,fb)}catch(e){fb()}
 function fb(){var t=document.createElement('textarea');t.value=addr||EMAIL;document.body.appendChild(t);t.select();try{document.execCommand('copy')}catch(e){}t.remove();ok()}
}
document.addEventListener('click',function(e){var c=e.target.closest('[data-copy]');if(c){e.preventDefault();copy(c.dataset.email)}});

var nav=document.getElementById('nav');
document.addEventListener('click',function(e){
 var a=e.target.closest('a');if(!a)return;
 nav.classList.remove('open');
 var h=a.getAttribute('href');
 if(h&&/^#s\d+$/.test(h)){e.preventDefault();var el=document.getElementById(h.slice(1));if(el)el.scrollIntoView({behavior:'smooth'})}
 else if(h==='#'){e.preventDefault()}
});
document.getElementById('burger').onclick=function(){nav.classList.toggle('open')};
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});
document.querySelectorAll('.rv').forEach(function(r){io.observe(r)});
/* scroll spy (pages with a section index) */
var idx=document.querySelectorAll('#idx a'),secs=document.querySelectorAll('.pw[id]');
if(idx.length){
 var spy=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){idx.forEach(function(a){var on=a.getAttribute('href')==='#'+x.target.id;a.classList.toggle('on',on);if(on&&innerWidth<900){var b=a.parentElement;b.scrollTo({left:a.offsetLeft-20,behavior:'smooth'})}})}})},{rootMargin:'-35% 0px -55% 0px'});
 secs.forEach(function(s){spy.observe(s)});
}
var topBtn=document.getElementById('top');
topBtn.onclick=function(){window.scrollTo({top:0,behavior:'smooth'})};
addEventListener('scroll',function(){nav.classList.toggle('s',scrollY>10);topBtn.classList.toggle('v',scrollY>700)},{passive:true});
