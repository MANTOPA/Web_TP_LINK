(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var body=document.body,root=document.documentElement;
function setNav(o){body.classList.toggle('nav-open',o);$('#menu').setAttribute('aria-expanded',o)}
$('#menu').onclick=function(){setNav(!body.classList.contains('nav-open'))};
$('#scrim').onclick=function(){setNav(false)};
$('#toc').addEventListener('click',function(e){if(e.target.closest('a'))setNav(false)});
// tema
$('#theme').onclick=function(){
  var dark=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
  var t=dark?'light':'dark';root.dataset.theme=t;try{localStorage.setItem('theme',t)}catch(e){}
};
// scrollspy + progress
var heads=$$('#content h1[id],#content h2[id]'),links={};
$$('#toc a').forEach(function(a){links[a.getAttribute('href').slice(1)]=a});
var cur=null;
function spy(){
  var y=window.scrollY+80,act=null;
  for(var i=0;i<heads.length;i++){if(heads[i].offsetTop<=y)act=heads[i];else break}
  var h=document.documentElement,max=h.scrollHeight-innerHeight;
  $('#progress').style.width=(max>0?window.scrollY/max*100:0)+'%';
  $('#totop').classList.toggle('show',window.scrollY>600);
  if(!act||act===cur)return;cur=act;
  $$('#toc a.active').forEach(function(a){a.classList.remove('active')});
  var a=links[act.id];if(a){a.classList.add('active');
    var ch=a.closest('li.ch');$$('#toc li.ch.open').forEach(function(l){if(l!==ch)l.classList.remove('open')});
    if(ch)ch.classList.add('open');
    var sb=$('#sidebar'),r=a.getBoundingClientRect(),sr=sb.getBoundingClientRect();
    if(r.top<sr.top+40||r.bottom>sr.bottom-40)sb.scrollTop+=r.top-sr.top-sr.height/3}
}
var tick=false;addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(function(){tick=false;spy()})}},{passive:true});
addEventListener('resize',spy);spy();
$('#totop').onclick=function(){scrollTo({top:0,behavior:'smooth'})};
// cari di sidebar
$('#navsearch').addEventListener('input',function(){
  var q=this.value.trim().toLowerCase();
  $$('#toc li.ch').forEach(function(ch){
    var subs=$$('ul li',ch),hit=ch.firstChild.textContent.toLowerCase().indexOf(q)>-1,any=false;
    subs.forEach(function(s){var m=!q||s.textContent.toLowerCase().indexOf(q)>-1;s.classList.toggle('hide',!m);if(m&&q)any=true});
    ch.classList.toggle('hide',!!q&&!hit&&!any);
    if(q&&(hit||any)){ch.classList.add('open');if(hit)subs.forEach(function(s){s.classList.remove('hide')})}
  });
});
// lightbox
var lb=$('#lightbox');
$$('#content figure img').forEach(function(im){im.addEventListener('click',function(){
  $('img',lb).src=im.src;$('img',lb).alt=im.alt;var c=im.parentNode.querySelector('figcaption');$('p',lb).textContent=c?c.textContent:'';lb.hidden=false})});
lb.onclick=function(){lb.hidden=true};
addEventListener('keydown',function(e){if(e.key==='Escape'){lb.hidden=true;setNav(false)}});
// pencarian glosarium
var gt=$('#glosarium-table');
if(gt){var inp=document.createElement('input');inp.id='glossq';inp.type='search';inp.placeholder='Cari istilah…';inp.setAttribute('aria-label','Cari istilah glosarium');
  gt.parentNode.insertBefore(inp,gt);
  inp.addEventListener('input',function(){var q=inp.value.toLowerCase();$$('tbody tr',gt).forEach(function(r){r.style.display=r.textContent.toLowerCase().indexOf(q)>-1?'':'none'})})}
})();
