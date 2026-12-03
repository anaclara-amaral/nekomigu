# Nekomigu

Página da **Nekomigu**: amigurumis geek & pop, feitos de fã para fã.
Personagens, pets e pessoas sob encomenda, pronta entrega e o guia de cuidados, com a gata da crocheteira cuidando do caldeirão.

Endereço: **https://anaclara-amaral.github.io/nekomigu/**

## Como atualizar (direto pelo site do GitHub)

Tudo o que muda com o tempo fica em dois arquivos. Não é preciso mexer no `index.html`.

1. Abra o arquivo aqui no GitHub e clique no **lápis** (Edit).
2. Troque só o texto entre aspas (ou `true`/`false`) e mantenha as vírgulas.
3. Clique em **Commit changes**. Em um ou dois minutos a página já mostra a mudança.

### `config.js`: informações da página
- **WhatsApp** das encomendas
- **Agenda** aberta ou fechada (`encomendasAbertas: true/false`)
- **Tabela de preços** por tamanho, **prazo** e **forma de pagamento**
- **Próximo evento**: nome, data (`AAAA-MM-DD`), local, mesa e link. O cartão some sozinho depois do evento
- **Comprar no WhatsApp** na ficha do produto (`compraDiretaPix: true/false`)
- **Contador de cliques** (Umami): cole o "Website ID" em `umamiId`

### `produtos.js`: vitrine da pronta entrega
- **Produto novo:** envie a foto para a pasta `produtos` (Add file → Upload files) e copie um bloco `{ ... }` trocando nome, preço, foto, link e fandom.
- **Vendeu:** coloque `vendido: true,` no bloco, ou apague o bloco.
- **Opcionais:** `selo: "novo"` ou `selo: "ultimo"`, `tamanho: "15 cm"`, `descricao: "..."`, `fotos: [...]`.

### `galeria.js`: encomendas entregues e depoimentos
- **Encomenda entregue:** envie as fotos para a pasta `galeria` e copie um bloco `{ ... }` trocando nome, fandom e fotos (a primeira é a capa).
- **Depoimento:** copie um bloco `{ texto: "...", sobre: "..." }`. O nome do cliente nunca aparece; a página mostra só "CLIENTE".

## Imagens

- Pasta `nos`: fotos do painel "Sobre nós".

- `og.png`: imagem que aparece ao compartilhar o link (1200×630).
- `favicon.png` e `apple-touch-icon.png`: ícone da aba e da tela inicial do celular.
- Pasta `fontes`: as fontes da página, guardadas aqui mesmo (não dependem do Google Fonts).

## Direitos

© 2026 Nekomigu. Todos os direitos reservados.
A gata da crocheteira, a arte da página e o código são da Nekomigu e não podem ser reutilizados sem autorização.
Os logos das redes sociais pertencem às respectivas empresas e aparecem só como link para os nossos perfis.

As fontes não são da Nekomigu: [Jersey 10](https://github.com/scfried/soft-type-jersey) (The Soft Type Project Authors) e [DotGothic16](https://github.com/fontworks-fonts/DotGothic16) (The DotGothic16 Project Authors, só as letras de ねこミグ), ambas sob a SIL Open Font License 1.1; as licenças estão em `fontes/`.
