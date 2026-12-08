function filtrar(pedido) {
  document.querySelectorAll('.lugar-card').forEach(lugar => {
    if (pedido === 'todos' || lugar.dataset.tipo === pedido) {
      lugar.style.display = '';
    } else {
      lugar.style.display = 'none';
    }
     especialidadeAtual = pedido;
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
    filtrar('restaurante');
});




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
  filtrar('restaurante');
});



const modal = document.getElementById("modal");

document.querySelectorAll(".agendar").forEach(botao => {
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