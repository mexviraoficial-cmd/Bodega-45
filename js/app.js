/* ===== Funciones ===== */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],lig='target="_blank" rel="noopener"';
const wa=t=>`https://wa.me/${DATOS.whatsapp}?text=${encodeURIComponent(t)}`,abre=t=>open(wa(t),'_blank','noopener');
const hora=h=>`${h%12||12}:00 ${h<12?'a.m.':'p.m.'}`,DIA=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
const lista=a=>a.join(', ').replace(/, ([^,]*)$/,' y $1');
const ahora=new Date(new Date().toLocaleString('en-US',{timeZone:'America/Merida'})),hoy=ahora.getDay(),hAct=ahora.getHours()+ahora.getMinutes()/60,HOY=HORARIO[hoy];
/* Llena dirección, horario, enlaces, mapa y fotos en la página que se está viendo */
function datos(){
$$('[data-dir]').forEach(e=>e.textContent=DATOS.direccion);
$$('[data-wa]').forEach(e=>{e.href=wa(e.dataset.wa);e.target='_blank';e.rel='noopener'});
$$('[data-mapa]').forEach(e=>{e.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(DATOS.nombre+', '+DATOS.direccion);e.target='_blank';e.rel='noopener'});
let d=1;while(!HORARIO[(hoy+d)%7])d++;const s=(hoy+d)%7,t=HOY&&hAct>=HOY[0]&&hAct<HOY[1]?`Abierto hasta las ${hora(HOY[1])}`:HOY&&hAct<HOY[0]?`Abrimos hoy a las ${hora(HOY[0])}`:`Cerrado. Abrimos ${d===1?'mañana':'el '+DIA[s].toLowerCase()} a las ${hora(HORARIO[s][0])}`;
$$('[data-abierto]').forEach(e=>e.textContent=t);
const g=[];[1,2,3,4,5,6,0].forEach(i=>{const t=HORARIO[i]?hora(HORARIO[i][0])+' a '+hora(HORARIO[i][1]):'Cerrado',u=g.at(-1);u&&u.t===t?u.b=i:g.push({a:i,b:i,t})});
$$('[data-horario]').forEach(e=>e.innerHTML=g.map(x=>`<tr><th scope="row">${DIA[x.a]}${x.b!==x.a?' a '+DIA[x.b].toLowerCase():''}</th><td>${x.t}</td></tr>`).join(''));
if(!DATOS.direccion.includes('000'))$$('[data-vermapa]').forEach(e=>e.innerHTML=`<iframe title="Mapa de ${DATOS.nombre}" loading="lazy" src="https://www.google.com/maps?q=${encodeURIComponent(DATOS.direccion)}&output=embed"></iframe>`);
if(DATOS.fachada)$$('[data-fachada]').forEach(e=>e.innerHTML=`<img src="${DATOS.fachada}" alt="Fachada de ${DATOS.nombre}">`);
$$('[data-i]').forEach(e=>{e.src=F[e.dataset.i]||getComputedStyle(document.documentElement).getPropertyValue('--'+e.dataset.i).trim().slice(4,-1).replace(/^["']|["']$/g,'');e.removeAttribute('data-i')})}
/* Cada botón del menú abre su propia página: #/servicios, #/servicios/frenos... */
function ruta(e){
const [a,b]=location.hash.replace(/^#\/?/,'').split('/'),id=a||'inicio',P=PAGINAS[id]?.(b)||PAGINAS.inicio(),plantilla=$(`template[data-p="${P.p||id}"]`)||$('template[data-p="inicio"]');
$('#v').innerHTML=P.html||plantilla.innerHTML;P.fn?.();datos();
document.title=P.t?`${P.t} | ${DATOS.nombre}`:TITULO;
$$('header a[href^="#/"]').forEach(x=>{const r=x.getAttribute('href').slice(2);r&&(r===a||r===`${a}/${b}`)?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current')});
document.body.classList.remove('abre');$('#bm').setAttribute('aria-expanded','false');
alCambiar?.(id,b);animar(id);
if(e){scrollTo({top:0,behavior:'instant'});const h=$('#v h1');h.tabIndex=-1;h.focus({preventScroll:true})}}
addEventListener('hashchange',ruta);
$('#bm').onclick=()=>$('#bm').setAttribute('aria-expanded',document.body.classList.toggle('abre'));
document.addEventListener('click',e=>{const x=e.target.closest('[data-ir]');if(x){e.preventDefault();document.body.classList.remove('abre');$(x.dataset.ir).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
const m=e.target.closest('.sub a,.con>a');if(m){const c=m.closest('.con');c.classList.add('no');c.onmouseleave=()=>c.classList.remove('no');m.blur()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){document.body.classList.remove('abre');document.activeElement?.closest?.('.con')&&document.activeElement.blur()}});

const E=Object.entries(CLASES),img=(f,a)=>`<img data-i="${f}" alt="${a}">`,ap=(k,d,h)=>wa(`Hola, quiero apartar lugar en ${CLASES[k].n}, ${DIA[d].toLowerCase()} a las ${hora(h)}`),de=k=>SEMANA.flatMap((s,j)=>s.filter(c=>c[1]===k).map(c=>[j+1,c[0]]));
const dias=k=>{const o={};de(k).forEach(([d,h])=>(o[DIA[d]]??=[]).push(hora(h)));return Object.entries(o).map(([d,h])=>`${d} ${lista(h)}`).join('<br>')};
const CUIDA={fuerza:'Que la espalda no se doble y que subas el peso cuando toca.',box:'Que la muñeca llegue derecha y la guardia no se caiga.',funcional:'Que lleves tu propio ritmo y uses la cadera, no la espalda.',movilidad:'Que estires sin dolor y respires durante la posición.'};
/* Cómo avanzas y palabras de cada clase */
const MAS2={
fuerza:{av:['Barra vacía o con poco peso. Buscas que el movimiento salga igual en cada repetición.','Subes de poco en poco y ya sabes con cuánto calientas.','Alternas semanas pesadas y ligeras con el entrenador.'],pa:[['Serie','Un grupo de repeticiones seguidas, sin descansar.'],['Repetición','Un movimiento completo, de ida y vuelta.'],['Rack','La estructura que sostiene la barra a tu altura.'],['Seguros','Las piezas que evitan que los discos se salgan.'],['Bracing','Apretar el abdomen antes de cargar para proteger la espalda.'],['Peso de trabajo','Con el que haces tus series después de calentar.']]},
box:{av:['Guardia, pasos y golpes rectos. Terminas los rounds a tu ritmo.','Encadenas combinaciones de tres o cuatro golpes y te mueves al pegar.','Trabajas defensa y ritmo con manoplas, y aguantas rounds más parejos.'],pa:[['Round','Un tiempo de trabajo seguido de un descanso corto.'],['Guardia','La posición de pies y manos desde donde pegas y te cubres.'],['Jab','Golpe recto con la mano de adelante. Mide la distancia.'],['Recto o cross','Golpe con la mano de atrás. Lleva la fuerza de la cadera.'],['Gancho','Golpe de lado, con el codo doblado.'],['Manoplas','Los cojines que el entrenador usa para que practiques.']]},
funcional:{av:['Haces todas las estaciones con poco peso y descansas cuando lo pides.','Descansas menos y usas una pesa rusa más pesada en los ejercicios que dominas.','Terminas el circuito completo al ritmo que marca el entrenador.'],pa:[['Circuito','Varios ejercicios seguidos, uno por estación.'],['Estación','El lugar donde haces un ejercicio antes de pasar al siguiente.'],['Pesa rusa','Bola de hierro con asa. También le dicen kettlebell.'],['Swing','Balanceo de la pesa rusa con fuerza de cadera.'],['Burpee','Bajar al piso, subir y saltar, sin pausa.'],['Escalar','Hacer la versión más fácil del mismo ejercicio.']]},
movilidad:{av:['Descubres qué lado está más tieso y usas apoyos.','Aguantas las posiciones respirando tranquilo.','Notas que te agachas y levantas los brazos con menos esfuerzo.'],pa:[['Rango','Hasta dónde llega una articulación sin dolor.'],['Movilidad activa','Llegar a la posición con tu fuerza, sin jalarte.'],['Compensar','Mover otra parte del cuerpo porque la que toca no da.'],['Bisagra de cadera','Inclinarte hacia adelante sin doblar la espalda.'],['Apoyo','Bloque, banca o pared que te acerca el piso.'],['Bajar pulsaciones','Terminar suave para que el corazón regrese a su ritmo.']]}};
const SEMS=[['Empezar con poco',[[2,18,'fuerza'],[6,10,'movilidad']]],['Ganar fuerza antes del trabajo',[[1,6,'fuerza'],[3,6,'fuerza'],[5,6,'fuerza']]],['Condición al salir del trabajo',[[1,18,'box'],[3,18,'funcional'],[5,19,'box']]],['Un poco de todo',[[1,19,'fuerza'],[3,18,'funcional'],[4,18,'box'],[6,10,'movilidad']]]];
const NI=[['','Bajo','Medio','Alto'],['','Poca','Media','Mucha']];
const tarjetas=()=>$$('[data-clases]').forEach(e=>e.innerHTML=E.map(([k,c])=>`<li><a href="#/clases/${k}">${img(c.foto,'Clase de '+c.n.toLowerCase())}<h3>${c.n}</h3><p>${c.d}</p></a></li>`).join(''));
const PAGINAS={
inicio:()=>({fn(){tarjetas();$('#ds').textContent='$'+Math.min(...Object.values(PLANES));
let d=hoy,i=0,q=(SEMANA[d-1]||[]).filter(c=>c[0]>hAct);while(!q.length){i++;d=(hoy+i)%7;q=SEMANA[d-1]||[]}
$('#ht').textContent=i?`Clases del ${DIA[d].toLowerCase()}`:'Clases de hoy';
$('#hl').innerHTML=(i?q:SEMANA[d-1]).map(([h,k])=>!i&&h<=hAct?`<li class="ya"><span>${hora(h)}</span><b>${CLASES[k].n}</b><span>Ya empezó</span></li>`:`<li><span>${hora(h)}</span><b>${CLASES[k].n}</b><a href="${ap(k,d,h)}" ${lig}>Apartar</a></li>`).join('')}}),
clases(k){const c=CLASES[k];if(!c)return{t:'Clases',fn(){tarjetas();$('#ct').innerHTML=E.map(([k,c])=>`<tr><th scope="row"><a href="#/clases/${k}">${c.n}</a></th><td data-l="Cansancio">${NI[0][MAS[k].ni[0]]}</td><td data-l="Técnica">${NI[1][MAS[k].ni[1]]}</td><td data-l="Horarios">${de(k).length} por semana</td><td data-l="Para quién">${c.p.split('. ')[0].replace(/\.$/,'')}.</td></tr>`).join('')}};
const M=MAS[k];return{t:`Clase de ${c.n.toLowerCase()} en Mérida`,html:`<div class="enc"><div class="w"><div><p class="miga"><a href="#/clases">Clases</a> / ${c.n}</p><h1><em>${c.n}</em></h1><p class="l">${c.x}</p><a class="b" href="#" data-ir="#prueba">Probar ${c.n.toLowerCase()}</a></div>${img(c.foto,'Clase de '+c.n.toLowerCase())}</div></div>
<section class="dcl" style="padding-bottom:0"><div class="m" style="display:block"><div class="niv"><div><span>Cansancio</span><b>${NI[0][M.ni[0]]}</b></div><div><span>Técnica por aprender</span><b>${NI[1][M.ni[1]]}</b></div><div><span>Duración</span><b>1 hora</b></div></div></div></section>
<section class="dcl"><div class="m"><div><h2>Qué se trabaja</h2><ul>${c.q.map(x=>`<li>${x}</li>`).join('')}</ul></div><div><h2>Para quién es</h2><p>${c.p}</p><p style="margin-top:22px">Entrena: <b>${c.e}</b></p></div><div><h2>Cómo se reparte la hora</h2><ul class="hrs">${M.h.map(([a,b])=>`<li><b>${a}</b><span>${b}</span></li>`).join('')}</ul></div><div><h2>Tu primera vez</h2><p>${M.pv}</p><p style="margin-top:22px"><b>Trae:</b> ${lista(M.tr.map(x=>x[0].toLowerCase()+x.slice(1)))}.</p></div><div><h2>Cuándo hay</h2><ul>${de(k).map(([d,h])=>`<li class="hr"><span>${DIA[d]}, ${hora(h)}</span><a href="${ap(k,d,h)}" ${lig} aria-label="Apartar ${DIA[d]} ${hora(h)}">Apartar</a></li>`).join('')}</ul></div><div><h2>Dudas</h2><dl>${c.u.concat(M.u).map(([p,r])=>`<dt>${p}</dt><dd>${r}</dd>`).join('')}</dl></div></div></section>
<section class="mes ava"><div class="w"><h2>Cómo avanzas</h2><ol>${['Primer mes','Segundo y tercer mes','Después'].map((x,i)=>`<li><b>${x}</b><p>${MAS2[k].av[i]}</p></li>`).join('')}</ol><p class="nt">Es una guía. Cada persona avanza distinto según su constancia, descanso y experiencia.</p></div></section>
<section class="fa3 pal2"><div class="w"><h2>Palabras que vas a oír</h2><dl>${MAS2[k].pa.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div></section>
<section class="er"><div class="w"><h2>Errores de <em>novato</em></h2><div class="g3">${M.er.map(([a,b])=>`<div><h3>${a}</h3><p>${b}</p></div>`).join('')}</div><p style="margin-top:56px">Combina bien con ${M.co.map(x=>`<a href="#/clases/${x}">${CLASES[x].n.toLowerCase()}</a>`).join(' y ')}.</p></div></section>
<div class="otr"><div class="w"><span>Otras clases</span>${E.filter(x=>x[0]!==k).map(([j,x])=>`<a href="#/clases/${j}">${x.n}</a>`).join('')}</div></div>`}},
precios:()=>({t:'Precios',fn(){const D=Object.entries(PLANES);
$('#tp').innerHTML=D.map(([d,p])=>`<li><span>${d} días por semana</span><b>$${p}</b><small>$${Math.round(p/(d*52/12))} por visita</small><a href="${wa(`Hola, me interesa el plan de ${d} días por semana ($${p} al mes).`)}" ${lig} aria-label="Elegir plan de ${d} días">Elegir</a></li>`).join('');
$('#pd').innerHTML=D.map(([d])=>`<option value="${d}">${d} días por semana</option>`).join('');
const f=()=>{const d=+$('#pd').value,p=PLANES[d],s=PLANES[d+1];$('#po').innerHTML=`<b>$${p}</b>al mes. Son unas ${Math.round(d*52/12)} visitas, a $${Math.round(p/(d*52/12))} cada una. ${s?`Un día más por semana te cuesta $${s-p} más al mes.`:'Es el plan con la visita más barata.'}`};$('#pd').onchange=f;f()}}),
horario:()=>({t:'Horario de clases',fn(){const horas=[...new Set(SEMANA.flat().map(c=>c[0]))].sort((x,y)=>x-y);
$('#sh').innerHTML=`<tr><th scope="col">Hora</th>${[1,2,3,4,5,6].map(d=>`<th scope="col"${d===hoy?' class="d"':''}>${DIA[d]}</th>`).join('')}</tr>`;
$('#sb').innerHTML=horas.map(h=>`<tr><th scope="row">${hora(h)}</th>${SEMANA.map((s,j)=>{const c=s.find(x=>x[0]===h);return`<td data-d="${j+1}">${c?`<a class="cl" data-k="${c[1]}" href="${ap(c[1],j+1,h)}" ${lig}>${CLASES[c[1]].n}</a>`:''}</td>`}).join('')}</tr>`).join('');
$('#fil').innerHTML='<option value="">todas</option>'+E.map(([k,c])=>`<option value="${k}">${c.n.toLowerCase()}</option>`).join('');
$('#fil').onchange=e=>$$('.cl').forEach(c=>c.classList.toggle('no',!!e.target.value&&c.dataset.k!==e.target.value));
$('#dias').innerHTML=[1,2,3,4,5,6].map(d=>`<button type="button" data-v="${d}" aria-label="${DIA[d]}">${DIA[d].slice(0,3)}</button>`).join('');
const ver=d=>{$$('.sem td').forEach(t=>t.classList.toggle('ver',+t.dataset.d===d));$$('#dias button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v===d))};
const MO=[['Antes del trabajo','lunes a viernes, 6:00 y 7:00 a.m.',(d,h)=>d<6&&h<8],['A media mañana','lunes a viernes, 8:00 a.m.',(d,h)=>d<6&&h>=8&&h<12],['Saliendo del trabajo','lunes a viernes, desde las 6:00 p.m.',(d,h)=>d<6&&h>=17],['En sábado','de 8:00 a 11:00 a.m.',(d,h)=>d===6]];
$('#mo').innerHTML=MO.map(([n,s,f])=>`<tr><th scope="row">${n}<br><span style="font-weight:400;font-size:1.050rem">${s}</span></th><td>${E.map(([k,c])=>[c.n.toLowerCase(),de(k).filter(([d,h])=>f(d,h)).reduce((o,[d,h])=>((o[h]??=[]).push(DIA[d].toLowerCase()),o),{})]).map(([n,o])=>[n,Object.entries(o).map(([h,x])=>`${lista(x)} a las ${hora(+h)}`)]).filter(x=>x[1].length).map(([n,x])=>`<b>${n[0].toUpperCase()+n.slice(1)}:</b> ${x.join('; ')}`).join('<br>')}</td></tr>`).join('');
$('#as').innerHTML=SEMS.map(([n,x])=>[n,x.filter(([d,h,k])=>SEMANA[d-1]?.some(c=>c[0]===h&&c[1]===k))]).filter(x=>x[1].length>1).map(([n,x])=>`<tr><th scope="row">${n}</th><td data-l="Tu semana">${x.map(([d,h,k])=>`<b>${DIA[d]}</b> ${CLASES[k].n.toLowerCase()}, ${hora(h)}`).join('<br>')}</td><td data-l="Plan">${x.length} días, $${PLANES[x.length]} al mes</td></tr>`).join('');
$('#dias').onclick=e=>e.target.dataset.v&&ver(+e.target.dataset.v);ver(hoy||1)}}),
contacto:()=>({t:'Dónde estamos'}),
gimnasio:()=>({t:'El gimnasio por dentro',fn(){$('#qe').innerHTML=E.map(([k,c])=>`<tr><th scope="row">${c.e}</th><td data-l="Clase"><a href="#/clases/${k}">${c.n}</a></td><td data-l="Qué cuida contigo">${CUIDA[k]}</td><td data-l="Cuándo">${dias(k)}</td></tr>`).join('')}})};
$('#pc').innerHTML=E.map(([k,c])=>`<a href="#/clases/${k}">${c.n}</a>`).join('');
$('#ms').innerHTML=E.map(([k,c])=>`<a href="#/clases/${k}">${c.n}</a>`).join('');
$('#cs').innerHTML=E.map(([k,c])=>`<optgroup label="${c.n}">${de(k).map(([d,h])=>`<option>${c.n}, ${DIA[d].toLowerCase()} ${hora(h)}</option>`).join('')}</optgroup>`).join('');
/* El formulario ya sale con la clase de la página donde estás */
function alCambiar(a,b){const c=a==='clases'&&CLASES[b];$('#cs').selectedIndex=c?[...$('#cs').options].findIndex(o=>o.text.startsWith(c.n)):0}
$('#f').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target);abre(`Hola, soy ${d.get('n')} y quiero una clase de prueba.\n${d.get('c')}`)};

/* ===== Portada y personalidad ===== */
const SELLO='',FIRMA='Gimnasio de pesas y box en Mérida',PIN='<text y="-54" text-anchor="middle" style="font:900 31px Cartel;fill:#fff;opacity:1">45</text>';
const FC={fuerza:'e_pfuerza',box:'e_pbox',funcional:'e_pfuncional',movilidad:'e_pmovilidad'},ini0=PAGINAS.inicio;
const EJ={2:['Fuerza y movilidad','Empieza o ya hace otro deporte'],3:['Fuerza, funcional y movilidad','Quiere un hábito sin que le pese'],4:['Dos de fuerza, box y movilidad','Ya es constante y quiere avanzar'],5:['Dos de fuerza, dos de box o funcional y movilidad','Entrena entre semana y descansa el fin'],6:['Días fuertes alternados con pesas ligeras','Tiene experiencia y sabe descansar']};
const DISCO=[['#C8201C',118,34],['#17387A',118,34],['#FFC42E',104,30],['#2E8B4A',90,26],['#F2EBDD',76,22],['#C8201C',62,18]];
PAGINAS.inicio=()=>({fn(){$('#car').innerHTML=E.map(([k,c])=>`<li><a class="t" href="#/clases/${k}"><div class="ph">${img(FC[k]||c.foto,'Clase de '+c.n.toLowerCase())}</div><div><h3>${c.n}</h3><p>${c.d}</p><span class="mas">Conoce más</span><div class="fi" hidden><span>Cansancio <b>${NI[0][MAS[k].ni[0]].toLowerCase()}</b></span><span>Técnica <b>${NI[1][MAS[k].ni[1]].toLowerCase()}</b></span><span>Horarios <b>${de(k).length} por semana</b></span><span>Entrena <b>${c.e}</b></span></div></div></a></li>`).join('');
let d=hoy,i=0,q=(SEMANA[d-1]||[]).filter(c=>c[0]>hAct);while(!q.length){i++;d=(hoy+i)%7;q=SEMANA[d-1]||[]}
$('#ht').innerHTML=i?`La cartelera <em>del ${DIA[d].toLowerCase()}</em>`:'La cartelera <em>de hoy</em>';
$('#hl').innerHTML=(i?q:SEMANA[d-1]).map(([h,k])=>!i&&h<=hAct?`<li class="ya"><span>${hora(h)}</span><b>${CLASES[k].n}</b><span>Ya empezó</span></li>`:`<li><span>${hora(h)}</span><b>${CLASES[k].n}</b><a href="${ap(k,d,h)}" ${lig}>Apartar</a></li>`).join('');
let x=0;$('#dis').innerHTML=DISCO.map(([c,r,w])=>{const o=`<rect class="di2 iz no" x="${312-x-w}" y="${135-r}" width="${w}" height="${2*r}" rx="5" fill="${c}" stroke="#161312" stroke-width="3"/><rect class="di2 de no" x="${688+x}" y="${135-r}" width="${w}" height="${2*r}" rx="5" fill="${c}" stroke="#161312" stroke-width="3"/>`;x+=w+3;return o}).join('');
$('#op').innerHTML=Object.keys(PLANES).map(d=>`<button type="button" data-d="${d}">${d} días</button>`).join('');
const pon=d=>{$$('#dis rect').forEach((r,i)=>{const n=i>>1;r.classList.toggle('no',n>=d);r.style.transitionDelay=n<d?n*70+'ms':'0ms'});$$('#op button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.d===d));$('#pp').innerHTML=`<b>$${PLANES[d]}</b>al mes. Cada visita te sale en unos $${Math.round(PLANES[d]/(d*52/12))}.`;$('#ej').innerHTML=`<div><b>Tu semana</b>${EJ[d][0]}</div><div><b>Le queda a quien</b>${EJ[d][1]}</div><div><b>Al mes</b>Unas ${Math.round(d*52/12)} visitas</div>`;$('#pw').dataset.wa=`Hola, me interesa el plan de ${d} días por semana ($${PLANES[d]} al mes).`;datos()};
$('#op').onclick=e=>e.target.dataset.d&&pon(+e.target.dataset.d);pon(3);
if(!quieto&&'IntersectionObserver'in window){$$('#dis rect').forEach(r=>r.classList.add('no'));let y=0;const o=new IntersectionObserver(a=>{if(a[0].isIntersecting&&!y){y=1;o.disconnect();const b=$('#op [aria-pressed=true]');b&&pon(+b.dataset.d)}},{threshold:.5});o.observe($('.bar svg'))}}});
const fin=()=>{};

const BAND={clases:['e_grupo','Mismo ejercicio, cada quien a su nivel'],precios:['e_discos','Los discos y el área de pesas entran en todos los planes'],horario:['e_pfuerza','El área de pesas sigue abierta durante las clases'],contacto:['e_sala','Interior de la bodega'],gimnasio:['e_nave','Área de pesas']};
const KICK={'Lo que más nos preguntan':['Dudas','Si la tuya no está, escríbenos. Contestamos dentro del horario.','e_movilidad','Movilidad, la clase más tranquila'],'¿Cuál es la tuya?':['Orientación','Piensa en qué quieres lograr y cuántos días puedes venir de verdad. Puedes combinar clases dentro de tu plan.','e_pbox'],'Sin letra chiquita':['Pagos','Profeco aconseja preguntar siempre por costo total, renovación y cancelación. Aquí están las respuestas.','e_discos'],'Errores de novato':['Cuídate','Casi todos cometemos estos al empezar. El entrenador te corrige, pero ayuda saberlos antes.'],'Qué hay adentro':['Instalaciones','Pide que te enseñen el lugar completo, regaderas incluidas, antes de decidir.','e_discos'],'Frente a frente':['Comparación',''],'Encuentra tu hora':['Por momento del día',''],'¿Cuál te conviene?':['Tu plan',''],'Ven a probar':['Clase de prueba',''],'Qué puedes hacer con cada plan':['Ejemplos','']};

/* Etiqueta y explicación de cada sección, y foto en las páginas interiores */
function arregla(id){const pp=$('#v .enc .w.pp');if(pp){const f=$('#v .fot2');f?(f.className='ph fs',pp.querySelector('.pan').before(f)):pp.querySelector('.pan').insertAdjacentHTML('beforebegin',`<div class="dj fs">${DIB[location.hash.split('/').pop()]||''}</div>`)}
const e=$('#v .enc.sf');if(e&&BAND[id]&&!e.querySelector('.pp')){e.classList.add('cf');e.querySelector('.w').insertAdjacentHTML('beforeend',`<figure class="ph"><img data-i="${BAND[id][0]}" alt=""><figcaption>${BAND[id][1]}</figcaption></figure>`)}
$$('#v h2,.cot h2,.pru h2').forEach(h=>{const k=KICK[h.textContent.replace(/\s+/g,' ').trim()];if(!k||h.matches('.sinfoto')||h.previousElementSibling?.matches('.kic'))return;const d=document.createElement('div');d.className='lat';h.before(d);d.innerHTML='';d.append(h);d.insertAdjacentHTML('beforeend',(k[1]?`<p class="nt">${k[1]}</p>`:'')+(k[2]?`<figure><div class="ph"><img data-i="${k[2]}" alt=""></div>${k[3]?`<figcaption style="padding-top:7px">${k[3]}</figcaption>`:''}</figure>`:''))});datos()}
/* ===== Movimiento y croquis ===== */
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;if(!quieto&&'IntersectionObserver'in window)document.documentElement.classList.add('mv');
/* El croquis se dibuja solo con la dirección: "Calle 45 #000 entre 60 y 62". Pares: norte a sur. Nones: oriente a poniente. */
function croquis(){const m=DATOS.direccion.match(/calle (\d+)\D.*? (?:entre|x) (\d+) y (\d+)/i);$$('[data-croquis]').forEach(e=>{if(!m){e.innerHTML='';return}
const [,c,a,b]=m.map(Number),lo=Math.min(a,b),hi=Math.max(a,b),non=c%2,h=non?[c-2,c,c+2]:[lo-2,lo,hi,hi+2],J=[-3,-2,-1,0,1,2,3,4],v=non?J.map(i=>hi-2*i):[c+4,c+2,c,c-2,c-4];
const X=non?J.map(i=>290+220*i):[-100,150,400,650,900],Y=non?[95,300,505]:[30,205,395,570];let n=0;e.innerHTML='<i></i>';const red=e.closest('.ubi')&&typeof giro!=='undefined',V=600*e.clientWidth/(e.clientHeight||440),Q=Math.max(800,V),xt=red?232:non?Math.max(180,400-V/2+62):Math.max(275,400-V/2+62),xn=red?600:Math.min(620,400+V/2-48);
const L=(d,p)=>`<path class="c${p?' p':''}" pathLength="1" style="--n:${n++}" d="${d}"/>`;
const px=non?400:436,py=non?268:300;
e.innerHTML=`<svg class="cq" viewBox="${400-Q/2} 0 ${Q} 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Croquis: ${DATOS.nombre} en la calle ${c}, entre ${a} y ${b}">${v.map((k,i)=>k===c?'':L(`M${X[i]} -20V620`)).join('')}${h.map((k,i)=>k===c?'':L(`M-400 ${Y[i]}H1200`)).join('')}${non?L('M-400 300H1200',1):L('M400 -20V620',1)}
${v.map((k,i)=>k>0?`<text x="${X[i]}" y="${non?205:120}" text-anchor="middle" transform="rotate(-90 ${X[i]} ${non?205:120})" dy="6">Calle ${k}</text>`:'').join('')}${h.map((k,i)=>k>0?`<text x="${xt}" y="${Y[i]+6}" text-anchor="middle">Calle ${k}</text>`:'').join('')}
<g transform="translate(${px} ${py})"><circle class="onda" r="12" fill="none" stroke="var(--mk)" stroke-width="4" opacity="0"/><g class="pin"><path d="M0 0C-13-24-34-39-34-64a34 34 0 0168 0C34-39 13-24 0 0z" fill="var(--mk)"/>${PIN}</g></g>
<g transform="translate(${xn} 400)"><path d="M0-22L9 14 0 7-9 14z" fill="var(--mt)"/><text y="34" text-anchor="middle">Norte</text></g></svg>`})}
let io;function animar(id){
document.body.dataset.pag=id;arregla(id);cortes();borde();croquis();
$$('#v h1').forEach(h=>{if(!h.previousElementSibling?.matches('.kk'))h.insertAdjacentHTML('beforebegin',`<p class="kk">${SELLO}<span>${FIRMA}</span></p>`)});
$$('#v .miga').forEach(m=>{const k=m.nextElementSibling;k?.matches('.kk')&&m.before(k)});
if(!document.documentElement.classList.contains('mv')){$$('h1,h2,.ph,[data-croquis],.rvx').forEach(e=>e.classList.add('in'));fin();return}
io?.disconnect();io=new IntersectionObserver(es=>{let k=0;es.forEach(e=>{if(!e.isIntersecting)return;e.target.style.setProperty('--d',Math.min(k++,7)*90+'ms');e.target.classList.add('in');io.unobserve(e.target);if(e.target.matches('.ph'))setTimeout(()=>e.target.classList.add('fin'),2200)})},{rootMargin:'0px 0px -7% 0px',threshold:.06});
/* título palabra por palabra */
$$('#v h1').forEach(h=>{let n=0;[...h.childNodes].forEach(x=>{if(x.nodeType===3){const f=document.createDocumentFragment();x.textContent.split(/(\s+)/).forEach(p=>{if(!p.trim()){f.append(p);return}const s=document.createElement('span');s.className='pal';s.textContent=p;s.style.setProperty('--n',n++);f.append(s)});x.replaceWith(f)}else{x.classList.add('pal');x.style.setProperty('--n',n++)}});io.observe(h)});
$$('#v h2,#v li,#v details,#v .g3>div,#v dl>div,#v tbody tr,#v .ph,#v .enc p,#v .enc .b,#v .por p,#v figcaption,.nt,#v .bs,#v .lug,#v section p,#v .pan,.cot h2,.cot form,.pru h2,.pru form,.pru dl').forEach(e=>{if(e.closest('.no-rv')||e.closest('.sem')||e.closest('.kk')||e.matches('.ph figcaption')||(e.parentElement.closest('.rv')&&!e.matches('.ph')))return;e.classList.add('rv');io.observe(e)});
$$('#v [data-croquis],.rvx').forEach(e=>io.observe(e));fin()}
let primera=1;addEventListener('hashchange',()=>{if(quieto)return;const c=$('#cor');c.classList.remove('va');c.offsetWidth;c.classList.add('va')});

/* Cortes en diagonal con las tres cuerdas del ring */
const corte=(n,c,s)=>{const a=n%2?[84,14]:[24,74],l=(d,k)=>`<path d="M0 ${a[0]-d}L1440 ${a[1]-d}" stroke="${k}" stroke-width="5" vector-effect="non-scaling-stroke"/>`;return `<svg class="cor-s" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">${s?.matches?.('.dosb')&&innerWidth>980?'<defs><linearGradient id="mit" gradientUnits="userSpaceOnUse" x1="'+(620+47*1440/innerWidth)+'" y1="36" x2="'+(820+47*1440/innerWidth)+'" y2="64"><stop offset=".5" stop-color="#C8201C"/><stop offset=".5" stop-color="#F7ECD4"/></linearGradient></defs>':''}<path d="M0 ${a[0]}L1440 ${a[1]}V101H0Z" fill="${s?.matches?.('.dosb')&&innerWidth>980?'url(#mit)':c}"/>${n%2?'':l(0,'#C8201C')+l(9,'#fff')+l(18,'#17387A')}</svg>`};
function borde(){const s=$('#bor');if(!s)return;const p=s.parentElement,f=p.querySelector('.ph').getBoundingClientRect(),r=p.getBoundingClientRect(),ch=innerWidth<=980,W=ch?r.width:150,H=ch?54:r.height;
s.style.cssText=ch?`left:0;top:${f.height-53}px;width:${W}px;height:${H}px`:`left:${f.left-r.left-1}px;top:0;width:${W}px;height:${H}px`;s.setAttribute('viewBox',`0 0 ${W} ${H}`);
const q=ch?[[0,42],[W,6]]:[[130,0],[8,H]],ln=(d,k)=>ch?`<path d="M0 ${q[0][1]-d}L${W} ${q[1][1]-d}" stroke="${k}" stroke-width="5"/>`:`<path d="M${q[0][0]+d} 0L${q[1][0]+d} ${H}" stroke="${k}" stroke-width="6"/>`;
s.innerHTML=(ch?`<path d="M0 ${q[0][1]}L${W} ${q[1][1]}V${H}H0Z" fill="#F7ECD4"/>`:`<path d="M0 0H${q[0][0]}L${q[1][0]} ${H}H0Z" fill="#F7ECD4"/>`)+ln(0,'#C8201C')+ln(ch?-9:-11,'#fff')+ln(ch?-18:-22,'#17387A')}
/* La barra se toca: a la barra vacía le pone un disco, a un disco lo quita */
const ini1=PAGINAS.inicio;PAGINAS.inicio=()=>{const o=ini1();return{fn(){o.fn();const D=Object.keys(PLANES).map(Number),act=()=>+$('#op [aria-pressed=true]').dataset.d,ir=d=>{if(!D.includes(d))return;$(`#op [data-d="${d}"]`).click();$('#men').disabled=d===D[0];$('#masd').disabled=d===D.at(-1);const b=$('#barra');b.classList.remove('bota');b.offsetWidth;b.classList.add('bota')};
$('#men').onclick=()=>ir(act()-1);$('#masd').onclick=()=>ir(act()+1);$('#barra').onclick=e=>{const d=act();e.target.matches('.di2:not(.no)')?ir(d-1):ir(d+1)};$('#op').addEventListener('click',e=>{const d=+e.target.dataset.d;if(d&&e.isTrusted){$('#men').disabled=d===D[0];$('#masd').disabled=d===D.at(-1)}})}}};

/* Cambia los cortes rectos por la forma del negocio, según el color de cada sección */
function cortes(){$$('.cor-s').forEach(e=>e.remove());$$('.con-c').forEach(e=>e.classList.remove('con-c'));const B=[...$('#v').children,$('.cot,.pru'),$('footer')].filter(e=>e&&e.offsetHeight>8);const col=e=>{for(;e;e=e.parentElement){const c=getComputedStyle(e).backgroundColor;if(c&&!/, 0\)$|transparent/.test(c))return c}return '#fff'};let n=0;
B.forEach((e,i)=>{const s=B[i+1];if(!s)return;const a=col(e),b=col(s);if(a===b)return;e.classList.add('con-c');e.insertAdjacentHTML('beforeend',corte(n++,b,s))})}
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(borde,150)});document.fonts?.ready.then(()=>setTimeout(borde,60));addEventListener('load',borde);
/* fotos */
const F={e_box:'img/e_box.webp',e_boxg:'img/e_boxg.webp',e_discos:'img/e_discos.webp',e_fuerza:'img/e_fuerza.webp',e_funcional:'img/e_funcional.webp',e_grupo:'img/e_grupo.webp',e_movilidad:'img/e_movilidad.webp',e_nave:'img/e_nave.webp',e_pbox:'img/e_pbox.webp',e_pfuerza:'img/e_pfuerza.webp',e_pfuncional:'img/e_pfuncional.webp',e_pmovilidad:'img/e_pmovilidad.webp',e_sala:'img/e_sala.webp'};datos();ruta();
