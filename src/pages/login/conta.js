const Entrar = document.querySelector('.Entrar0');
const loginEmail = document.querySelector('.loginX');
const loginSenha = document.querySelector('.senha0');

Entrar.addEventListener('click', function (event){
    event.preventDefault();


 console.log("Digitado no Email:", loginEmail.value);
    console.log("Salvo no LocalStorage (Email):", localStorage.getItem("email"));
    console.log("Digitado na Senha:", loginSenha.value);
    console.log("Salvo no LocalStorage (Senha):", localStorage.getItem("senha"))






    if (loginEmail.value !== "" && loginSenha.value !== "" && loginEmail.value === localStorage.getItem("emailsalvo") 
        && loginSenha.value === localStorage.getItem("senhasalva")
    ){  loginEmail.style.border = "" 
        loginSenha.style.border = ""
        window.location.href="../bem-estar/Bem_estar.html";
    }
    else {
        loginEmail.style.border = "1px solid red";
        loginSenha.style.border = "1px solid red";
    }   
    
});