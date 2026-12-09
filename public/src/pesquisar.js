function pesquisar() {
  const input = document.getElementById('pesquisa');
  const pesquisa = input.value.trim().toLowerCase();

  const saude = ['saude', 'saúde', 'clínica geral', 'clinica geral', 'clínicas', 'clinicas', 'clínica', 'clinica', 'clínicas gerais', 'clinicas gerais', 'pediatria', 'fisioterapia', 'ginecologia', 'dermatologia']
  const bemEstar = ['bem estar', 'lazer', 'academia', 'esportes', 'corpo e mente', 'corpo', 'mente']
  const beleza = ['beleza', 'belesa', 'salao de beleza', 'salão de beleza', 'salão', 'salao', 'cabelo', 'cabeleireira', 'cabeleireira', 'barbeiro', 'unhas', 'unha', 'barbearia', 'maquiagem', 'sobrancelhas e cílios', 'sobrancelhas e cilios', 'sobrancelhas', 'sobrancelha', 'cilios', 'cílios', 'estetica', 'estética', 'depilaçao', 'depilação']
  const gastronomia = ['gastronomia', 'restaurantes', 'restaurante', 'hamburgueria', 'hamburgueria', 'hamburguer', 'cafes', 'cafés', 'cafe', 'café', 'pizzarias', 'pizzaria', 'pizza', 'lachonetes', 'lanchonete', 'lanche', 'lanches', 'comida']
  const turismo = ['turismo', 'turistar', 'turistico', 'turisticos', 'turista', 'cidade', 'cidades', 'hotel', 'hoteis', 'pousada', 'pousadas']
  const contemTermo = (lista) => lista.some(palavra => pesquisa.includes(palavra));

  if (pesquisa === 'inicio' || pesquisa === 'início') {
    window.location.href = '../inicio/index.html';
  } else if (contemTermo(beleza)) {
    window.location.href = '../beleza/index.html';
  } else if (contemTermo(saude)) {
    window.location.href = '../saude/index.html';
  } else if (contemTermo(bemEstar)) {
    window.location.href = '../bem-estar/bem_estar.html';
  } else if (contemTermo(gastronomia)) {
    window.location.href = '../gastronomia/index.html';
  } else if (contemTermo(turismo)) {
    window.location.href = '../turismo/index.html';
  } else {
    input.value = '';
    input.placeholder = '⚠️ Digite algo válido. Ex: Gastronomia, Turismo...';
    input.classList.add('erro');
  }
}

document.getElementById('pesquisa').addEventListener('keydown', function (event) {
  if (event.key === 'Enter') {
    event.preventDefault();
    pesquisar();
  }
});

const botaoMenu = document.querySelector(".hamburguer");
const painelMenu = document.querySelector(".painel");

botaoMenu.addEventListener("click", () => {
    const aberto = painelMenu.classList.toggle("aberto");
    botaoMenu.setAttribute("aria-expanded", aberto);
});