const track = document.querySelector('.carrosel-track');
if (track) {
const slides = Array.from(track.children);
const prevButton = document.getElementById('prev');
const nextButton = document.getElementById('next');

const container = track.parentElement;

let currentIndex = 0;


function getCarouselMetrics() {
    let slideDistance = slides[0].getBoundingClientRect().width;

    if (slides.length > 1) {
        slideDistance = slides[1].offsetLeft - slides[0].offsetLeft;
    }

    const containerWidth = container.getBoundingClientRect().width;


    const visibleSlides = Math.floor(containerWidth  / slideDistance);

    const maxIndex = Math.max(0, slides.length - visibleSlides);

    return { slideDistance, maxIndex };
}

function updateCarousel() {
    if (slides.length === 0) return; 

    const { slideDistance, maxIndex } = getCarouselMetrics();
    
    if (currentIndex > maxIndex) {
        currentIndex = maxIndex
    }

    track.style.transform = `translateX(-${currentIndex * slideDistance}px)`;

}


nextButton.addEventListener('click', () => {
    const { maxIndex } = getCarouselMetrics();

    currentIndex++;

    if (currentIndex > maxIndex) {
        currentIndex = 0;
    }

    updateCarousel();
});

prevButton.addEventListener('click', () => {
    const { maxIndex } = getCarouselMetrics();

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = maxIndex;
    }

    updateCarousel();
});

window.addEventListener('resize', updateCarousel);


updateCarousel();
}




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
  filtrar('academia');
});


//function manterLogin() {
//    const renan1 = document.querySelector('.btnEntrar');
//    const renan2 = localStorage.getItem('nomesalvo');

//    if (renan2 && renan1) {
//        renan1.textContent = renan2;
//    }
//}

document.addEventListener('DOMContentLoaded', manterLogin);


const modal = document.getElementById("modal");

function abrirModal() {
    modal.classList.add("ativo");
}

function fecharModal() {
    modal.classList.remove("ativo");
}

// Fechar ao clicar fora do card
modal.addEventListener("click", function(event) {
    if (event.target === modal) {
        fecharModal();
    }
});
