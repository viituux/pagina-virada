/* ============================================================
   PÁGINA VIRADA — configuração rápida
   ------------------------------------------------------------
   1) Cole aqui o seu tag de associado da Amazon (ex: "seunome-20").
      Enquanto estiver vazio, os botões levam para a busca da Amazon
      sem comissão — o site funciona, só não rende.
   2) Para o Mercado Livre, gere o link de cada livro no painel de
      afiliados e cole no campo "ml" do livro. O link de busca abaixo
      é só um reserva.
   3) Coloque o @ do Instagram em INSTAGRAM.
   ============================================================ */

const AMAZON_TAG = ""; // ex: "historiasdepapel-20"
const ML_AFILIADO = true; // true só depois da aprovação no Mercado Livre
const INSTAGRAM = "historias_depapel_";  // @historias_depapel_

const PRATELEIRAS = [
  { id: "ficcao", nome: "Ficção" }
];

const LIVROS = [
  {
    id: "pequeno-principe",
    titulo: "O Pequeno Príncipe",
    autor: "Antoine de Saint-Exupéry",
    prateleira: "ficcao",
    motivo: "Leia em uma hora e entenda por que adulto relê. Se você não chora, releia daqui a dez anos.",
    cor: "#2f5a8a",
    cor2: "#122840",
    amazon: "https://www.amazon.com.br/s?k=o+pequeno+principe",
    capa: "https://http2.mlstatic.com/D_NQ_NP_894998-MLA113307863247_062026-P.webp",
    ml: "https://meli.la/2LP7XdA"
  },
  {
    id: "revolucao-dos-bichos",
    titulo: "A Revolução dos Bichos",
    autor: "George Orwell",
    prateleira: "ficcao",
    motivo: "Uma fazenda, umas regras que vão mudando e o melhor retrato de poder já escrito em menos de 150 páginas.",
    cor: "#5c1f1f",
    cor2: "#240b0b",
    amazon: "https://www.amazon.com.br/s?k=a+revolucao+dos+bichos+orwell",
    capa: "https://http2.mlstatic.com/D_NQ_NP_854376-MLA112165455934_062026-P.webp",
    ml: "https://meli.la/2h62HSg"
  },
  {
    id: "torto-arado",
    titulo: "Torto Arado",
    autor: "Itamar Vieira Junior",
    prateleira: "ficcao",
    motivo: "Literatura brasileira viva, com terra, fé e duas irmãs. Se você acha que clássico é chato, comece por aqui.",
    cor: "#4a3b22",
    cor2: "#1e170c",
    amazon: "https://www.amazon.com.br/s?k=torto+arado+itamar+vieira+junior",
    capa: "https://http2.mlstatic.com/D_NQ_NP_750978-MLA112269854562_062026-P.webp",
    ml: "https://meli.la/1decXnf"
  },
  {
    id: "problema-dos-tres-corpos",
    titulo: "O Problema dos Três Corpos",
    autor: "Cixin Liu",
    prateleira: "ficcao",
    motivo: "Primeiro livro da trilogia que inspirou a série da Netflix. Ficção científica pesada, com física, alienígenas e a história da China na Revolução Cultural.",
    cor: "#1e3b32",
    cor2: "#0d1c17",
    amazon: "https://www.amazon.com.br/s?k=o+problema+dos+3+corpos+cixin+liu",
    capa: "https://http2.mlstatic.com/D_NQ_NP_980022-MLA113307651589_062026-P.webp",
    ml: "https://meli.la/2Stnqx5"
  },
  {
    id: "duna",
    titulo: "Duna",
    autor: "Frank Herbert",
    prateleira: "ficcao",
    motivo: "Clássico de ficção científica sobre poder, água e sobrevivência em um planeta deserto. Base do filme de Denis Villeneuve.",
    cor: "#1a2e3a",
    cor2: "#0d171e",
    amazon: "https://www.amazon.com.br/s?k=duna+frank+herbert",
    capa: "https://http2.mlstatic.com/D_NQ_NP_690575-MLA112164459644_062026-P.webp",
    ml: "https://www.mercadolivre.com.br/busca?q=duna+frank+herbert"
  },
  {
    id: "fundacao",
    titulo: "Fundação",
    autor: "Isaac Asimov",
    prateleira: "ficcao",
    motivo: "Uma das sagas mais famosas de ficção científica: matemáticos preveem o colapso de um império galáctico e tentam salvar o conhecimento da humanidade.",
    cor: "#2a1f3a",
    cor2: "#140d1d",
    amazon: "https://www.amazon.com.br/s?k=fundacao+isaac+asimov",
    capa: "https://http2.mlstatic.com/D_NQ_NP_729762-MLA116009216346_092026-P.webp",
    ml: "https://www.mercadolivre.com.br/busca?q=fundacao+isaac+asimov"
  },
  {
    id: "o-hobbit",
    titulo: "O Hobbit",
    autor: "J.R.R. Tolkien",
    prateleira: "ficcao",
    motivo: "Fantasia clássica: um hobbit confortável sai de casa em uma aventura com dragões, anões e um anel que muda tudo.",
    cor: "#4a3b22",
    cor2: "#1e170c",
    amazon: "https://www.amazon.com.br/s?k=o+hobbit+j+r+r+tolkien",
    capa: "https://http2.mlstatic.com/D_NQ_NP_750978-MLA112269854562_062026-P.webp",
    ml: "https://www.mercadolivre.com.br/busca?q=o+hobbit+tolkien"
  },
  {
    id: "sociedade-do-anel",
    titulo: "A Sociedade do Anel",
    autor: "J.R.R. Tolkien",
    prateleira: "ficcao",
    motivo: "Primeiro volume de O Senhor dos Anéis. A jornada começa na Comarca e segue rumo à Montanha da Perdição.",
    cor: "#2f4a2f",
    cor2: "#122a12",
    amazon: "https://www.amazon.com.br/s?k=a+sociedade+do+anel+tolkien",
    capa: "https://http2.mlstatic.com/D_NQ_NP_894998-MLA113307863247_062026-P.webp",
    ml: "https://www.mercadolivre.com.br/busca?q=a+sociedade+do+anel+tolkien"
  },
  {
    id: "cem-anos-de-solidao",
    titulo: "Cem Anos de Solidão",
    autor: "Gabriel García Márquez",
    prateleira: "ficcao",
    motivo: "Realismo fantástico: a família Buendía ao longo de sete gerações na fictícia Macondo. Livro essencial da literatura latino-americana.",
    cor: "#4a1a2a",
    cor2: "#1e0b15",
    amazon: "https://www.amazon.com.br/s?k=cem+anos+de+solidao+gabriel+garcia+marquez",
    capa: "https://http2.mlstatic.com/D_NQ_NP_854376-MLA112165455934_062026-P.webp",
    ml: "https://www.mercadolivre.com.br/busca?q=cem+anos+de+solidao+marquez"
  },
  {
    id: "orgulho-e-preconceito",
    titulo: "Orgulho e Preconceito",
    autor: "Jane Austen",
    prateleira: "ficcao",
    motivo: "Romance clássico sobre Elizabeth Bennet e Sr. Darcy, entre orgulhos, preconceitos e expectativas da sociedade do século XIX.",
    cor: "#7a4a2a",
    cor2: "#2e1a0f",
    amazon: "https://www.amazon.com.br/s?k=orgulho+e+preconceito+jane+austen",
    capa: "https://http2.mlstatic.com/D_NQ_NP_980177-MLB52195098297_102022-P.webp",
    ml: "https://www.mercadolivre.com.br/busca?q=orgulho+e+preconceito+jane+austen"
  },
  {
    id: "meridiano-de-sangue",
    titulo: "O Meridiano de Sangue",
    autor: "Cormac McCarthy",
    prateleira: "ficcao",
    motivo: "Oeste violento e brutal sobre a fronteira dos EUA e México no século XIX. Um dos livros mais marcantes de Cormac McCarthy.",
    cor: "#2a1a1a",
    cor2: "#0d0a0a",
    amazon: "https://www.amazon.com.br/s?k=o+meridiano+de+sangue+cormac+mccarthy",
    capa: "https://http2.mlstatic.com/D_NQ_NP_980177-MLB52195098297_102022-P.webp",
    ml: "https://www.mercadolivre.com.br/busca?q=o+meridiano+de+sangue+cormac+mccarthy"
  }
];
