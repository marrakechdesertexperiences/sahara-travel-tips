(function(){
var m=document.getElementById('menu'),n=document.getElementById('nav');
m.addEventListener('click',function(){var o=n.classList.toggle('open');m.setAttribute('aria-expanded',o)});
var f=document.getElementById('find');
if(f)f.addEventListener('input',function(){var q=f.value.trim().toLowerCase();document.querySelectorAll('.card').forEach(function(c){c.hidden=!!q&&c.dataset.text.indexOf(q)<0})});
var b=document.getElementById('bar');
if(b)addEventListener('scroll',function(){var h=document.documentElement;b.style.width=100*h.scrollTop/(h.scrollHeight-h.clientHeight)+'%'},{passive:true});
var w=document.getElementById('wa');
if(w)w.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(w);
var t='Hello, my name is '+d.get('name')+'. '+(d.get('date')?'Travel date: '+d.get('date')+'. ':'')+'Travellers: '+d.get('people')+'. '+d.get('msg');
window.open('https://wa.me/212601666821?text='+encodeURIComponent(t),'_blank','noopener')});
})();
