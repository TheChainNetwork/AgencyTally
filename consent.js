(function(){
var K='at_cookie_consent';
function get(){try{return localStorage.getItem(K)}catch(e){return null}}
function set(v){try{localStorage.setItem(K,v)}catch(e){}}
var css='#at-cc{position:fixed;left:0;right:0;bottom:0;z-index:9999;background:#1F2328;color:#E9ECEF;font-family:"Nunito Sans",Segoe UI,Arial,sans-serif;box-shadow:0 -6px 24px rgba(0,0,0,.18)}#at-cc .in{max-width:1180px;margin:0 auto;padding:18px 28px;display:flex;gap:24px;align-items:center;justify-content:space-between;flex-wrap:wrap}#at-cc p{margin:0;font-size:15px;line-height:1.55;max-width:760px}#at-cc a{color:#8EC5FF;text-decoration:none;font-weight:700}#at-cc .bt{display:flex;gap:10px}#at-cc button{font:700 15px "Nunito Sans",Segoe UI,Arial,sans-serif;border-radius:6px;padding:11px 20px;cursor:pointer;border:1px solid transparent}#at-cc .ac{background:#2165B3;color:#fff}#at-cc .ac:hover{background:#1A5496}#at-cc .es{background:transparent;color:#E9ECEF;border-color:#5A6068}#at-cc .es:hover{border-color:#9AA0A6}';
function show(){
 if(document.getElementById('at-cc'))return;
 if(!document.getElementById('at-cc-s')){var s=document.createElement('style');s.id='at-cc-s';s.textContent=css;document.head.appendChild(s);}
 var d=document.createElement('div');d.id='at-cc';d.setAttribute('role','dialog');d.setAttribute('aria-label','Cookie choice');
 d.innerHTML='<div class="in"><p>We use essential storage to keep this site working. We do not use analytics or advertising cookies. <a href="cookies.html">Read our Cookie Notice</a> for full details.</p><div class="bt"><button class="ac" type="button">Accept</button><button class="es" type="button">Essential only</button></div></div>';
 document.body.appendChild(d);
 d.querySelector('.ac').onclick=function(){set('accepted');d.remove();};
 d.querySelector('.es').onclick=function(){set('essential');d.remove();};
}
window.atCookieSettings=function(e){if(e)e.preventDefault();show();};
document.addEventListener('DOMContentLoaded',function(){
 var l=document.querySelectorAll('[data-cookie-settings]');for(var i=0;i<l.length;i++)l[i].addEventListener('click',window.atCookieSettings);
 if(!get())show();
});
})();
