

//-------------------------------------------------//
//dia
const selecao3 = document.querySelectorAll('.dia', '.mes', '.item-ano');
const selecao2 = document.querySelector('.menudodia', '.btn-mes', 'ano');
const selecao1 = document.querySelector('.data', 'menudomes', 'menuano');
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
//categoria
terra1.forEach(mesd => {
    mesd.addEventListener('click', () => {
      terra2.textContent = mesd.textContent;
      terra3.removeAttribute('open');
    });
  });
//Cidade
selecao2.forEach(ano => {
    ano.addEventListener('click', () => {
      selecao1.textContent = ano.textContent;
      selecao3.removeAttribute('open');
    });
  });
//-------------------------------------------------//




