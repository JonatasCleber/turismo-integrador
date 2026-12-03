const Entrar = document.querySelector('.Entrar0');
const loginEmail = document.querySelector('.loginX');
const loginSenha = document.querySelector('.senha0');

Entrar.addEventListener('click', function (event) {
  event.preventDefault();

  const emailSalvo = localStorage.getItem("emailsalvo");
  const senhaSalva = localStorage.getItem("senhasalva");


  if (
    loginEmail.value !== "" &&
    loginSenha.value !== "" &&
    loginEmail.value === emailSalvo &&
    loginSenha.value === senhaSalva
  ) {
    loginEmail.style.border = "";
    loginSenha.style.border = "";
    localStorage.setItem("usuarioLogado", "true");

    const caminhoAtual = window.location.pathname;

    if (caminhoAtual.includes("bem-estar")) {
      window.location.href = "../bem-estar/Bem Estar.html";
    } else if (caminhoAtual.includes("beleza")) {
      window.location.href = "../beleza/index.html";
    } else if (caminhoAtual.includes("saude")) {
      window.location.href = "../saude/index.html";
    } else if (caminhoAtual.includes("turismo")) {
      window.location.href = "../turismo/index.html";
    } else {
      window.location.href = "../bem-estar/index.html";
    }

  } else {
    loginEmail.style.border = "1px solid red";
    loginSenha.style.border = "1px solid red";
  }
});
