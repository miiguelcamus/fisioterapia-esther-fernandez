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

  // ¿Qué te pasa? (pestañas)
  $$('.zonas').forEach(function(z){
    var tabs=$$('.z-tab',z);
    tabs.forEach(function(t){t.addEventListener('click',function(){
      tabs.forEach(function(x){x.setAttribute('aria-selected',String(x===t))});
      $$('.z-pan',z).forEach(function(p){p.hidden=p.dataset.zp!==t.dataset.z});
    })});
  });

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
      $('[data-r=dia]').textContent=d?d.toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long'}):'Sin elegir';
      $('[data-r=franja]').textContent=$('input[name=franja]:checked',f).value.split(' (')[0];
      $('[data-r=nombre]').textContent=f.nombre.value.trim()||'—';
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
