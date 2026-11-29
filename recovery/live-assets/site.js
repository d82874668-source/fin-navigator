/* Переключатель темы: тёмная / светлая. Выбор запоминается в браузере. */
(function(){var r=document.documentElement;
function set(t){r.dataset.theme=t;try{localStorage.setItem('fn_theme',t)}catch(e){}var m=document.querySelector('meta[name=theme-color]');if(m)m.content=t==='dark'?'#161a30':'#5b4bd6'}
document.addEventListener('click',function(e){var b=e.target.closest&amp;&amp;e.target.closest('[data-themebtn]');if(!b)return;set(r.dataset.theme==='dark'?'light':'dark')});
var m=document.querySelector('meta[name=theme-color]');if(m&amp;&amp;r.dataset.theme==='dark')m.content='#161a30';
})();