function pesquisar() {
  const input = document.getElementById('pesquisa');
  const pesquisa = input.value.trim().toLowerCase();

  const saude = ['saude', 'saúde', 'clínica geral', 'clinica geral', 'clínicas', 'clinicas', 'clínica', 'clinica' ,'clínicas gerais','clinicas gerais','pediatria', 'fisioterapia', 'ginecologia', 'dermatologia']
  const bemEstar = ['bem estar', 'lazer', 'academia', 'esportes', 'corpo e mente', 'corpo', 'mente']
  const beleza = ['beleza', 'belesa', 'salao de beleza', 'salão de beleza', 'cabelo', 'unhas', 'unha', 'barbearia', 'maquiagem', 'sobrancelhas e cílios', 'sobrancelhas e cilios','sobrancelhas', 'sobrancelha', 'cilios', 'cílios', 'estetica', 'estética', 'depilaçao', 'depilação']
  const gastronomia = ['gastronomia', 'restaurantes', 'restaurante', 'hamburgueria', 'hamburgueria', 'hamburguer', 'cafes', 'cafés', 'cafe', 'café', 'pizzarias', 'pizzaria', 'pizza', 'lachonetes', 'lanchonete', 'lanche', 'lanches', 'comida']
  const turismo = ['turismo', 'cidade', 'cidades', 'hotel', 'hoteis','pousada', 'pousadas']

  if (pesquisa === 'inicio' || pesquisa === 'início') {
    window.location.href = '../inicio/index.html';
  } else if (beleza.includes(pesquisa)) {
    window.location.href = '../beleza/index.html';
  } else if (saude.includes(pesquisa)) {
    window.location.href = '../saude/index.html';
  } else if (bemEstar.includes(pesquisa)) {
    window.location.href = '../bem-estar/bem_estar.html';
  } else if (gastronomia.includes(pesquisa)) {
    window.location.href = '../gastronomia/index.html';
  } else if (turismo.includes(pesquisa)) {
    window.location.href = '../turismo/index.html';
  } else {
    input.value = '';
    input.placeholder = '⚠️ Digite algo válido. Ex: Gastronomia, Turismo...';
    input.classList.add('erro');
  }
}

document.getElementById('pesquisa').addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        pesquisar();
    }
});