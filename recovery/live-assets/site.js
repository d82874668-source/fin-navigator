/* Переключатель темы: тёмная / светлая. Выбор запоминается в браузере. */
(function(){
  var root=document.documentElement;
  function set(theme){
    root.dataset.theme=theme;
    try{localStorage.setItem('fn_theme',theme)}catch(e){}
    var meta=document.querySelector('meta[name="theme-color"]');
    if(meta)meta.content=theme==='dark'?'#161a30':'#5b4bd6';
  }
  document.addEventListener('click',function(e){
    var button=e.target.closest&&e.target.closest('[data-themebtn]');
    if(!button)return;
    set(root.dataset.theme==='dark'?'light':'dark');
  });
  var meta=document.querySelector('meta[name="theme-color"]');
  if(meta&&root.dataset.theme==='dark')meta.content='#161a30';
})();