(function(){
  var WA='34647667880';
  var $=function(s,c){return (c||document).querySelector(s)}, $$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};

  // menú móvil
  var b=$('.burger'), m=$('#menu');
  if(b) b.addEventListener('click',function(){var a=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',String(!a));m.classList.toggle('abierto',!a)});

  // cabecera de cristal al hacer scroll
  var cab=$('.cab');
  if(cab){var sol=function(){cab.classList.toggle('sol',scrollY>24)};sol();addEventListener('scroll',sol,{passive:true})}

  // aparición al hacer scroll
  var rv=$$('[data-reveal]');
  if('IntersectionObserver' in window){var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('visto');io2.unobserve(e.target)}})},{threshold:.15,rootMargin:'0px 0px -8% 0px'});rv.forEach(function(e){io2.observe(e)})}else rv.forEach(function(e){e.classList.add('visto')});

  // parallax suave en las fotos grandes
  var px=$$('[data-parallax]');
  if(px.length&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    var tick=false;function mueve(){px.forEach(function(el){var r=el.parentNode.getBoundingClientRect();var p=(r.top+r.height/2-innerHeight/2)/innerHeight;el.style.transform='translate3d(0,'+(p*-6).toFixed(2)+'%,0)'});tick=false}
    addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(mueve)}},{passive:true});mueve();
  }

  // opiniones una a una
  var vs=$$('.voz');
  if(vs.length){var vi=0,vn=$('[data-voz-n]');$$('[data-voz]').forEach(function(bt){bt.addEventListener('click',function(){vs[vi].hidden=true;vi=(vi+(+bt.dataset.voz)+vs.length)%vs.length;vs[vi].hidden=false;vn.textContent=vi+1})})}

  // ¿Qué te pasa? (pestañas y puntos del cuerpo)
  $$('.zonas').forEach(function(z){
    var tabs=$$('.z-tab',z), pts=$$('.punto',z);
    function elige(k){
      tabs.forEach(function(x){x.setAttribute('aria-selected',String(x.dataset.z===k))});
      pts.forEach(function(x){x.classList.toggle('activo',x.dataset.z===k)});
      $$('.z-pan',z).forEach(function(p){p.hidden=p.dataset.zp!==k});
    }
    tabs.concat(pts).forEach(function(t){t.addEventListener('click',function(){elige(t.dataset.z)})});
    if(pts.length) elige(tabs[0].dataset.z);
  });

  // tratamientos en horizontal (escritorio)
  var hs=$('[data-hs]');
  if(hs){
    var pista=$('[data-hs-pista]',hs), barra=$('[data-hs-barra]',hs), num=$('[data-hs-n]',hs), cards=$$('.hs-c',hs);
    hs.style.setProperty('--n',cards.length);
    var hsTick=false;
    function hsMueve(){
      hsTick=false;
      if(innerWidth<=980){pista.style.transform='';return}
      var r=hs.getBoundingClientRect(), total=hs.offsetHeight-innerHeight, p=Math.min(1,Math.max(0,-r.top/total));
      var max=pista.scrollWidth-innerWidth;
      pista.style.transform='translate3d('+(-max*p).toFixed(1)+'px,0,0)';
      if(barra) barra.style.transform='scaleX('+p.toFixed(3)+')';
      if(num) num.textContent='0'+Math.min(cards.length-1,Math.max(1,Math.round(p*(cards.length-2))+1));
    }
    addEventListener('scroll',function(){if(!hsTick){hsTick=true;requestAnimationFrame(hsMueve)}},{passive:true});
    addEventListener('resize',hsMueve); hsMueve();
  }

  // manifiesto: palabras que se encienden con el scroll
  var mani=$('[data-mani]');
  if(mani){
    var ws=$$('span',mani), mt=false;
    function maniMueve(){mt=false;var r=mani.getBoundingClientRect(),tot=mani.offsetHeight-innerHeight,p=Math.min(1,Math.max(0,-r.top/tot));
      var on=Math.round(p*1.15*ws.length);ws.forEach(function(w,i){w.classList.toggle('on',i<on)})}
    addEventListener('scroll',function(){if(!mt){mt=true;requestAnimationFrame(maniMueve)}},{passive:true});maniMueve();
  }

  // escena flotante de tratamientos
  var esc=$('[data-escena]');
  if(esc){
    var datos=JSON.parse($('#trat-datos').textContent), fl=$$('.flota',esc), et=$('[data-esc-t]'), ed=$('[data-esc-d]'), en=$('[data-esc-n]'), pu=$$('.esc-puntos i',esc), cur=-1, et2=false;
    esc.style.setProperty('--n',datos.length);
    var red=matchMedia('(prefers-reduced-motion: reduce)').matches;
    function escMueve(){et2=false;
      var r=esc.getBoundingClientRect(),tot=esc.offsetHeight-innerHeight,p=Math.min(1,Math.max(0,-r.top/tot));
      var idx=Math.min(datos.length-1,Math.floor(p*datos.length));
      if(idx!==cur){cur=idx;pu.forEach(function(x,i){x.classList.toggle('on',i===idx)});en.textContent='0'+(idx+1);
        et.classList.add('cambia');ed.classList.add('cambia');
        setTimeout(function(){et.textContent=datos[idx][0];ed.textContent=datos[idx][1];et.classList.remove('cambia');ed.classList.remove('cambia')},260)}
      if(red)return;
      fl.forEach(function(f,i){var v=+f.dataset.v,y=(0.5-p)*v*60,rx=(p-.5)*18*(i%2?1:-1),ry=(p-.5)*24*(i%3?-1:1);
        f.style.transform='translate3d(0,'+y.toFixed(1)+'vh,0) rotateX('+rx.toFixed(1)+'deg) rotateY('+ry.toFixed(1)+'deg) rotate(var(--r))'});
    }
    addEventListener('scroll',function(){if(!et2){et2=true;requestAnimationFrame(escMueve)}},{passive:true});escMueve();
  }

  // galería que se desliza con el scroll
  var ds=$('[data-desliza]');
  if(ds&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    var dt=false;function dsMueve(){dt=false;var r=ds.getBoundingClientRect(),p=(innerHeight-r.top)/(innerHeight+r.height);p=Math.min(1,Math.max(0,p));
      var max=Math.max(0,ds.scrollWidth-innerWidth+40);ds.style.transform='translate3d('+(-max*p).toFixed(1)+'px,0,0)'}
    addEventListener('scroll',function(){if(!dt){dt=true;requestAnimationFrame(dsMueve)}},{passive:true});dsMueve();
  }

  // cifras que cuentan
  var cs=$$('[data-cuenta]');
  if(cs.length&&'IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    var io3=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io3.unobserve(e.target);
      var el=e.target, fin=+el.dataset.cuenta, dec=+(el.dataset.dec||0), t0=null;
      function paso(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/1400),v=fin*(1-Math.pow(1-k,3));el.textContent=dec?v.toFixed(dec).replace('.',','):Math.round(v);if(k<1)requestAnimationFrame(paso)}
      requestAnimationFrame(paso)})},{threshold:.6});
    cs.forEach(function(c){io3.observe(c)});
  }

  // horario: abierto / cerrado (hora de España)
  var est=$('[data-estado]');
  if(est){
    var t=new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Madrid'}));
    var d=t.getDay(), min=t.getHours()*60+t.getMinutes();
    var tramos=d>=1&&d<=4?[[540,840],[960,1200]]:d===5?[[540,840]]:[];
    var ab=tramos.some(function(r){return min>=r[0]&&min<r[1]}), txt;
    if(ab){var r=tramos.filter(function(r){return min>=r[0]&&min<r[1]})[0];txt='Abierto ahora · hasta las '+(r[1]===840?'14:00':'20:00')}
    else{
      var sig=tramos.filter(function(r){return min<r[0]})[0];
      if(sig) txt='Cerrado · abrimos hoy a las '+(sig[0]===540?'9:00':'16:00');
      else txt='Cerrado · abrimos '+(d>=5||d===0?'el lunes':'mañana')+' a las 9:00';
    }
    est.classList.add(ab?'abierto':'cerrado'); $('b',est).textContent=txt;
    var li=$('.hor [data-dia="'+d+'"]'); if(li) li.classList.add('hoy');
  }

  // mapa bajo petición
  var bm=$('[data-cargar-mapa]');
  if(bm) bm.addEventListener('click',function(){
    var f=document.createElement('iframe');f.title='Mapa de la Clínica Esther Fernández';f.loading='lazy';f.referrerPolicy='no-referrer-when-downgrade';
    f.src='https://www.google.com/maps?q=Cl%C3%ADnica+Esther+Fern%C3%A1ndez,+Calle+Fray+Juan+Cobo+22,+Alc%C3%A1zar+de+San+Juan&output=embed';
    $('[data-mapa]').appendChild(f);
  });

  // subrayado del pie
  var sub=$('[data-subraya]');
  if(sub){if('IntersectionObserver' in window){var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){sub.classList.add('visto');io.disconnect()}},{threshold:.6});io.observe(sub)}else sub.classList.add('visto')}

  // pedir cita
  var f=$('[data-cita]');
  if(f){
    var q=new URLSearchParams(location.search).get('motivo'), err=$('[data-err]');
    if(q){
      var s=$('input[name=servicio][data-k="'+q+'"]',f); if(s) s.checked=true;
      var mo=$('input[name=motivo][data-k="'+q+'"]',f); if(mo) mo.checked=true;
      if(q==='embarazo'){var p=$('input[name=servicio][data-k=prenatal]',f);if(p)p.checked=true}
      if(q==='contracturas'||q==='espalda'||q==='rodilla'||q==='pie'){var v=$('input[name=servicio][data-k=valoracion]',f);if(v)v.checked=true}
    }
    var hoy=new Date(); f.dia.min=hoy.toISOString().slice(0,10);
    var tarde=$('[data-tarde]',f);
    function fecha(){return f.dia.value?new Date(f.dia.value+'T12:00'):null}
    function pinta(){
      var serv=$('input[name=servicio]:checked',f).value;
      var mot=$$('input[name=motivo]:checked',f).map(function(i){return i.value});
      var esFisio=/Fisioterapia/.test(serv);
      $('[data-paso-motivo]').hidden=!esFisio;
      var d=fecha();
      if(d&&d.getDay()===5){tarde.disabled=true;if(tarde.checked){$('input[name=franja]',f).checked=true}}else tarde.disabled=false;
      $('[data-r=servicio]').textContent=serv;
      $('[data-r=motivo]').textContent=esFisio&&mot.length?mot.join(', '):'—';
      var rd=$('[data-r=dia]'); if(rd) rd.textContent=d?d.toLocaleDateString('es-ES',{weekday:'short',day:'2-digit',month:'2-digit',year:'numeric'}):'Sin elegir';
      var rn=$('[data-r=num]');
      if(rn){rn.textContent=d?d.getDate():'--';$('[data-r=mes]').textContent=d?d.toLocaleDateString('es-ES',{month:'long'}):'Mes';$('[data-r=sem]').textContent=d?d.toLocaleDateString('es-ES',{weekday:'long'}):'Elige día';}
      $('[data-r=franja]').textContent=$('input[name=franja]:checked',f).value.split(' (')[0];
      $('[data-r=nombre]').textContent=f.nombre.value.trim()||'—';
      var rt=$('[data-r=tel]'); if(rt) rt.textContent=f.tel.value.trim()||'—';
      var ra=$('[data-r=ahora]'); if(ra){var n=new Date();ra.textContent=n.toLocaleDateString('es-ES',{day:'2-digit',month:'2-digit',year:'numeric'})+' '+n.toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit'})}
    }
    f.addEventListener('input',pinta); f.addEventListener('change',pinta); pinta();
    $('[data-enviar]').addEventListener('click',function(){
      var fallos=[]; [f.dia,f.nombre,f.tel].forEach(function(i){i.removeAttribute('aria-invalid')});
      var d=fecha();
      if(!d){fallos.push('el día');f.dia.setAttribute('aria-invalid','true')}
      else if(d.getDay()===0||d.getDay()===6){fallos.push('un día de lunes a viernes');f.dia.setAttribute('aria-invalid','true')}
      if(!f.nombre.value.trim()){fallos.push('tu nombre');f.nombre.setAttribute('aria-invalid','true')}
      if(f.tel.value.replace(/\D/g,'').length<9){fallos.push('un teléfono válido');f.tel.setAttribute('aria-invalid','true')}
      if(fallos.length){err.textContent='Falta '+fallos.join(', ')+'.';err.hidden=false;var x=f.querySelector('[aria-invalid=true]');if(x)x.focus();return}
      err.hidden=true;
      var serv=$('input[name=servicio]:checked',f).value, mot=$$('input[name=motivo]:checked',f).map(function(i){return i.value});
      var txt='Hola, me gustaría pedir cita.\n\nServicio: '+serv+
        (/Fisioterapia/.test(serv)&&mot.length?'\nMotivo: '+mot.join(', '):'')+
        (f.nota.value.trim()&&/Fisioterapia/.test(serv)?'\nDetalles: '+f.nota.value.trim():'')+
        '\nDía preferido: '+d.toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long'})+
        '\nFranja: '+$('input[name=franja]:checked',f).value+
        '\nNombre: '+f.nombre.value.trim()+'\nTeléfono: '+f.tel.value.trim()+
        '\n\nQuedo a la espera de que me confirméis la hora.';
      window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(txt),'_blank','noopener');
    });
  }
})();
