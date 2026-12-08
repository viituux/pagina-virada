(function () {
  "use strict";

  var grid = document.getElementById("grid");
  var empty = document.getElementById("grid-empty");
  var filters = document.querySelector(".filters");

  function amazonHref(url) {
    if (!AMAZON_TAG) return url;
    return url + (url.indexOf("?") === -1 ? "?" : "&") + "tag=" + encodeURIComponent(AMAZON_TAG);
  }

  function coverHTML(livro) {
    if (livro.capa) {
      return (
        '<div class="cover cover-photo">' +
          '<img class="cover-img" src="' + livro.capa + '" alt="Capa do livro ' + livro.titulo + '" loading="lazy">' +
        "</div>"
      );
    }
    return (
      '<div class="cover" style="--c1:' + livro.cor + ";--c2:" + livro.cor2 + '">' +
        '<span class="cover-kicker">Histórias de Papel</span>' +
        '<span class="cover-title">' + livro.titulo + "</span>" +
        '<span class="cover-author">' + livro.autor + "</span>" +
        '<span class="cover-rule"></span>' +
      "</div>"
    );
  }

  function cardHTML(livro) {
    return (
      '<article class="book">' +
        coverHTML(livro) +
        '<div class="book-body">' +
          "<h3>" + livro.titulo + "</h3>" +
          '<p class="byline">' + livro.autor + "</p>" +
          '<p class="reason">' + livro.motivo + "</p>" +
          '<div class="buy">' +
            '<a class="btn btn-buy" href="' + amazonHref(livro.amazon) + '" target="_blank" rel="noopener sponsored">Amazon</a>' +
            '<a class="btn btn-buy btn-alt" href="' + livro.ml + '" target="_blank" rel="noopener sponsored">Mercado Livre</a>' +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function render(filter) {
    var lista = LIVROS.filter(function (l) {
      return filter === "todos" || l.prateleira === filter;
    });
    grid.innerHTML = lista.map(cardHTML).join("");
    empty.hidden = lista.length > 0;
  }

  function buildFilters() {
    var html = '<button class="chip is-active" data-filter="todos">Todos</button>';
    PRATELEIRAS.forEach(function (p) {
      html += '<button class="chip" data-filter="' + p.id + '">' + p.nome + "</button>";
    });
    filters.innerHTML = html;

    filters.addEventListener("click", function (e) {
      var btn = e.target.closest(".chip");
      if (!btn) return;
      filters.querySelectorAll(".chip").forEach(function (c) {
        c.classList.remove("is-active");
      });
      btn.classList.add("is-active");
      render(btn.dataset.filter);
    });
  }

  function setupInstagram() {
    var link = document.getElementById("insta-link");
    var pending = document.getElementById("insta-pending");
    if (!INSTAGRAM) return;
    link.href = "https://instagram.com/" + INSTAGRAM;
    link.hidden = false;
    pending.hidden = true;
  }

  // O aviso da Amazon só aparece quando o tag estiver configurado
  // (antes do cadastro aprovado, afirmar participação seria mentira).
  function setupDisclosure() {
    var fine = document.getElementById("fine");
    if (!fine) return;
    var partes = [];
    if (AMAZON_TAG) {
      partes.push("Como participante do Programa de Associados da Amazon, sou remunerado pelas compras qualificadas.");
    }
    if (typeof ML_AFILIADO !== "undefined" && ML_AFILIADO) {
      partes.push("Este site participa do Programa de Afiliados e Criadores do Mercado Livre.");
    }
    if (!partes.length) return;
    fine.textContent = partes.join(" ") + " O preço e a disponibilidade são sempre os da loja no momento da compra.";
  }

  buildFilters();
  render("todos");
  setupInstagram();
  setupDisclosure();
})();
