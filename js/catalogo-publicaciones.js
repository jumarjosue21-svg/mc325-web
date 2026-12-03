/* MC325: catálogo Firestore adicional, separado de los borradores Git. */
(function(){
  const url=new URL('publicaciones-firebase.js?v=20261203-pub1',document.currentScript.src).href;
  const api=()=>import(url);
  function informar(error){console.warn('MC325 publicaciones:',error);let el=document.getElementById('mc325-publicaciones-aviso');if(!el){el=document.createElement('p');el.id='mc325-publicaciones-aviso';el.setAttribute('role','status');el.style.cssText='padding:10px;border:1px solid currentColor;border-radius:6px;margin:8px 0;';document.querySelector('.page-header')?.after(el);}el.textContent='No se pudo sincronizar los aportes publicados. El material de GitHub sigue disponible. Recarga para reintentar.';}
  window.MC325Publicaciones={
    observar(seccion,callback){return new Promise(resolve=>{let stop=null,finished=false;const terminar=()=>{if(!finished){finished=true;clearTimeout(timer);resolve();}};const timer=setTimeout(()=>{informar(new Error('Tiempo de conexión agotado'));terminar();},4500);api().then(a=>a.observarPublicaciones(seccion,items=>{document.getElementById('mc325-publicaciones-aviso')?.remove();try{callback(items);}finally{terminar();}},err=>{informar(err);terminar();})).then(fn=>{stop=fn;window.addEventListener('pagehide',e=>{if(!e.persisted)stop?.();});}).catch(err=>{informar(err);terminar();});});},
    async leer(item){const a=await api();return a.prepararMarkdownCloud(await a.leerPublicacion(item));}
  };
})();
