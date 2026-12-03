const renan1 = document.querySelector('.btnEntrar');
const renan2 = localStorage.getItem('nomesalvo');

function manterLogin() {
    if (renan2 && renan1) {
        renan1.textContent = renan2;
    }
}

document.addEventListener('DOMContentLoaded', manterLogin);

