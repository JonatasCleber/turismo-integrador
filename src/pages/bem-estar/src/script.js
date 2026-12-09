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

window.addEventListener('DOMContentLoaded', () => {
  filtrar('academia');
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
