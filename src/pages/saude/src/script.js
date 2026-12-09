/*
    primeiro chamei uma funçao, a mesma que esta dentro do html: filtrar('clinicaGeral')
    inves de colocar um filtro especifico, botei uma "variavel" chamada pedido
    selecionei a class "lugar-card" que são os lugares e conectei a um forEach
    o .lugar-card vai ter uma variavel chamada "lugar"
    esse forEach é um for loop resumido, a logica vai ser dentro dele
    
    lembrando que a conexão funciona no proprio html o data-tipo
    em que ser igual ao que esta em filtrar()
    EXEMPLO:
        filtrar('clinicaGeral')
        data-tipo="clinicaGeral"
    LOGICA:
        Se o pedido "a variavel no filtro" for igual ao filtro "todos" aparece todos dentro de ' ',
        ou se lugar "lugar-card" for igual a pedido, aparece dentro de ' '
        se nao, nao vai aparecer nada "none"

*/

//Filtrar
function filtrar(pedido) {
  document.querySelectorAll('.lugar-card').forEach(lugar => {
    if (pedido === 'todos' || lugar.dataset.tipo === pedido) {
      lugar.style.display = '';
    } else {
      lugar.style.display = 'none';
    }
  });
  especialidadeAtual = pedido;
}





// Filtrar cidade
document.querySelector('#filtro-cidades').classList.add('ativo');

function filtrarCidade(cidade) {
  document.querySelectorAll('.lugar-card').forEach(lugar => {
    if ( (especialidadeAtual === 'todos' || lugar.dataset.tipo === especialidadeAtual) &&
      (cidade === 'todas' || lugar.querySelector('.localizacao').textContent.trim().toLowerCase() === cidade.toLowerCase())) {
      lugar.style.display = '';
    } else {
      lugar.style.display = 'none';
    }
  });
}

// aqui é so pra mostrar uma especialidade expecifica logo de cara, fique de boa
window.addEventListener('DOMContentLoaded', () => {
  filtrar('clinicaGeral');
});


const modal = document.getElementById("modal");

document.querySelectorAll(".agendar", ".vermais").forEach(botao => {
    botao.addEventListener("click", () => {
        const card = botao.closest(".lugar-card");

        document.getElementById("modal-img").src = card.querySelector("img").src;
        document.getElementById("modal-titulo").textContent = card.querySelector("h3").textContent;
        document.getElementById("modal-descricao").textContent = card.dataset.descricao;
        document.getElementById("modal-especialidade").innerHTML = card.querySelector(".especialidade, .especialidades").innerHTML;
        document.getElementById("modal-localizacao").innerHTML = card.querySelector(".localizacao").innerHTML;
        document.getElementById("modal-whatsapp").href = card.dataset.whatsapp;
        document.getElementById("modal-instagram").href = card.dataset.instagram;

        modal.classList.add("ativo");
    });
});

function fecharModal() {
    modal.classList.remove("ativo");
}

modal.addEventListener("click", e => {
    if (e.target === modal) fecharModal();
});