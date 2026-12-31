/* Aviso de cookies y píxel de Meta: el píxel solo se carga si la persona acepta. */
(function(){
var K='fwg-cookies',ID='1104952534005416',GA='G-YX0H8ZHHR7';
function get(){try{return localStorage.getItem(K)}catch(e){return null}}
function set(v){try{localStorage.setItem(K,v)}catch(e){}}
function pixel(){
  if(window.fbq)return;
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init',ID);fbq('track','PageView');
}
function analytics(){
  if(window.gtag)return;
  var t=document.createElement('script');t.async=true;t.src='https://www.googletagmanager.com/gtag/js?id='+GA;document.head.appendChild(t);
  window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
  gtag('js',new Date());gtag('config',GA);
}
function activar(){pixel();analytics()}
function banner(){
  if(document.getElementById('cookies'))return;
  var st=document.createElement('style');
  st.textContent='#cookies{position:fixed;left:50%;bottom:clamp(12px,2vw,22px);transform:translateX(-50%);z-index:50;width:min(640px,calc(100% - 24px));box-sizing:border-box;background:#fff;color:#460013;border:1px solid rgba(70,0,19,.15);border-radius:12px;box-shadow:0 14px 34px -10px rgba(70,0,19,.45);padding:18px 20px;font:15px/1.5 Inter,system-ui,sans-serif}'
   +'#cookies p{margin:0 0 14px}#cookies a{color:#460013;font-weight:600}'
   +'#cookies .bt{display:flex;gap:10px;flex-wrap:wrap}#cookies button{flex:1 1 140px;font:600 15px Inter,system-ui,sans-serif;padding:12px 16px;border-radius:999px;cursor:pointer;border:1.5px solid #460013}'
   +'#cookies .si{background:#460013;color:#FFD4EE}#cookies .no{background:#fff;color:#460013}'
   +'#cookies button:focus-visible{outline:3px solid #FFD4EE;outline-offset:2px}';
  document.head.appendChild(st);
  var d=document.createElement('div');d.id='cookies';d.setAttribute('role','dialog');d.setAttribute('aria-label','Aviso de cookies');
  d.innerHTML='<p>Uso cookies propias para que la web funcione y, solo si me das permiso, cookies de Google Analytics y de Meta para medir las visitas y mis anuncios. <a href="/cookies.html">Más información</a></p><div class="bt"><button type="button" class="no">Rechazar</button><button type="button" class="si">Aceptar</button></div>';
  document.body.appendChild(d);
  d.querySelector('.si').onclick=function(){set('si');d.remove();activar()};
  d.querySelector('.no').onclick=function(){var tenia=!!(window.fbq||window.gtag);set('no');d.remove();if(tenia)location.reload()};
}
window.fwgCookies=banner;
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-cookies]');if(a){e.preventDefault();banner()}});
var v=get();
if(v==='si')activar();
else if(v!=='no'){if(document.body)banner();else document.addEventListener('DOMContentLoaded',banner)}
})();
