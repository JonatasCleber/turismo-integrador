

//-------------------------------------------------//
//dia
const selecao3 = document.querySelectorAll('.dia');
const selecao2 = document.querySelector('.menudodia');
const selecao1 = document.querySelector('.data');
//mes
const texto2 = document.querySelector ('.btn-mes');
const texto3 = document.querySelector ('.menudomes');
const texto1 = document.querySelectorAll('.mes');
//ano
const item3 = document.querySelector ('.menuano');
const item2 = document.querySelector ('.ano');
const item1 = document.querySelectorAll('.item-ano');

//dia
selecao3.forEach(dia => {   
  dia.addEventListener('click', () => {
  
    selecao1.textContent = dia.textContent;

    selecao2.removeAttribute('open');
  });
});
//mes
texto1.forEach(mes => {
  mes.addEventListener ('click', () => {
    texto2.textContent = mes.textContent;

    texto3.removeAttribute('open');
  });
});
//ano
item1.forEach(item => {
  item.addEventListener('click', () => {
    item2.textContent = item.textContent;
    item3.removeAttribute('open');
  });
});
//-------------------------------------------------//

const terra1 = document.querySelectorAll('.mesd');
const terra2 = document.querySelector('.btn-mesd');
const terra3 = document.querySelector('.menudasdatasd');
  
terra1.forEach(mesd => {
    mesd.addEventListener('click', () => {
      terra2.textContent = mesd.textContent;
      terra3.removeAttribute('open');
    });
  });

 
const selecao1 = document.querySelectorAll('.diad');
const selecao2 = document.querySelector('.datad');
const selecao3 = document.querySelector('.menudodiad');

selecao2.forEach(ano => {
    ano.addEventListener('click', () => {
      selecao1.textContent = ano.textContent;
      selecao3.removeAttribute('open');
    });
  });


const algo1 = document.querySelectorAll('.itema');
const algo2 = document.querySelector('.anod');
const algo3 = document.querySelector('.menuanod');
  
algo1.forEach(diad => {
    diad.addEventListener('click', () => {
      algo2.textContent = diad.textContent;
      algo3.removeAttribute('open');
    });
  });
