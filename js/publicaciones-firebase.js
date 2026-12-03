// Catálogo complementario: GitHub conserva el material original. Firestore sirve
// metadatos aprobados en tiempo real y descarga el Markdown solo al abrirlo.
import {auth,db} from './firebase-mc325.js?v=20261202-auth2';
import {collection,query,where,onSnapshot,doc,getDocFromServer} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
export const secciones=['articulos','ejercicios','examenes'];
export const esPublicable=s=>secciones.includes(s);
export function clasificacionValida(tipo,pc,ciclo){return ['pc','parcial','final','sustitutorio'].includes(tipo)&&/^\d{4}-[12]$/.test(ciclo||'')&&(tipo==='pc'?[1,2,3,4].includes(pc):pc===null);}
export function registro(s){const d=s.data();return {id:'firebase-'+s.id,publicacionId:s.id,unidad:d.unit,titulo:d.title,autor:d.authorName,origen:'estudiante',formato:'web',descripcion:'Aporte aprobado · Markdown + LaTeX',fecha:d.published?.toDate()?.toISOString()||null,tipo:d.examType,pc:d.examPc,ciclo:d.examCycle,orden:d.section==='examenes'?undefined:Number.MAX_SAFE_INTEGER-1};}
export async function observarPublicaciones(seccion,recibir,error){if(!esPublicable(seccion))throw new Error('Sección no válida.');if(seccion==='examenes')await auth.authStateReady();return onSnapshot(query(collection(db,'publicaciones'),where('section','==',seccion)),{includeMetadataChanges:true},snap=>{if(!snap.metadata.fromCache)recibir(snap.docs.map(registro));},error);}
export async function leerPublicacion(item){if(!item.publicacionId||!/^\w[\w-]*$/.test(item.publicacionId))throw new Error('Publicación inválida.');const s=await getDocFromServer(doc(db,'publicaciones',item.publicacionId,'contenido','texto'));if(!s.exists()||typeof s.data().markdown!=='string')throw new Error('El aporte ya no está disponible.');return s.data().markdown;}
// El contenido de terceros nunca debe activar TikZJax ni HTML arbitrario.
// Los lectores además sanitizan el HTML producido por Markdown.
export function prepararMarkdownCloud(md){return String(md).replace(/<script\b[\s\S]*?<\/script\s*>/gi,'').replace(/<\/?script\b[^>]*>/gi,'');}
