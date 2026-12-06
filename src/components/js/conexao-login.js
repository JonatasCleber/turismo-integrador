const botaoEntrar = document.querySelector('.btnEntrar');
const botaoSair = document.querySelector('.sair');



function paginaatualizada() {
  const nome = localStorage.getItem('nomesalvo');
  const logado = localStorage.getItem('usuarioLogado');

  if (logado === 'true' && nome) {

    botaoEntrar.textContent = nome;
    botaoSair.style.display = 'inline-block';
  } else {
  
    botaoEntrar.textContent = 'Entrar';
    botaoSair.style.display = 'none';
  }
}
botaoEntrar.addEventListener('click', function () {
  sessionStorage.setItem('paginaOrigem', window.location.href);
});


botaoSair.addEventListener('click', function () {
  localStorage.setItem('usuarioLogado', 'false');
  paginaatualizada();
});


paginaatualizada();

document.querySelector('.btnVoltar').addEventListener('click', function(event) {
    event.preventDefault(); 
    window.history.back(); 
});