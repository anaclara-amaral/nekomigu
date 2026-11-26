// Encomendas já entregues e o que os clientes disseram.
// Aparecem no painel de Encomendas ("Já saíram do caldeirão" e "Quem recebeu, conta").
//
// COMO ADICIONAR UMA ENCOMENDA ENTREGUE
//   1. Envie as fotos para a pasta "galeria" (de preferência quadradas; JPG, PNG ou WEBP).
//   2. Copie um bloco { ... }, cole no começo da lista e troque nome, fandom e fotos.
//      A primeira foto é a capa; as outras viram miniaturas para trocar.
//
// COMO ADICIONAR UM DEPOIMENTO
//   Copie um bloco { texto: ..., sobre: ... } e troque o texto. "sobre" é opcional
//   (o nome da encomenda). O nome do cliente nunca aparece: a página mostra só "CLIENTE".
//
// Para esconder uma das seções, deixe a lista vazia:  []

window.NEKOMIGU_GALERIA = [
  {
    nome: "Maomao e Jinshi",
    fandom: "Os Diários de uma Apotecária",
    fotos: ["galeria/maomao-jinshi-1.webp", "galeria/maomao-jinshi-2.webp", "galeria/maomao-jinshi-3.webp"],
  },
  {
    nome: "Frieren e Himmel",
    fandom: "Frieren e a Jornada para o Além",
    fotos: ["galeria/frieren-himmel-1.webp", "galeria/frieren-himmel-2.webp"],
  },
];

window.NEKOMIGU_DEPOIMENTOS = [
  { texto: "Ai, que perfeitinhos!", sobre: "Maomao e Jinshi" },
  { texto: "Retirei, são muito fofinhos! Minha namorada vai amar eles. São ainda mais bonitos que na foto.", sobre: "Frieren e Himmel" },
  { texto: "Adorou! E a sobrinha adorou a borboletinha. Logo vou encomendar mais para o meu netinho." },
  { texto: "Caixinha surpresa de mochi pet do Nekomigu. Eu amei!" },
];
