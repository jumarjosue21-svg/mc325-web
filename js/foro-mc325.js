import * as fb from './foro-firebase.js?v=20261202-foro1';
(() => {
  'use strict';
  const LIMITE_POR_PAGINA = 10;
  const $ = (id) => document.getElementById(id);

  const html = (valor) => String(valor ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const simple = (s) => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const fecha = (s) => { const d = new Date(s); return isNaN(d.getTime()) ? '' : new Intl.DateTimeFormat('es-PE',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}).format(d); };
  const corto = (s,n=170) => s.length > n ? s.slice(0,n-1).trimEnd()+'…' : s;
  const msg = (s) => window.alert(s);

  let preguntas = [];
  let categorias = [{id:'general',nombre:'General'},{id:'examenes',nombre:'Exámenes'}];
  let usuario = null;
  let filtro = 'todas';
  let unidadFiltro = 'todas';
  let busqueda = '';
  let orden = 'actividad';
  let visible = LIMITE_POR_PAGINA;
  let preguntaAbierta = null;
  let edicionPregunta = null;
  let edicionRespuesta = null;
  let versionPregunta=null,versionRespuesta=null;

  let administrador=false, listo=false, ocupado=false, hiloRespuestas=[], cancelarHilo=null, versionSesion=0;
  const aviso = (texto) => { $('foro-estado').textContent=texto; };
  const puedePublicar=()=>Boolean(usuario&&fb.auth.currentUser?.uid===usuario.id);
  function guardarAlias(nombre) { if(usuario) usuario.alias=nombre; $('foro-autor').value=nombre; $('foro-respuesta-autor').value=nombre; }
  function esPropio(obj) { return Boolean(puedePublicar() && obj && obj.autorId===usuario.id); }
  function puedeModerar(obj) { return esPropio(obj)||(puedePublicar()&&administrador); }
  function controles() {
    $('foro-btn-nueva').disabled=!listo||ocupado;
    $('foro-guardar-pregunta').disabled=!listo||ocupado||!puedePublicar();
    $('foro-publicar-respuesta').disabled=!listo||ocupado||!puedePublicar();
    $('foro-form-respuesta').hidden=!puedePublicar();
    $('foro-login-respuesta').hidden=puedePublicar();
  }
  function pedirAcceso(){ $('foro-entrar').click(); }
  async function operar(fn){if(ocupado||!listo||!puedePublicar())return false;ocupado=true;controles();try{await fn();return true;}catch(e){console.error(e);msg('No se pudo guardar: '+(e.code==='permission-denied'?'Permiso denegado. Comprueba tu sesión y las reglas de Firestore.':e.message));return false;}finally{ocupado=false;controles();}}
  function cerrarHilo(){cancelarHilo?.();cancelarHilo=null;preguntaAbierta=null;hiloRespuestas=[];cancelarEdicionRespuesta();cambiarVista(false);renderizarLista();}
  function observarHilo(id){cancelarHilo?.();hiloRespuestas=[];cancelarHilo=fb.observarRespuestas(id,(datos,servidor)=>{if(preguntaAbierta!==id)return;hiloRespuestas=datos;renderizarHilo();},e=>{if(preguntaAbierta!==id)return;console.error(e);$('foro-respuestas-lista').textContent='No se pudieron cargar las respuestas. Vuelve a abrir la consulta.';});}
  async function cargarUnidades() {
    // El listado es opcional: si no existe aún, el foro sigue funcionando.
    try {
      const r = await fetch('data/unidades.json', {cache:'no-store'});
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const valores = await r.json();
      if (!Array.isArray(valores)) throw new Error('Formato no válido');
      const lista = valores.filter(u => u && typeof u.id === 'string' && u.id !== 'silabo')
        .map((u,i) => ({id:u.id,nombre:`Unidad ${i+1}: ${u.nombre || 'Sin título'}`}));
      categorias = [...lista,{id:'examenes',nombre:'Exámenes'},{id:'general',nombre:'General'}];
    } catch (e) {
      categorias = [
        {id:'unidad1',nombre:'Unidad 1'},{id:'unidad2',nombre:'Unidad 2'},
        {id:'unidad3',nombre:'Unidad 3'},{id:'unidad4',nombre:'Unidad 4'},
        {id:'examenes',nombre:'Exámenes'},{id:'general',nombre:'General'}
      ];
    }
    // Un tema antiguo puede apuntar a una unidad que ya se eliminó.
    for (const p of preguntas) if (!categorias.some(c=>c.id===p.unidad)) categorias.push({id:p.unidad,nombre:'Unidad anterior'});
    const selects = [$('foro-unidad-pregunta'),$('foro-filtro-unidad')];
    selects.forEach((s,i) => {
      const antes = s.value;
      s.replaceChildren();
      if (i===1) s.add(new Option('Todas las unidades','todas'));
      for (const c of categorias) s.add(new Option(c.nombre,c.id));
      s.value = [...s.options].some(o=>o.value===antes) ? antes : (i===1 ? 'todas' : 'general');
    });
  }
  const etiquetaUnidad = id => categorias.find(c=>c.id===id)?.nombre || (id || 'General');
  const respuestas = p => p?.id===preguntaAbierta ? hiloRespuestas : [];
  const cantidad = p => Number(p?.cantidad)||0;
  const estado = p => p.resuelta ? 'resuelta' : (cantidad(p) ? 'respondida' : 'abierta');
  const nombreEstado = p => p.resuelta ? 'Resuelta' : (cantidad(p) ? 'Respondida' : 'Sin responder');

  async function convertirImagen(archivo) {
    if (!archivo) return null;
    if (!['image/jpeg','image/png','image/webp'].includes(archivo.type)) throw new Error('Selecciona una imagen JPG, PNG o WEBP.');
    if (archivo.size > 4*1024*1024) throw new Error('La imagen no puede superar 4 MB.');
    const data = await new Promise((resolver,rechazar) => {
      const lector = new FileReader(); lector.onload = () => resolver(lector.result); lector.onerror = () => rechazar(new Error('No se pudo leer la imagen.')); lector.readAsDataURL(archivo);
    });
    const imagen = await new Promise((resolver,rechazar) => {
      const img = new Image(); img.onload = () => resolver(img); img.onerror = () => rechazar(new Error('La imagen no pudo abrirse.')); img.src = data;
    });
    const limite = 1000, escala = Math.min(1,limite/Math.max(imagen.naturalWidth,imagen.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1,Math.round(imagen.naturalWidth*escala));
    canvas.height = Math.max(1,Math.round(imagen.naturalHeight*escala));
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('El navegador no pudo procesar la imagen.');
    ctx.fillStyle = 'white'; ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.drawImage(imagen,0,0,canvas.width,canvas.height);
    for(let q=.85;q>=.24;q-=.1){const comprimida=canvas.toDataURL('image/jpeg',q);if(comprimida.length<=120000)return comprimida;}
    throw new Error('La imagen sigue siendo demasiado grande. Recorta la zona de interés o elige otra imagen.');
  }
  function insertarImagen(destino, cadena) {
    if (typeof cadena !== 'string' || !/^data:image\/jpeg;base64,[a-z0-9+/=]+$/i.test(cadena)) return;
    const img = document.createElement('img'); img.src = cadena; img.alt = 'Imagen adjunta al mensaje'; img.className = 'foro-post-image'; img.loading = 'lazy';
    destino.append(img);
  }

  function pintarContadores() {
    $('foro-total-consultas').textContent = preguntas.length;
    $('foro-total-pendientes').textContent = preguntas.filter(p=>!p.resuelta).length;
    $('foro-total-resueltas').textContent = preguntas.filter(p=>p.resuelta).length;
  }
  function filtrarOrdenar() {
    const encontrados = preguntas.filter(p => {
      if (filtro === 'sin-responder' && (p.resuelta || cantidad(p) !== 0)) return false;
      if (filtro === 'resueltas' && !p.resuelta) return false;
      if (filtro === 'mias' && !esPropio(p)) return false;
      if (unidadFiltro !== 'todas' && p.unidad !== unidadFiltro) return false;
      if (busqueda && !simple([p.titulo,p.cuerpo,p.autor,etiquetaUnidad(p.unidad)].join(' ')).includes(simple(busqueda))) return false;
      return true;
    });
    encontrados.sort((a,b)=>{
      if (orden==='respuestas') return cantidad(b)-cantidad(a) || new Date(b.creada)-new Date(a.creada);
      return new Date(orden==='recientes'?b.creada:(b.actualizada||b.creada)) - new Date(orden==='recientes'?a.creada:(a.actualizada||a.creada));
    });
    return encontrados;
  }
  function renderizarLista() {
    pintarContadores();
    const lista = $('foro-lista'), items = filtrarOrdenar();
    $('foro-conteo').textContent = `${items.length} ${items.length===1?'consulta':'consultas'}`;
    lista.replaceChildren();
    if (!items.length) {
      lista.innerHTML = `<div class="foro-empty"><i class="fa-regular fa-comments"></i><h4>${preguntas.length?'No hay consultas con estos filtros':'Todavía no hay consultas publicadas'}</h4><p>${preguntas.length?'Cambia la búsqueda o los filtros para ver otros resultados.':'Haz la primera pregunta para comenzar a construir el foro del curso.'}</p></div>`;
    }
    for (const p of items.slice(0,visible)) {
      const e = document.createElement('div'); e.className='foro-row';
      e.innerHTML = `
        <div class="foro-avatar" aria-hidden="true">${html((p.autor||'A').trim().slice(0,1).toUpperCase())}</div>
        <div class="foro-row-main">
          <div class="foro-tags"><span class="foro-tag ${estado(p)}">${nombreEstado(p)}</span><span class="foro-tag unidad">${html(etiquetaUnidad(p.unidad))}</span></div>
          <button type="button" class="foro-row-title" data-abrir="${html(p.id)}">${html(p.titulo)}</button>
          <p>${html(corto(p.cuerpo.replace(/\s+/g,' ').trim()))}${p.imagen?' · 📎 Imagen adjunta':''}</p>
          <div class="foro-row-meta">${html(p.autor)} · ${html(fecha(p.creada))}</div>
        </div>
        <div class="foro-row-stats"><div><strong>${cantidad(p)}</strong><span>respuestas</span></div></div>`;
      lista.append(e);
    }
    $('foro-ver-mas').hidden = items.length <= visible;
  }

  function cambiarVista(hilo) {
    $('foro-vista-lista').hidden = Boolean(hilo);
    $('foro-vista-hilo').hidden = !hilo;
    if (hilo) $('foro-vista-hilo').scrollIntoView({behavior:'smooth',block:'start'});
  }
  function abrirComposer(id=null) {
    if(!puedePublicar())return pedirAcceso();
    const p = id ? preguntas.find(x=>x.id===id) : null;
    if (id && (!p || !esPropio(p))) return;
    edicionPregunta = p?.id || null;versionPregunta=p?.actualizada||null;
    cancelarHilo?.();cancelarHilo=null;preguntaAbierta=null;hiloRespuestas=[];
    cambiarVista(false);
    $('foro-composer').hidden = false;
    $('foro-composer-titulo').innerHTML = p ? '<i class="fa-regular fa-pen-to-square"></i> Editar consulta' : '<i class="fa-regular fa-pen-to-square"></i> Publicar una consulta';
    $('foro-guardar-pregunta').textContent = p ? 'Guardar cambios' : 'Publicar consulta';
    $('foro-autor').value = p?.autor || usuario?.alias || '';
    $('foro-unidad-pregunta').value = p?.unidad || 'general';
    $('foro-titulo').value = p?.titulo || '';
    $('foro-cuerpo').value = p?.cuerpo || '';
    $('foro-imagen').value = '';
    $('foro-imagen-nota').textContent = p?.imagen ? 'La imagen anterior se conserva si no eliges otra.' : 'JPG, PNG o WEBP, máximo 4 MB de origen. Se comprime a 120 KB como máximo.';
    $('foro-composer').scrollIntoView({behavior:'smooth',block:'start'});
    $('foro-titulo').focus({preventScroll:true});
  }
  function cerrarComposer() { $('foro-composer').hidden=true; edicionPregunta=null; versionPregunta=null; $('foro-form-pregunta').reset(); }
  async function guardarPregunta(e) {
    e.preventDefault(); if(!puedePublicar())return pedirAcceso();
    const uid=usuario.id, id=edicionPregunta, autor=$('foro-autor').value.trim(),titulo=$('foro-titulo').value.trim(),cuerpo=$('foro-cuerpo').value.trim(),unidad=$('foro-unidad-pregunta').value;
    const anterior=id?preguntas.find(p=>p.id===id&&esPropio(p)):null;
    if(id&&!anterior)return msg('La consulta no está disponible.');
    if(autor.length<2||titulo.length<6||cuerpo.length<15)return msg('Completa los campos.');
    const archivo=$('foro-imagen').files[0],version=versionPregunta;let nuevo=id;
    const ok=await operar(async()=>{const imagen=await convertirImagen(archivo);const datos={autor,titulo,cuerpo,unidad,imagen:imagen||anterior?.imagen||null};if(id)await fb.editarConsulta(uid,id,datos,version);else nuevo=await fb.crearConsulta(uid,datos);});
    if(!ok||usuario?.id!==uid)return;guardarAlias(autor);cerrarComposer();if(preguntas.some(p=>p.id===nuevo))abrirHilo(nuevo);else aviso('Consulta publicada. Aparecerá en la lista al sincronizar.');
  }
  function abrirHilo(id) {
    const p=preguntas.find(x=>x.id===id);if(!p)return;
    cerrarComposer();preguntaAbierta=id;cancelarEdicionRespuesta();cambiarVista(true);observarHilo(id);renderizarHilo();controles();
  }
  // Serializa las actualizaciones de Firestore con el renderizado de MathJax.
  let colaMatematica = Promise.resolve();
  let revisionHilo = 0;
  function renderizarHilo() {
    const revision = ++revisionHilo;
    const id = preguntaAbierta;
    colaMatematica = colaMatematica.catch(e=>console.warn('Foro:',e)).then(async()=>{
      if(revision!==revisionHilo || !id || id!==preguntaAbierta) return;
      await renderizarHiloActual(id);
    }).catch(e=>console.warn('Foro:',e));
  }
  async function renderizarHiloActual(id) {
    const p=preguntas.find(x=>x.id===preguntaAbierta);
    if (!p) { cerrarHilo(); return; }
    const cont=$('foro-detalle-pregunta'), lista=$('foro-respuestas-lista');
    // MathJax debe olvidar las fórmulas antiguas ANTES de sustituir el DOM.
    if(window.MathJax?.typesetClear) window.MathJax.typesetClear([cont,lista]);
    cont.replaceChildren();
    cont.innerHTML=`<div class="foro-post-top">
      <div class="foro-avatar" aria-hidden="true">${html((p.autor||'A').slice(0,1).toUpperCase())}</div>
      <div class="foro-post-content"><div class="foro-tags"><span class="foro-tag ${estado(p)}">${nombreEstado(p)}</span><span class="foro-tag unidad">${html(etiquetaUnidad(p.unidad))}</span></div>
      <h2>${html(p.titulo)}</h2><div class="foro-post-meta">Publicado por ${html(p.autor)} · ${html(fecha(p.creada))}</div></div></div>`;
    const cuerpo=crearBloqueForo(p.cuerpo); cont.append(cuerpo);
    insertarImagen(cont,p.imagen);
    if (puedeModerar(p)) {
      const acciones=document.createElement('div'); acciones.className='foro-post-actions';
      acciones.innerHTML=`<button type="button" class="btn-outline" data-accion="resolver">${p.resuelta?'Reabrir consulta':'Marcar como resuelta'}</button>${esPropio(p)?'<button type="button" class="btn-outline" data-accion="editar-pregunta">Editar</button>':''}<button type="button" class="btn-outline" data-accion="borrar-pregunta">Eliminar</button>`;
      cont.append(acciones);
    }
    lista.replaceChildren();
    $('foro-respuestas-titulo').textContent = `Respuestas (${cantidad(p)})`;
    if (!respuestas(p).length) lista.innerHTML='<p class="foro-no-respuestas">Todavía no hay respuestas. Puedes aportar la primera explicación.</p>';
    for (const r of respuestas(p)) {
      const e=document.createElement('article'); e.className='foro-respuesta';
      e.innerHTML=`<div class="foro-respuesta-cabecera"><div class="foro-avatar" aria-hidden="true">${html((r.autor||'A').slice(0,1).toUpperCase())}</div><div><strong>${html(r.autor)}</strong><br><small>${html(fecha(r.creada))}</small></div></div>`;
      const texto=crearBloqueForo(r.cuerpo); e.append(texto);
      insertarImagen(e,r.imagen);
      if (puedeModerar(r)) {
        const acciones=document.createElement('div'); acciones.className='foro-respuesta-actions';
        acciones.innerHTML=`${esPropio(r)?`<button type="button" class="btn-outline" data-accion="editar-respuesta" data-id="${html(r.id)}">Editar</button>`:''}<button type="button" class="btn-outline" data-accion="borrar-respuesta" data-id="${html(r.id)}">Eliminar</button>`;
        e.append(acciones);
      }
      lista.append(e);
    }
    await renderizarMatematicas([cont,lista],id);
  }
  function crearBloqueForo(texto) {
    const wrap=document.createElement('div');
    wrap.className='foro-prose';
    const normalizado=String(texto||'').replace(/\r\n?/g,'\n').trim();
    if(!normalizado) return wrap;
    // Extrae primero las fórmulas completas: incluso si contienen saltos
    // de línea internos. Nunca interpreta HTML enviado por los usuarios.
    const patron=/\$\$[\s\S]*?\$\$|\\\[[\s\S]*?\\\]/g;
    let inicio=0;
    function agregarTexto(fragmento){
      for(const bloque of fragmento.split(/\n\s*\n+/).map(t=>t.trim()).filter(Boolean)){
        const p=document.createElement('p');
        p.textContent=bloque;
        wrap.append(p);
      }
    }
    for(const coincidencia of normalizado.matchAll(patron)){
      agregarTexto(normalizado.slice(inicio,coincidencia.index));
      const div=document.createElement('div');
      div.className='foro-math-block';
      div.textContent=coincidencia[0];
      wrap.append(div);
      inicio=coincidencia.index+coincidencia[0].length;
    }
    agregarTexto(normalizado.slice(inicio));
    return wrap;
  }

  async function renderizarMatematicas(contenedores,id) {
    try {
      if(window.MathJax?.startup?.promise) await window.MathJax.startup.promise;
      if(preguntaAbierta!==id || $('foro-vista-hilo').hidden) return;
      if(window.MathJax?.typesetPromise) await window.MathJax.typesetPromise(contenedores);
    } catch(err) { console.warn('MathJax:',err); }
  }
  function editarRespuesta(id) {
    const p=preguntas.find(x=>x.id===preguntaAbierta); const r=respuestas(p).find(x=>x.id===id && esPropio(x)); if (!r) return;
    edicionRespuesta=r.id;versionRespuesta=r.editada; $('foro-respuesta-autor').value=r.autor; $('foro-respuesta-texto').value=r.cuerpo; $('foro-respuesta-imagen').value='';
    $('foro-publicar-respuesta').textContent='Guardar cambios'; $('foro-cancelar-respuesta').hidden=false;
    $('foro-form-respuesta').scrollIntoView({behavior:'smooth',block:'center'});
  }
  function cancelarEdicionRespuesta() { edicionRespuesta=null; versionRespuesta=null; $('foro-form-respuesta').reset(); $('foro-respuesta-autor').value=usuario?.alias||''; $('foro-cancelar-respuesta').hidden=true; $('foro-publicar-respuesta').textContent='Publicar respuesta'; }
  async function guardarRespuesta(e) {
    e.preventDefault();if(!puedePublicar())return pedirAcceso();const p=preguntas.find(x=>x.id===preguntaAbierta);if(!p)return;
    const uid=usuario.id, autor=$('foro-respuesta-autor').value.trim(),cuerpo=$('foro-respuesta-texto').value.trim(),rid=edicionRespuesta;
    const r=rid?respuestas(p).find(x=>x.id===rid&&esPropio(x)):null;
    if(rid&&!r)return msg('La respuesta ya no está disponible.');if(autor.length<2||cuerpo.length<2)return msg('Completa el alias y la respuesta.');
    const archivo=$('foro-respuesta-imagen').files[0],version=versionRespuesta;
    const ok=await operar(async()=>{const imagen=await convertirImagen(archivo);const datos={autor,cuerpo,imagen:imagen||r?.imagen||null};if(r)await fb.editarRespuesta(uid,p.id,r.id,datos,version);else await fb.crearRespuesta(uid,p.id,datos);});
    if(ok&&usuario?.id===uid&&preguntaAbierta===p.id){guardarAlias(autor);cancelarEdicionRespuesta();}
  }
  async function acciónHilo(accion,id) {
    const p=preguntas.find(x=>x.id===preguntaAbierta);if(!p||!puedePublicar()||ocupado)return;
    const uid=usuario.id;
    if(accion==='editar-pregunta'&&esPropio(p))return abrirComposer(p.id);
    if(accion==='resolver'&&puedeModerar(p))return operar(()=>fb.resolverConsulta(uid,p.id,!p.resuelta));
    if(accion==='borrar-pregunta'&&puedeModerar(p)){if(!confirm('¿Retirar esta consulta y todas sus respuestas del foro público?'))return;if(await operar(()=>fb.borrarConsulta(uid,p.id)))cerrarHilo();return;}
    const r=respuestas(p).find(x=>x.id===id);if(!r)return;
    if(accion==='editar-respuesta'&&esPropio(r))return editarRespuesta(id);
    if(accion==='borrar-respuesta'&&puedeModerar(r)&&confirm('¿Eliminar esta respuesta?'))return operar(()=>fb.borrarRespuesta(uid,p.id,r.id));
  }
  function configurarEventos() {
    $('foro-btn-nueva').addEventListener('click',()=>abrirComposer());
    $('foro-cerrar-composer').addEventListener('click',cerrarComposer);
    $('foro-cancelar-form').addEventListener('click',cerrarComposer);
    $('foro-form-pregunta').addEventListener('submit',guardarPregunta);
    $('foro-form-respuesta').addEventListener('submit',guardarRespuesta);
    $('foro-volver-lista').addEventListener('click',cerrarHilo);
    $('foro-cancelar-respuesta').addEventListener('click',cancelarEdicionRespuesta);
    $('foro-filtro-unidad').addEventListener('change',e=>{unidadFiltro=e.target.value;visible=LIMITE_POR_PAGINA;renderizarLista();});
    $('foro-buscar').addEventListener('input',e=>{busqueda=e.target.value.trim();visible=LIMITE_POR_PAGINA;renderizarLista();});
    $('foro-orden').addEventListener('change',e=>{orden=e.target.value;renderizarLista();});
    $('foro-ver-mas').addEventListener('click',()=>{visible+=LIMITE_POR_PAGINA;renderizarLista();});
    $('foro-vista-lista').addEventListener('click',e=>{
      const btn=e.target.closest('[data-abrir]');if (btn) abrirHilo(btn.dataset.abrir);
      const f=e.target.closest('[data-foro-filtro]');if (!f) return;
      filtro=f.dataset.foroFiltro;visible=LIMITE_POR_PAGINA;
      document.querySelectorAll('[data-foro-filtro]').forEach(b=>{b.classList.toggle('active',b===f);b.setAttribute('aria-pressed',String(b===f));});
      renderizarLista();
    });
    $('foro-vista-hilo').addEventListener('click',e=>{
      const btn=e.target.closest('[data-accion]'); if (btn) acciónHilo(btn.dataset.accion,btn.dataset.id);
    });
    $('foro-actualizar').addEventListener('click',()=>location.reload());
    $('foro-respaldar').addEventListener('click',()=>{try{const datos=localStorage.getItem('foro_mc325_v1');if(!datos)return msg('No hay consultas antiguas en este navegador.');const url=URL.createObjectURL(new Blob([datos],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='foro-mc325-respaldo-local.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}catch(e){msg('No se pudo descargar el respaldo.');}});
  }
  async function iniciar() {
    configurarEventos();controles();await cargarUnidades();renderizarLista();
    try{$('foro-respaldar').hidden=!localStorage.getItem('foro_mc325_v1');}catch(e){}
    fb.observarSesion(async u=>{const v=++versionSesion;usuario=null;administrador=false;cerrarComposer();cancelarEdicionRespuesta();controles();if(preguntaAbierta)renderizarHilo();renderizarLista();
      if(u?.emailVerified){let rol='public';try{rol=await fb.obtenerRol(u);}catch(e){console.error(e);if(fb.correoUNI(u))rol='student';}if(v!==versionSesion)return;if(rol!=='public'){usuario={id:u.uid,alias:(u.displayName||'Estudiante UNI').slice(0,45)};administrador=rol==='admin';guardarAlias(usuario.alias);}}
      controles();renderizarLista();if(preguntaAbierta)renderizarHilo();
    });
    fb.observarConsultas((datos,servidor)=>{preguntas=datos;listo=servidor;aviso(servidor?'Lectura pública; para publicar usa tu cuenta UNI. Se muestran hasta 50 consultas con actividad reciente.':'Conectando con Firestore… La edición está deshabilitada.');controles();renderizarLista();if(preguntaAbierta)renderizarHilo();},e=>{console.error(e);listo=false;controles();aviso('No se pudo conectar al foro. Comprueba las reglas y vuelve a cargar.');});
  }
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',iniciar,{once:true});
  else iniciar();
})();
