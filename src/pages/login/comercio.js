const btnCriard = document.querySelector('.loginEntrad');

//dia
const diasd = document.querySelectorAll('.diad');
const diad = document.querySelector('.datad');
const menuDiad = document.querySelector('.menudodiad');

//mes
const mesesd = document.querySelectorAll('.mesd');
const mesd = document.querySelector('.btn-mesd');
const menuMesd = document.querySelector('.menudomesd');
//ano 
const anosd = document.querySelectorAll('.itema-anod');
const anod = document.querySelector('.anod');
const menuAnod = document.querySelector('.menuanod');

diasd.forEach(function(item) {
    item.addEventListener('click', function() {
        diad.textContent = this.textContent;
        menuDiad.removeAttribute('open');
    });
});
mesesd.forEach(function(item) {
    item.addEventListener('click', function() {
        mesd.textContent = this.textContent;
        menuMesd.removeAttribute('open');
    });
});
anosd.forEach(function(item) {
    item.addEventListener('click', function() {
        anod.textContent = this.textContent;
        menuAnod.removeAttribute('open');
    });
});
