// ============================================================
//  PENAFORTE COMPRA & VENDA — CONFIGURAÇÃO DO FIREBASE
//  ------------------------------------------------------------
//  Enquanto estiver "COLE_AQUI", o app funciona em MODO LOCAL:
//  os anúncios ficam salvos só neste aparelho e nada é enviado
//  para a internet.
//
//  Para ligar o online (todo mundo vê os mesmos anúncios):
//  1. Crie um projeto grátis em https://console.firebase.google.com
//  2. Registre um app Web e copie a configuração (firebaseConfig).
//  3. Troque cada "COLE_AQUI" abaixo pelo valor copiado — ou
//     mande a configuração para o Muse colar aqui.
//  4. Siga o README.md (Firestore + regras + login anônimo).
//
//  NÃO precisa do Firebase Storage (que exige cartão no plano
//  Blaze): as fotos vão comprimidas dentro do próprio anúncio.
// ============================================================
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyBUtzty7McodF9UZg4DneiwcDoHKUL_PlA",
  authDomain: "penaforte-compra-e-venda.firebaseapp.com",
  projectId: "penaforte-compra-e-venda",
  storageBucket: "penaforte-compra-e-venda.firebasestorage.app",
  messagingSenderId: "181007431059",
  appId: "1:181007431059:web:90fa1e9f87038045c5e466"
};

// UID da conta Google do administrador (só o Neudinho).
// Como descobrir: README.md, passo 6. Enquanto estiver
// "COLE_AQUI", ninguém entra como administrador online —
// o painel continua funcionando com PIN no modo local.
window.PCV_ADMIN_UID = "uOiWk2W9jJdkn5nZOssQj0ZsUWE2";
