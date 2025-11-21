// Importa as ferramentas do Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

// SUAS CHAVES (Já configuradas)
const firebaseConfig = {
    apiKey: "AIzaSyDR80bHczCXEYFunDqlEdpSTvnLS1rYKeQ",
    authDomain: "cs-imports.firebaseapp.com",
    projectId: "cs-imports",
    storageBucket: "cs-imports.firebasestorage.app",
    messagingSenderId: "297961689892",
    appId: "1:297961689892:web:5ac870bf38170b306159b1"
};

// Inicia a conexão
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Exporta o banco para os outros arquivos usarem
export { db };