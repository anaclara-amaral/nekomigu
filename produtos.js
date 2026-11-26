// Vitrine da pronta entrega.
//
// COMO ADICIONAR UM PRODUTO
//   1. Envie a foto para a pasta "produtos" (de preferência quadrada; qualquer JPG, PNG ou WEBP serve).
//   2. Copie um bloco { ... }, cole no começo da lista e troque nome, preço, foto e link do anúncio.
//      O preço é só o número, com ponto nos centavos: 60 ou 59.90
//
// QUANDO VENDER
//   Coloque  vendido: true,  dentro do bloco (aparece "Vendido" e o botão some),
//   ou apague o bloco inteiro.
//
// FILTROS E SELOS
//   fandom: "Pokémon",      agrupa os produtos nos filtros da vitrine (use sempre o mesmo nome)
//   selo: "novo",           mostra "Novo!" no cartão; use selo: "ultimo" para "Último!"
//
// CAMPOS OPCIONAIS (aparecem na ficha do produto quando preenchidos)
//   tamanho: "15 cm",                         altura da peça (mostra uma régua para comparar)
//   descricao: "Feita com fio de algodão.",   um texto curto
//   fotos: ["produtos/x-2.webp", "produtos/x-3.webp"],   fotos extras (a principal continua em "foto")
//
// A ordem da lista é a ordem da vitrine. Mantenha a vírgula depois de cada "}".

window.NEKOMIGU_PRODUTOS = [
  {
    nome: "Jinx Arcane Amigurumi League of legends",
    fandom: "League of Legends",
    preco: 159,
    foto: "produtos/jinx-arcane-league-of-legends.webp",
    link: "https://sp.olx.com.br/baixada-santista-e-litoral-sul/hobbies-e-colecoes/jinx-arcane-amigurumi-league-of-legends-1382665817",
  },
  {
    nome: "Star Wars C3P0 - Amigurumi",
    fandom: "Star Wars",
    preco: 50,
    foto: "produtos/star-wars-c3p0.webp",
    link: "https://sp.olx.com.br/baixada-santista-e-litoral-sul/hobbies-e-colecoes/star-wars-c3p0-amigurumi-1480888682",
  },
  {
    nome: "Pikachu amigurumi",
    fandom: "Pokémon",
    preco: 70,
    foto: "produtos/pikachu.webp",
    link: "https://sp.olx.com.br/baixada-santista-e-litoral-sul/artigos-infantis/brinquedos/pikachu-amigurumi-1472265470",
  },
  {
    nome: "Inosuke chibi - Amigurumi Demon Slayer",
    fandom: "Demon Slayer",
    preco: 190,
    foto: "produtos/inosuke-chibi-demon-slayer.webp",
    link: "https://sp.olx.com.br/baixada-santista-e-litoral-sul/hobbies-e-colecoes/inosuke-chibi-amigurumi-demon-slayer-1480943236",
  },
  {
    nome: "Mini Demogorgon- chaveiro de Amigurumi Stranger Things",
    fandom: "Stranger Things",
    preco: 40,
    foto: "produtos/mini-demogorgon-stranger-things.webp",
    link: "https://sp.olx.com.br/baixada-santista-e-litoral-sul/hobbies-e-colecoes/mini-demogorgon-chaveiro-de-amigurumi-stranger-things-1472268991",
  },
  {
    nome: "Tokito Amigurumi- Demon Slayer",
    fandom: "Demon Slayer",
    preco: 60,
    foto: "produtos/tokito-demon-slayer.webp",
    link: "https://sp.olx.com.br/baixada-santista-e-litoral-sul/artigos-infantis/brinquedos/tokito-amigurumi-demon-slayer-1472267507",
  },
  {
    nome: "Eco bag Stranger Things",
    fandom: "Stranger Things",
    preco: 40,
    foto: "produtos/eco-bag-stranger-things.webp",
    link: "https://sp.olx.com.br/baixada-santista-e-litoral-sul/bolsas-malas-e-mochilas/eco-bag-stranger-things-1472270343",
  },
  {
    nome: "Mario Bros 1up",
    fandom: "Super Mario",
    preco: 45,
    foto: "produtos/mario-bros-1up.webp",
    link: "https://sp.olx.com.br/baixada-santista-e-litoral-sul/hobbies-e-colecoes/mario-bros-1up-1195419300",
  },
  {
    nome: "Luffy Amigurumi - One Piece",
    fandom: "One Piece",
    preco: 60,
    foto: "produtos/luffy-one-piece.webp",
    link: "https://sp.olx.com.br/baixada-santista-e-litoral-sul/hobbies-e-colecoes/luffy-amigurumi-one-piece-1464771961?utm_medium=shared_link&utm_source=direct",
  },
  {
    nome: "Obanai Iguro Amigurumi - Demon Slayer",
    fandom: "Demon Slayer",
    preco: 60,
    foto: "produtos/obanai-iguro-demon-slayer.webp",
    link: "https://sp.olx.com.br/baixada-santista-e-litoral-sul/artigos-infantis/brinquedos/obanai-iguro-amigurumi-demon-slayer-1472268493",
  },
  {
    nome: "Pochita - Chainsaw man",
    fandom: "Chainsaw Man",
    preco: 40,
    foto: "produtos/pochita-chainsaw-man.webp",
    link: "https://sp.olx.com.br/baixada-santista-e-litoral-sul/hobbies-e-colecoes/pochita-chainsaw-man-1195429646",
  },
  {
    nome: "Nezuko Kamado chibi - Amigurumi Demon Slayer",
    fandom: "Demon Slayer",
    preco: 190,
    foto: "produtos/nezuko-kamado-chibi-demon-slayer.webp",
    link: "https://sp.olx.com.br/baixada-santista-e-litoral-sul/hobbies-e-colecoes/nezuko-kamado-chibi-amigurumi-demon-slayer-1480942617",
  },
  {
    nome: "Psyduck amigurumi chaveiro - Pokémon",
    fandom: "Pokémon",
    preco: 40,
    foto: "produtos/psyduck-pokemon.webp",
    link: "https://sp.olx.com.br/baixada-santista-e-litoral-sul/artigos-infantis/brinquedos/psyduck-amigurumi-chaveiro-pokemon-1481169603",
  },
  {
    nome: "Jigglypuff Amigurumi chaveiro - Pokémon",
    fandom: "Pokémon",
    preco: 40,
    foto: "produtos/jigglypuff-pokemon.webp",
    link: "https://sp.olx.com.br/baixada-santista-e-litoral-sul/hobbies-e-colecoes/jigglypuff-amigurumi-chaveiro-pokemon-1481170157",
  },
  {
    nome: "Pidgeot Chaveiro amigurumi - Pokémon",
    fandom: "Pokémon",
    preco: 40,
    foto: "produtos/pidgeot-pokemon.webp",
    link: "https://sp.olx.com.br/baixada-santista-e-litoral-sul/hobbies-e-colecoes/pidgeot-chaveiro-amigurumi-pokemon-1481170652",
  },
  {
    nome: "Diglett Amigurumi chaveiro - Pokémon",
    fandom: "Pokémon",
    preco: 40,
    foto: "produtos/diglett-pokemon.webp",
    link: "https://sp.olx.com.br/baixada-santista-e-litoral-sul/hobbies-e-colecoes/diglett-amigurumi-chaveiro-pokemon-1481171213",
  },
  {
    nome: "Luigi Amigurumi - Super Mario Bros",
    fandom: "Super Mario",
    preco: 75,
    foto: "produtos/luigi-super-mario-bros.webp",
    link: "https://sp.olx.com.br/baixada-santista-e-litoral-sul/hobbies-e-colecoes/luigi-amigurumi-super-mario-bros-1481172294",
  },
  {
    nome: "Sasuke Uchiha - Naruto Shippuden",
    fandom: "Naruto",
    preco: 95,
    foto: "produtos/sasuke-uchiha-naruto-shippuden.webp",
    link: "https://sp.olx.com.br/baixada-santista-e-litoral-sul/hobbies-e-colecoes/sasuke-uchiha-naruto-shippuden-1481168653",
  },
  {
    nome: "Eren Titã de Ataque - Shingeki no Kyojin",
    fandom: "Attack on Titan",
    preco: 60,
    foto: "produtos/eren-tita-de-ataque-shingeki-no-kyojin.webp",
    link: "https://sp.olx.com.br/baixada-santista-e-litoral-sul/hobbies-e-colecoes/eren-tita-de-ataque-shingeki-no-kyojin-1473279393",
  },
  {
    nome: "Eren Yeager amigurumi - Shingeki no kyojin",
    fandom: "Attack on Titan",
    preco: 60,
    foto: "produtos/eren-yeager-shingeki-no-kyojin.webp",
    link: "https://sp.olx.com.br/baixada-santista-e-litoral-sul/hobbies-e-colecoes/eren-yeager-amigurumi-shingeki-no-kyojin-1473278670",
  },
];
