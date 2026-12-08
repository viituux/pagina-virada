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
  { id: "dinheiro", nome: "Dinheiro" },
  { id: "mente", nome: "Mente e hábitos" },
  { id: "criar", nome: "Criar e vender" },
  { id: "ficcao", nome: "Ficção" }
];

const LIVROS = [
  {
    id: "psicologia-financeira",
    titulo: "A Psicologia Financeira",
    autor: "Morgan Housel",
    prateleira: "dinheiro",
    motivo: "Não ensina a investir. Ensina por que a gente faz besteira com dinheiro mesmo sabendo o que é certo.",
    cor: "#1e3b32",
    cor2: "#0d1c17",
    amazon: "https://www.amazon.com.br/s?k=a+psicologia+financeira+morgan+housel",
    capa: "https://http2.mlstatic.com/D_NQ_NP_690575-MLA112164459644_062026-P.webp",
    ml: "https://meli.la/2gd6imS"
  },
  {
    id: "do-mil-ao-milhao",
    titulo: "Do Mil ao Milhão",
    autor: "Thiago Nigro",
    prateleira: "dinheiro",
    motivo: "O caminho em português e sem enrolação: ganhar, guardar e investir. Bom primeiro livro de finanças.",
    cor: "#2c3a52",
    cor2: "#131a26",
    amazon: "https://www.amazon.com.br/s?k=do+mil+ao+milhao+thiago+nigro",
    capa: "https://http2.mlstatic.com/D_NQ_NP_729762-MLA116009216346_092026-P.webp",
    ml: "https://meli.la/1XGni8N"
  },
  {
    id: "homem-mais-rico",
    titulo: "O Homem Mais Rico da Babilônia",
    autor: "George S. Clason",
    prateleira: "dinheiro",
    motivo: "Curto, quase infantil de tão simples, e ainda assim o melhor resumo de como não passar aperto. Dá para ler numa tarde.",
    cor: "#6b4a24",
    cor2: "#2b1d0d",
    amazon: "https://www.amazon.com.br/s?k=o+homem+mais+rico+da+babilonia",
    capa: "https://http2.mlstatic.com/D_NQ_NP_980167-MLA112269697812_062026-P.webp",
    ml: "https://meli.la/2GFi7PB"
  },
  {
    id: "habitos-atomicos",
    titulo: "Hábitos Atômicos",
    autor: "James Clear",
    prateleira: "mente",
    motivo: "Se você só for ler um livro de hábito na vida, leia este. Prático, curto e sem promessa de milagre.",
    cor: "#3d4f2a",
    cor2: "#1b2312",
    amazon: "https://www.amazon.com.br/s?k=habitos+atomicos+james+clear",
    capa: "https://http2.mlstatic.com/D_NQ_NP_653257-MLU50462500949_062022-P.webp",
    ml: "https://meli.la/1KNMUX3"
  },
  {
    id: "mindset",
    titulo: "Mindset",
    autor: "Carol S. Dweck",
    prateleira: "mente",
    motivo: "Explica por que gente que aceita errar aprende mais rápido. Salvou mais gente de travar do que qualquer curso de motivação.",
    cor: "#5a2f3c",
    cor2: "#24121a",
    amazon: "https://www.amazon.com.br/s?k=mindset+carol+dweck",
    capa: "https://http2.mlstatic.com/D_NQ_NP_796076-MLA112164434634_062026-P.webp",
    ml: "https://meli.la/2BVThHw"
  },
  {
    id: "poder-do-habito",
    titulo: "O Poder do Hábito",
    autor: "Charles Duhigg",
    prateleira: "mente",
    motivo: "A parte de histórias é longa, mas o miolo (deixa, rotina, recompensa) muda como você vê os próprios automatismos.",
    cor: "#3a2f4f",
    cor2: "#171223",
    amazon: "https://www.amazon.com.br/s?k=o+poder+do+habito+charles+duhigg",
    capa: "https://http2.mlstatic.com/D_NQ_NP_938657-MLA113420423213_062026-P.webp",
    ml: "https://meli.la/1sCETUN"
  },
  {
    id: "roube-como-artista",
    titulo: "Roube como um Artista",
    autor: "Austin Kleon",
    prateleira: "criar",
    motivo: "Para quem trava achando que precisa ser original. É fino, tem desenho e resolve o bloqueio em uma sentada.",
    cor: "#a33a24",
    cor2: "#3f150c",
    amazon: "https://www.amazon.com.br/s?k=roube+como+um+artista+austin+kleon",
    capa: "https://http2.mlstatic.com/D_NQ_NP_629947-MLA113308205285_062026-P.webp",
    ml: "https://meli.la/27s5AVz"
  },
  {
    id: "mostre-seu-trabalho",
    titulo: "Mostre seu Trabalho",
    autor: "Austin Kleon",
    prateleira: "criar",
    motivo: "O irmão do outro: como publicar o processo sem virar autopromoção chata. Base de tudo que dá certo no Instagram.",
    cor: "#1f4a5c",
    cor2: "#0b1f27",
    amazon: "https://www.amazon.com.br/s?k=mostre+seu+trabalho+austin+kleon",
    capa: "https://http2.mlstatic.com/D_NQ_NP_905014-MLA113421175411_062026-P.webp",
    ml: "https://meli.la/1oyVDUd"
  },
  {
    id: "isso-e-marketing",
    titulo: "Isso é Marketing",
    autor: "Seth Godin",
    prateleira: "criar",
    motivo: "Marketing não é empurrar, é escolher para quem você serve. Muda a conversa antes de você gravar o primeiro vídeo.",
    cor: "#7a5b1b",
    cor2: "#2e2208",
    amazon: "https://www.amazon.com.br/s?k=isso+e+marketing+seth+godin",
    capa: "https://http2.mlstatic.com/D_NQ_NP_980177-MLB52195098297_102022-P.webp",
    ml: "https://meli.la/2rPjkrU"
  },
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
  }
];
