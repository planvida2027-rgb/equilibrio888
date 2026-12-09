// =====================================================================
//  Equilibrio 8-8-8 · TUS DATOS (único archivo que editas)
//  Guárdalo siempre en UTF-8. En las actualizaciones NO lo vuelvas a subir.
// =====================================================================
window.E888_CONFIG = {
  // --- Firebase (opcional) ---------------------------------------------
  // Si lo dejas vacío, la app funciona en "modo local": todo se guarda solo
  // en este navegador (sirve para probarla). Con Firebase tus datos se
  // sincronizan entre computadora y celular.
  FIREBASE_CONFIG: {
  apiKey: "AIzaSyCFT1RN4NHGCJbieT0gH5_FBciRT6HfEg8",
  authDomain: "equilibrio888-d1cbb.firebaseapp.com",
  projectId: "equilibrio888-d1cbb",
  storageBucket: "equilibrio888-d1cbb.firebasestorage.app",
  messagingSenderId: "938937396158",
  appId: "1:938937396158:web:8cd756f9f06a00f0c367ef"
  },

  // Correos que pueden entrar (en minúsculas). Debe coincidir con
  // correosPermitidos() de firestore.rules.
  CORREOS_PERMITIDOS: ["planvida2027@gmail.com"],

  // Enlace oficial de la app (se usa para redirigir si activas la opción)
  APP_URL: "https://equilibrio888.fredhia.com/",
  REDIRIGIR_A_APP_URL: false,

  // Marca que aparece en la app y en las exportaciones
  MARCA: "Fredy Safe",
  AUTOR: "José Alfredo González García"
};
