(function () {
  "use strict";

  // Menu mobile
  const botao = document.querySelector(".hamburguer");
  const menu = document.getElementById("menu");

  function alternarMenu(abrir) {
    const aberto = typeof abrir === "boolean" ? abrir : !menu.classList.contains("aberto");
    menu.classList.toggle("aberto", aberto);
    botao.setAttribute("aria-expanded", String(aberto));
    botao.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  }

  botao.addEventListener("click", () => alternarMenu());
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => alternarMenu(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") alternarMenu(false);
  });

  // Busca: filtro
  const form = document.getElementById("formBusca");
  const campo = document.getElementById("busca");
  const cartoes = Array.from(document.querySelectorAll(".cartao"));
  const aviso = document.getElementById("semResultado");
  const limpar = document.getElementById("limpar");

  const normalizar = (t) =>
    t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();

  function filtrar() {
    const termo = normalizar(campo.value);
    let visiveis = 0;

    cartoes.forEach((c) => {
      const alvo = normalizar(c.dataset.busca + " " + c.textContent);
      const mostrar = termo === "" || alvo.includes(termo);
      c.hidden = !mostrar;
      if (mostrar) visiveis++;
    });

    aviso.hidden = visiveis !== 0;
    return visiveis;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    filtrar();
    document.getElementById("categorias").scrollIntoView({ behavior: "smooth" });

  });

  campo.addEventListener("input", filtrar);

  limpar.addEventListener("click", () => {
    campo.value = "";
    filtrar();
    campo.focus();
  });
})();
