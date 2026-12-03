// Foro compartido MC325. Sin Cloud Storage ni servicios de pago.
import {auth,db,observarSesion,obtenerRol,correoUNI} from './firebase-mc325.js?v=20261202-auth2';
import {collection,doc,query,where,orderBy,limit,onSnapshot,runTransaction,serverTimestamp,Timestamp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
export {auth,observarSesion,obtenerRol,correoUNI};
export const MAX_HILOS=50, MAX_RESPUESTAS=100;
const raiz=collection(db,'foro');
const epoca=Timestamp.fromMillis(0);
const ref=id=>doc(raiz,id);
const respuestas=id=>collection(ref(id),'respuestas');
const normalizar=s=>{const d=s.data();return {...d,id:s.id,creada:d.creada?.toDate()?.toISOString()||'',actualizada:d.actualizada?.toDate()?.toISOString()||'',editada:d.editada?.toDate()?.toISOString()||''};};
export function observarConsultas(ok,error){return onSnapshot(query(raiz,where('actualizada','>',epoca),orderBy('actualizada','desc'),limit(MAX_HILOS)),{includeMetadataChanges:true},s=>ok(s.docs.map(normalizar),!s.metadata.fromCache&&!s.metadata.hasPendingWrites),error);}
export function observarRespuestas(id,ok,error){return onSnapshot(query(respuestas(id),orderBy('creada'),limit(MAX_RESPUESTAS)),{includeMetadataChanges:true},s=>ok(s.docs.map(normalizar),!s.metadata.fromCache&&!s.metadata.hasPendingWrites),error);}
function usuario(uid){if(!uid||auth.currentUser?.uid!==uid)throw new Error('La sesión cambió. Vuelve a iniciar sesión.');}
function vigente(s){if(!s.exists()||!(s.data().actualizada?.toMillis()>0))throw new Error('La consulta ya no está disponible.');return s.data();}
function igualFecha(a,b){return (a?.toDate()?.toISOString()||'')===b;}
export async function crearConsulta(uid,datos){usuario(uid);const r=doc(raiz);await runTransaction(db,async tx=>{usuario(uid);tx.set(r,{...datos,autorId:uid,creada:serverTimestamp(),actualizada:serverTimestamp(),resuelta:false,cantidad:0,cambio:''});});return r.id;}
export async function editarConsulta(uid,id,datos,anterior){usuario(uid);await runTransaction(db,async tx=>{const r=ref(id),d=vigente(await tx.get(r));usuario(uid);if(!igualFecha(d.actualizada,anterior))throw new Error('La consulta cambió. Ábrela de nuevo antes de editar.');tx.update(r,{...datos,actualizada:serverTimestamp()});});}
export async function resolverConsulta(uid,id,valor){usuario(uid);await runTransaction(db,async tx=>{const r=ref(id);vigente(await tx.get(r));usuario(uid);tx.update(r,{resuelta:valor,actualizada:serverTimestamp()});});}
export async function borrarConsulta(uid,id){usuario(uid);await runTransaction(db,async tx=>{const r=ref(id);vigente(await tx.get(r));usuario(uid);tx.update(r,{actualizada:epoca});});}
export async function crearRespuesta(uid,id,datos){usuario(uid);const r=doc(respuestas(id));await runTransaction(db,async tx=>{const p=ref(id),d=vigente(await tx.get(p));usuario(uid);if(d.cantidad>=MAX_RESPUESTAS)throw new Error('La consulta alcanzó el límite de respuestas.');tx.set(r,{...datos,autorId:uid,creada:serverTimestamp(),editada:serverTimestamp()});tx.update(p,{cantidad:d.cantidad+1,cambio:r.id,actualizada:serverTimestamp()});});}
export async function editarRespuesta(uid,id,rid,datos,anterior){usuario(uid);await runTransaction(db,async tx=>{vigente(await tx.get(ref(id)));const r=doc(respuestas(id),rid),s=await tx.get(r);usuario(uid);if(!s.exists()||!igualFecha(s.data().editada,anterior))throw new Error('La respuesta cambió o fue eliminada.');tx.update(r,{...datos,editada:serverTimestamp()});});}
export async function borrarRespuesta(uid,id,rid){usuario(uid);await runTransaction(db,async tx=>{const p=ref(id),d=vigente(await tx.get(p));const r=doc(respuestas(id),rid),s=await tx.get(r);usuario(uid);if(!s.exists())throw new Error('La respuesta ya fue eliminada.');tx.delete(r);tx.update(p,{cantidad:d.cantidad-1,cambio:rid,actualizada:serverTimestamp()});});}
