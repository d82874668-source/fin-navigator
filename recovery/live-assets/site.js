/* Переключатель темы и безопасный визуальный fallback для недоступных изображений. */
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
  document.addEventListener('error',function(e){
    var img=e.target;
    if(!img||img.tagName!=='IMG'||!img.closest)return;
    var thumb=img.closest('.thumb');
    if(!thumb||thumb.querySelector('.em'))return;
    img.hidden=true;
    var fallback=document.createElement('span');
    fallback.className='em';
    fallback.setAttribute('aria-hidden','true');
    var orbit=document.createElement('span');
    orbit.className='em-orbit';
    var card=document.createElement('span');
    card.className='em-card';
    var chip=document.createElement('i');
    var rub=document.createElement('b');
    rub.textContent='₽';
    var detail=document.createElement('small');
    card.append(chip,rub,detail);
    fallback.append(orbit,card);
    thumb.appendChild(fallback);
  },true);
  var meta=document.querySelector('meta[name="theme-color"]');
  if(meta&&root.dataset.theme==='dark')meta.content='#161a30';
})();