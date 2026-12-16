const paginas = document.querySelectorAll(".pagina");
const voltar = document.querySelector(".voltar");

let atual = 0; // começamos na capa

paginas.forEach(function (pagina, i) {
  pagina.style.zIndex = paginas.length - i;

  pagina.addEventListener("click", function () {
    if (i < paginas.length - 1) {
      pagina.classList.add("virada");
      atual = atual + 1; // avancei uma
    }
  });
});

voltar.addEventListener("click", function () {
  if (atual > 0) {
    atual = atual - 1; // recuo uma
    paginas[atual].classList.remove("virada");
  }
});

// 1. ACHAR o botão
const inicio = document.querySelector(".inicio");

// 2. ESPERAR o clique
inicio.addEventListener("click", function () {
  // 3. FAZER: tirar a etiqueta de todas
  paginas.forEach(function (pagina) {
    pagina.classList.remove("virada");
  });

  atual = 0; // e lembrar que estou na capa
});