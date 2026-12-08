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