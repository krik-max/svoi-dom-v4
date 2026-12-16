/* Cookie-согласие и гейтинг аналитики/встраиваний — Свой Дом. Самодостаточно (стили внутри). */
(function(){
  var KEY='sd_consent';
  var POLICY='/svoi-dom-v4/politika-konfidencialnosti/';

  function get(){try{return localStorage.getItem(KEY);}catch(e){return null;}}
  function set(v){try{localStorage.setItem(KEY,v);}catch(e){}}
  window.sdConsent={
    get:get,
    allowed:function(){return get()==='all';},
    reset:function(){try{localStorage.removeItem(KEY);}catch(e){}location.reload();}
  };

  function injectCSS(){
    if(document.getElementById('cbcss'))return;
    var s=document.createElement('style');s.id='cbcss';
    s.textContent='#cookiebar{position:fixed;left:0;right:0;bottom:0;z-index:99999;padding:14px}'+
      '#cookiebar .cb-in{max-width:1000px;margin:0 auto;background:rgba(23,25,29,.94);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(245,243,238,.14);border-radius:16px;padding:16px 20px;display:flex;gap:18px;align-items:center;flex-wrap:wrap;box-shadow:0 12px 44px rgba(0,0,0,.45)}'+
      '#cookiebar p{flex:1 1 320px;margin:0;font-family:Onest,system-ui,sans-serif;font-size:13.5px;line-height:1.5;color:rgba(245,243,238,.82)}'+
      '#cookiebar a{color:#D13A20;text-decoration:none}#cookiebar a:hover{text-decoration:underline}'+
      '#cookiebar .cb-btns{display:flex;gap:10px;flex:0 0 auto}'+
      '#cookiebar .cb-b{font-family:Onest,system-ui,sans-serif;font-weight:600;font-size:13.5px;cursor:pointer;border-radius:999px;padding:11px 18px;border:1px solid rgba(245,243,238,.2);background:transparent;color:#F5F3EE;transition:.2s;white-space:nowrap}'+
      '#cookiebar .cb-b:hover{border-color:#D13A20}'+
      '#cookiebar .cb-b-red{background:#D13A20;border-color:#D13A20}#cookiebar .cb-b-red:hover{background:#A62A14}'+
      '.consent-ph{display:flex;align-items:center;justify-content:center;text-align:center;height:100%;min-height:160px;padding:24px;font-family:Onest,system-ui,sans-serif;font-size:13.5px;line-height:1.5;color:rgba(245,243,238,.6);background:#1E2126;border:1px dashed rgba(245,243,238,.16);border-radius:14px}'+
      '.consent-ph a{color:#D13A20;cursor:pointer}'+
      '@media(max-width:560px){#cookiebar .cb-in{flex-direction:column;align-items:stretch}#cookiebar .cb-btns{display:grid;grid-template-columns:1fr 1fr}#cookiebar .cb-b{width:100%;text-align:center}}'+
      /* на страницах с нижней моб-панелью (.mobar) поднимаем баннер над ней */
      '@media(max-width:680px){#cookiebar.cb-hasbar{padding-bottom:calc(14px + 68px + env(safe-area-inset-bottom))}}'+
      'body:has(.mobar) #cookiebar{padding-bottom:14px}@media(max-width:680px){body:has(.mobar) #cookiebar{padding-bottom:calc(14px + 68px + env(safe-area-inset-bottom))}}';
    document.head.appendChild(s);
  }

  function loadEmbeds(){
    var els=document.querySelectorAll('[data-consent-src]');
    for(var i=0;i<els.length;i++){
      var el=els[i];
      if(el.getAttribute('src'))continue;
      el.setAttribute('src',el.getAttribute('data-consent-src'));
      el.style.display='';
      var ph=el.parentNode&&el.parentNode.querySelector('.consent-ph');
      if(ph)ph.style.display='none';
    }
  }
  function showPlaceholders(){
    var els=document.querySelectorAll('[data-consent-src]');
    for(var i=0;i<els.length;i++){
      var el=els[i];el.style.display='none';
      if(el.parentNode&&!el.parentNode.querySelector('.consent-ph')){
        var ph=document.createElement('div');ph.className='consent-ph';
        ph.innerHTML='Этот блок (карта) загружается только с согласия на cookie. <a onclick="sdConsent.reset()">Включить</a>';
        el.parentNode.insertBefore(ph,el);
      }
    }
  }

  function applyAll(){injectCSS();loadEmbeds();window.__sdConsent='all';
    /* здесь инициализируется Яндекс.Метрика при наличии счётчика */ }
  function applyNecessary(){injectCSS();showPlaceholders();window.__sdConsent='necessary';}

  function hideBanner(){var b=document.getElementById('cookiebar');if(b)b.parentNode.removeChild(b);}
  function choose(v){set(v);hideBanner();if(v==='all')applyAll();else applyNecessary();}

  function banner(){
    injectCSS();
    var b=document.createElement('div');b.id='cookiebar';
    if(document.querySelector('.mobar'))b.className='cb-hasbar';
    b.setAttribute('role','region');b.setAttribute('aria-label','Согласие на cookie');
    b.innerHTML='<div class="cb-in">'+
      '<p>Мы используем файлы cookie для работы сайта и, с вашего согласия, — для аналитики (Яндекс.Метрика) и интерактивной карты. Подробнее в <a href="'+POLICY+'">Политике конфиденциальности</a>.</p>'+
      '<div class="cb-btns"><button type="button" id="cbAll" class="cb-b cb-b-red">Принять все</button>'+
      '<button type="button" id="cbNec" class="cb-b">Только необходимые</button></div></div>';
    document.body.appendChild(b);
    document.getElementById('cbAll').onclick=function(){choose('all');};
    document.getElementById('cbNec').onclick=function(){choose('necessary');};
  }

  function init(){
    var c=get();
    if(c==='all'){applyAll();return;}
    if(c==='necessary'){applyNecessary();return;}
    banner();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
