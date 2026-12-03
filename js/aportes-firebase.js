// Aportes privados MC325; sin Storage, Functions ni tokens de GitHub.
import {auth,db} from './firebase-mc325.js?v=20261202-auth2';
import {collection,query,where,orderBy,limit,getDocsFromServer,addDoc,doc,runTransaction,serverTimestamp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
const raiz=collection(db,'aportes');
function sesion(uid){if(!uid||auth.currentUser?.uid!==uid)throw new Error('La sesión cambió.');}
function normalizar(s){const d=s.data();return {...d,id:s.id,created:d.created?.toDate()?.toISOString()||'',updated:d.updated?.toDate()?.toISOString()||''};}
export async function enviar(uid,datos){sesion(uid);return (await addDoc(raiz,{...datos,authorId:uid,status:'Pendiente',reviewNote:'',reviewerId:'',created:serverTimestamp(),updated:serverTimestamp()})).id;}
export async function listar(uid,admin=false){sesion(uid);const q=admin?query(raiz,orderBy('created','desc'),limit(100)):query(raiz,where('authorId','==',uid),limit(100));const s=await getDocsFromServer(q);sesion(uid);return s.docs.map(normalizar).sort((a,b)=>b.created.localeCompare(a.created));}
export async function revisar(uid,id,status,reviewNote,version){sesion(uid);if(!['Aprobado','Rechazado','Pendiente'].includes(status))throw new Error('Estado inválido.');return runTransaction(db,async tx=>{sesion(uid);const ref=doc(raiz,id),s=await tx.get(ref);if(!s.exists()||s.data().updated?.toDate()?.toISOString()!==version)throw new Error('El aporte cambió. Actualiza la lista antes de revisarlo.');tx.update(ref,{status,reviewNote,reviewerId:uid,updated:serverTimestamp()});});}
