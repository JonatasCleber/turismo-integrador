function filtrar(pedido) {
  document.querySelectorAll('.lugar-card').forEach(lugar => {
    if (pedido === 'todos' || lugar.dataset.tipo === pedido) {
      lugar.style.display = '';
    } else {
      lugar.style.display = 'none';
    }
  });
}

window.addEventListener('DOMContentLoaded', () => {
    filtrar('salao');
});

let especialidadeAtual = 'salao';
let cidadeAtual = 'todas';

function filtrar(especialidade) {
    especialidadeAtual = especialidade;

    filtrarCidade(cidadeAtual);

    document.querySelector('#lugares').scrollIntoView({
        behavior: 'smooth'
    });
}

function filtrarCidade(cidade) {
    cidadeAtual = cidade;

    document.querySelectorAll('.lugar-card').forEach(lugar => {

        let tipo = lugar.dataset.tipo;

        let localizacao = lugar
            .querySelector('.localizacao')
            .textContent.trim().toLowerCase();

        if (
            (especialidadeAtual === 'todos' ||
             tipo === especialidadeAtual) &&

            (cidadeAtual === 'todas' ||
             localizacao === cidadeAtual.toLowerCase())
        ) {
            lugar.style.display = '';
        } else {
            lugar.style.display = 'none';
        }
    });
}

window.addEventListener('DOMContentLoaded', () => {

    document.querySelector('#filtro-cidades')
        .classList.add('ativo');

    filtrarCidade('todas');
});

const modal = document.getElementById("modal");

document.querySelectorAll(".agendar, .vermais").forEach(botao => {
    botao.addEventListener("click", e => {

        const card = botao.closest(".lugar-card, .servico");
        document.getElementById("modal-img").src = card.querySelector("img").src;
        document.getElementById("modal-titulo").textContent = card.querySelector("h3").textContent;
        document.getElementById("modal-descricao").textContent = card.dataset.descricao || "";
        document.getElementById("modal-especialidade").innerHTML = card.querySelector(".especialidade, .especialidades, .nome-servico span").innerHTML;
        document.getElementById("modal-localizacao").innerHTML = card.querySelector(".localizacao")?.innerHTML || card.dataset.cidade || "";
        document.getElementById("modal-whatsapp").href = card.dataset.whatsapp || "#";
        document.getElementById("modal-instagram").href = card.dataset.instagram || "#";
        modal.classList.add("ativo");
    });
});

function fecharModal() {
    modal.classList.remove("ativo");
}

modal.addEventListener("click", e => {
    if (e.target === modal) fecharModal();
});
