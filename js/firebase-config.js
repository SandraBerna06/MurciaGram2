/**
 * Configuración pública de Firebase · MurciaGram
 * ------------------------------------------------------------------
 * 1. Crea un proyecto en https://console.firebase.google.com/
 * 2. Añade una app web (</>).
 * 3. Copia el objeto firebaseConfig que muestra la consola y sustituye
 *    los valores de ejemplo de este archivo.
 * 4. Activa Authentication > Correo electrónico/contraseña y crea
 *    Cloud Firestore. Publica las reglas de `firestore.rules`.
 *
 * La configuración web de Firebase NO es un secreto: la protección real
 * está en las reglas de Firestore y en los dominios autorizados de Auth.
 * No pegues aquí claves de servicio ni credenciales de administrador.
 *
 * Mientras los valores sigan siendo los de ejemplo, la aplicación
 * funciona en MODO DEMOSTRACIÓN y guarda los datos solo en este navegador.
 */

export const firebaseConfig = {  // [Tecnologias] Configuracion publica de Firebase.
  apiKey: "AIzaSyCc4CrtsiQfbQ70KLVVJWEntC544ZqN-rc",
  authDomain: "murciagram-fa02c.firebaseapp.com",
  projectId: "murciagram-fa02c",
  storageBucket: "murciagram-fa02c.firebasestorage.app",
  messagingSenderId: "830488965410",
  appId: "1:830488965410:web:13a4001b68c8f114a6f57b",
};

const VALORES_DE_EJEMPLO = new Set([
  "PEGA_AQUI_TU_API_KEY",
  "TU_PROYECTO.firebaseapp.com",
  "TU_PROYECTO",
  "TU_PROYECTO.firebasestorage.app",
  "TU_SENDER_ID",
  "TU_APP_ID",
]);

/** true solo cuando todos los valores son reales y no de ejemplo. */
export const isFirebaseConfigured = Object.values(firebaseConfig).every(  //  isFirebaseConfigured detecta placeholders y elige demo o Firebase.
  (valor) => typeof valor === "string" && valor.trim() !== "" && !VALORES_DE_EJEMPLO.has(valor),
);

/** Nombres de colecciones y límites compartidos por el frontend. */
export const COLECCION_USUARIOS = "usuarios";  // [Funcionalidades] Coleccion de perfiles.
export const SUBCOLECCION_ACCESOS = "accesos";  // [Funcionalidades] Subcoleccion del historial de accesos.
export const MAX_ACCESOS_VISIBLES = 10;  // [Funcionalidades] Se muestran los 10 ultimos accesos.

