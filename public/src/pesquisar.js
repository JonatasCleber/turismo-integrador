
function pesquisar() {
  const pesquisa = document.getElementById('pesquisa').value.trim().toLowerCase()

  if (pesquisa === 'inicio' || pesquisa === 'início') {
    window.location.href = '../inicio/index.html';
  } else if (pesquisa === 'beleza') {
    window.location.href = '../beleza/index.html';
  } else if (pesquisa === 'saude' || pesquisa=== 'saúde') {
    window.location.href = '../saude/index.html';
  } else if (pesquisa === 'bem-estar' || pesquisa === 'bem estar') {
    window.location.href = '../bem-estar/bem_estar.html';
  } else if (pesquisa === 'gastronomia') {
    window.location.href = '../gastronomia/index.html';
  } else if (pesquisa === 'turismo') {
    window.location.href = '../turismo/index.html';
  } else {
    alert('Aba não encontrada!');
  }
}