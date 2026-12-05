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

const destino = sessionStorage.getItem('paginaOrigem') || "../bem-estar/index.html"; 
sessionStorage.removeItem('paginaOrigem'); 
window.location.href = destino;


  } else {

    loginEmail.style.border = "1px solid red";
    loginSenha.style.border = "1px solid red";
  }
});