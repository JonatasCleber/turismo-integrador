
//dia
const dias = document.querySelectorAll('.dia');
const dia = document.querySelector('.data');
const menuDia = document.querySelector('.menudodia');
//mes
const meses = document.querySelectorAll('.mes');
const mes = document.querySelector('.btn-mes');
const menuMes = document.querySelector('.menudomes');
//ano
const anos = document.querySelectorAll('.item-ano');
const ano = document.querySelector('.ano');
const menuAno = document.querySelector('.menuano');

//cria conta
const btnCriar = document.querySelector('.loginEntra');
const campoEmail = document.querySelector('.login');
const campoSenha = document.querySelector('.senha');
const campoNome = document.querySelector('.nomedeusuario');

btnCriar.addEventListener('click', function() {

//config
    const email = campoEmail.value.trim().toLowerCase();
    const senha = campoSenha.value;
    const nome = campoNome.value.trim().toLowerCase();
//
    let aprovado = true;

        if( (email== "" || !email.includes('@') ||  (senha== "" || senha.length <6 ) ||  ((nome== ""||  nome.length <4 ) || (dia.textContent.trim() === "Dia"|| mes.textContent.trim() === "Mês" || ano.textContent.trim() === "Ano" ))
         )) {
        aprovado=false
        campoEmail.style.border = "1px solid red";
        campoSenha.style.border = "1px solid red";
        campoNome.style.border = "1px solid red";
        dia.style.border = "1px solid red";
        mes.style.border = "1px solid red";
        ano.style.border = "1px solid red";

    } else {
        campoEmail.style.border = "";
        campoSenha.style.border = "";
        campoNome.style.border = "";
        dia.style.border = "";
        mes.style.border = "";
        ano.style.border = "";
    }
     if (aprovado) {
        localStorage.setItem("emailsalvo",email);
        localStorage.setItem("senhasalva",senha);
        localStorage.setItem("nomesalvo",nome);

        window.location.href = "login.html";


        }
    
    }
);







//dia

dias.forEach(function(item) {
    item.addEventListener('click', function() {
        dia.textContent = this.textContent;
        menuDia.removeAttribute('open');
    });
});


//mes

meses.forEach(function(item) {
    item.addEventListener('click', function() {
        mes.textContent = this.textContent;
        menuMes.removeAttribute('open');
    });
});


//ano

anos.forEach(function(item) {
    item.addEventListener('click', function() {
        ano.textContent = this.textContent;
        menuAno.removeAttribute('open');
    });
});

