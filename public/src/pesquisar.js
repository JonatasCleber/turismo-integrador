function pesquisar() {
  const input = document.getElementById('pesquisa');
  const pesquisa = input.value.trim().toLowerCase();

  if (pesquisa === 'inicio' || pesquisa === 'início') {
    window.location.href = '../inicio/index.html';
  } else if (pesquisa === 'beleza') {
    window.location.href = '../beleza/index.html';
  } else if (pesquisa === 'saude' || pesquisa === 'saúde') {
    window.location.href = '../saude/index.html';
  } else if (pesquisa === 'bem-estar' || pesquisa === 'bem estar') {
    window.location.href = '../bem-estar/bem_estar.html';
  } else if (pesquisa === 'gastronomia') {
    window.location.href = '../gastronomia/index.html';
  } else if (pesquisa === 'turismo') {
    window.location.href = '../turismo/index.html';
  } else {
    input.value = '';
    input.placeholder = '⚠️ Digite algo válido. Ex: Gastronomia, Turismo...';
    input.classList.add('erro');
  }
}

document.getElementById('pesquisa').addEventListener('input', function () {
  this.classList.remove('erro');
});

document.getElementById('pesquisa').addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        pesquisar();
    }
});