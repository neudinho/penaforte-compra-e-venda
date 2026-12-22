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

// UIDs das contas do administrador (só o Neudinho): ele tem
// duas contas com o mesmo Gmail — Google e e-mail/senha — e
// cada uma tem um UID próprio. As duas entram no painel.
// Como descobrir: README.md, passo 6.
window.PCV_ADMIN_UIDS = [
  "MlBkU5p6VmPkgAWKOrNL6ZO0Ne43",
  "uOiWk2W9jJdkn5nZOssQj0ZsUWE2"
];
// Compatibilidade com código antigo que lê um UID só:
window.PCV_ADMIN_UID = window.PCV_ADMIN_UIDS[0];
