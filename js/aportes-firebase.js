// Aprobación y publicación atómicas; no hay credenciales de GitHub en cliente.
import {auth,db} from './firebase-mc325.js?v=20261202-auth2';
import {collection,query,where,orderBy,limit,getDocsFromServer,addDoc,doc,runTransaction,serverTimestamp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
import {esPublicable,clasificacionValida,validarMarkdown} from './publicaciones-firebase.js?v=20261203-pub2';
const raiz=collection(db,'aportes');
function sesion(uid){if(!uid||auth.currentUser?.uid!==uid)throw new Error('La sesión cambió.');}
function normalizar(s){const d=s.data();return {...d,id:s.id,created:d.created?.toDate()?.toISOString()||'',updated:d.updated?.toDate()?.toISOString()||''};}
export async function enviar(uid,datos){sesion(uid);return (await addDoc(raiz,{...datos,authorId:uid,status:'Pendiente',reviewNote:'',reviewerId:'',created:serverTimestamp(),updated:serverTimestamp()})).id;}
export async function listar(uid,admin=false){sesion(uid);const q=admin?query(raiz,orderBy('created','desc'),limit(100)):query(raiz,where('authorId','==',uid),limit(100));const s=await getDocsFromServer(q);sesion(uid);return s.docs.map(normalizar).sort((a,b)=>b.created.localeCompare(a.created));}
export async function revisar(uid,id,status,reviewNote,version,examen=null){sesion(uid);if(!['Aprobado','Rechazado','Pendiente'].includes(status))throw new Error('Estado inválido.');return runTransaction(db,async tx=>{
  sesion(uid);const ref=doc(raiz,id),s=await tx.get(ref);if(!s.exists()||s.data().updated?.toDate()?.toISOString()!==version)throw new Error('El aporte cambió. Actualiza la lista antes de revisarlo.');
  const a=s.data(),publicable=esPublicable(a.section),actualizacion={status,reviewNote,reviewerId:uid,updated:serverTimestamp()};
  if(publicable){const pub=doc(db,'publicaciones',id),body=doc(pub,'contenido','texto');
    if(status==='Aprobado'){
      const md=a.attachmentText||a.description;
      if(typeof md!=='string'||!md.trim())throw new Error('El aporte no contiene material para publicar.');
      validarMarkdown(md);
      const tipo=a.section==='examenes'?examen?.tipo||'':'',pc=tipo==='pc'?Number(examen?.pc):null,ciclo=a.section==='examenes'?examen?.ciclo||'':'';
      if(a.section==='examenes'&&!clasificacionValida(tipo,pc,ciclo))throw new Error('Selecciona el tipo, práctica (si corresponde) y ciclo del examen.');
      if(a.section==='examenes')Object.assign(actualizacion,{examType:tipo,examPc:pc,examCycle:ciclo});
      tx.set(pub,{section:a.section,unit:a.unit,title:a.title,authorName:a.authorName,examType:tipo,examPc:pc,examCycle:ciclo,published:serverTimestamp()});
      tx.set(body,{markdown:md});
    }else{tx.delete(body);tx.delete(pub);}
  }
  tx.update(ref,actualizacion);
});}

export async function eliminarSolicitud(uid,id,version){sesion(uid);return runTransaction(db,async tx=>{sesion(uid);const ref=doc(raiz,id),s=await tx.get(ref);if(!s.exists()||s.data().updated?.toDate()?.toISOString()!==version)throw new Error('La solicitud cambió. Actualiza la lista.');tx.delete(ref);});}
