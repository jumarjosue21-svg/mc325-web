// MC325: autenticación real y roles administrados desde Firestore.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import { getFirestore, doc, getDocFromServer } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
const firebaseConfig = {
  apiKey: 'AIzaSyCBItKhjQo9A3h2mx-hVqmOwuJNp1U4-F4',
  authDomain: 'mc325-web.firebaseapp.com',
  projectId: 'mc325-web',
  storageBucket: 'mc325-web.firebasestorage.app',
  messagingSenderId: '628975529376',
  appId: '1:628975529376:web:af3c6ce3494cd147f3c8c5'
};
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const observarSesion = callback => onAuthStateChanged(auth, callback);
export const iniciarSesion = () => { const provider = new GoogleAuthProvider(); provider.setCustomParameters({prompt:'select_account'}); return signInWithPopup(auth, provider); };
export const cerrarSesion = () => signOut(auth);
export const dominioUNI = user => /@uni\.pe$/i.test(user?.email || '');
export const correoUNI = user => Boolean(user?.emailVerified && dominioUNI(user));
export async function obtenerRol(user) {
  if (!user?.emailVerified) return 'public';
  // El rol admin se asigna únicamente desde la consola de Firebase.
  const snap = await getDocFromServer(doc(db, 'roles', user.uid));
  if (snap.exists() && snap.data().role === 'admin') return 'admin';
  return correoUNI(user) ? 'student' : 'public';
}

export async function comprobarFirestore() {
  if (!auth.currentUser) throw new Error('Inicia sesión primero.');
  // Lectura al servidor; no crea documentos ni almacena datos personales.
  await getDocFromServer(doc(db, 'diagnostico', auth.currentUser.uid));
}
