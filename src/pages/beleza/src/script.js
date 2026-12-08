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