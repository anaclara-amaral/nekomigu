// Informações do Nekomigu que mudam com o tempo.
// Edite só o que está entre aspas, ou troque true/false. Mantenha as vírgulas no fim de cada linha.
// Depois de salvar, é só recarregar a página.

window.NEKOMIGU = {

  // PRÓXIMO EVENTO: cartão "Próxima missão" na página e selo no rodapé.
  // Para esconder tudo, deixe nome: "". Datas no formato "AAAA-MM-DD" (exemplo: "2027-02-06").
  // Depois da data final, o cartão some sozinho. Campo vazio não aparece.
  evento: {
    nome: "SVCG 2027",
    nomeCompleto: "São Vicente Cidade Geek",
    dataInicio: "2027-02-06",
    dataFim: "2027-02-06",
    horario: "",
    local: "Boulevard Shopping, São Vicente - SP",
    mesa: "",        // exemplo: "Artist Alley, mesa 12". Vazio = "Procure a nossa mesa no Artist Alley"
    link: "",        // site ou Instagram do evento
  },

  // true  = "Encomendas abertas"
  // false = "Encomendas fechadas no momento"
  encomendasAbertas: true,

  // WhatsApp de encomendas: só números, com 55 + DDD + número (exemplo: "5511900000000")
  whatsapp: "5513997724207",

  // Na ficha do produto, mostrar o botão "Comprar direto no Pix" (vai ao WhatsApp)? true ou false
  compraDiretaPix: true,

  // Link da pronta entrega (perfil da OLX ou outra loja)
  prontaEntrega: "https://www.olx.com.br/perfil/ana-clara-26ebb317",

  // ENCOMENDAS — tabela de preços por tamanho (altura da peça), na ordem em que aparece.
  // Cada linha é ["tamanho", menor preço, maior preço]. Apague uma linha para esconder.
  tabelaPrecos: [
    ["5 cm", 15, 30],
    ["10 cm", 40, 70],
    ["15 cm", 70, 100],
    ["20 cm", 115, 140],
    ["30 cm", 150, 200],
  ],

  // Prazo médio de produção das encomendas (exemplo: "20 a 30 dias"). Vazio = não aparece.
  prazoEncomenda: "",

  // Formas de pagamento (exemplo: "Pix ou cartão"). Vazio = não aparece.
  pagamento: "Sinal de 50% para começar a peça e o restante na conclusão",

  // Contador de cliques (Umami Cloud, sem cookies). Cole aqui o "Website ID" do Umami.
  // Vazio = contador desligado. Só funciona com a página publicada no GitHub Pages.
  umamiId: "",

};
