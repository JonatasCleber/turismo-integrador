const renan1 = document.querySelector('.btnEntrar');
const renan2 = localStorage.getItem("nomesalvo");
if (nomesalvo && renan1){
    renan1.textContent = renan2;
}