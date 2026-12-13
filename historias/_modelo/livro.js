// MODELO para uma nova história. Não aparece na app.
// 1. Copia esta pasta para historias/<id-da-historia>/ (ex.: historias/coroa-de-espinhos/)
// 2. Troca "_modelo" abaixo pelo mesmo id
// 3. Acrescenta a história em historias/catalogo.js
//
// Convenções do texto (campo "text"):
//   - parágrafos separados por uma linha em branco
//   - "> " no início de um parágrafo = inscrição / carta (rosa, centrado, itálico)
//   - "***" sozinho = quebra de cena
//   - "— FIM —" sozinho = marca de fim (só no último capítulo)
//
// Ilustrações ("art" e "cover"): um dos desenhos já existentes
//   storm, door, key, mask, window, moon, silk, thread, letter, fire, book
// ou o caminho de uma imagem, ex.: "historias/<id>/imagens/capa.jpg"

window.LIVROS["_modelo"] = {
  title: "Título da História",
  subtitle: "um dark romance",
  tagline: "Uma frase que dá vontade de ler.",
  coverTitle: ["título", "grande"],
  names: ["Ela", "Ele"],
  cover: "mask",
  tocTagline: "Frase curta para o índice.",

  characters: [
    { name: "Nome Apelido", age: "28 anos", role: "Quem é, numa linha", text: "Descrição sem spoilers." }
  ],
  links: [
    "Como as personagens se ligam umas às outras."
  ],

  chapters: [
    {
      label: "Prólogo",              // se o primeiro se chamar "Prólogo", os seguintes são 01, 02, ...
      title: "Título do Prólogo",
      when: "Lisboa · há dez anos",
      epigraph: "Uma citação curta.",
      art: "moon",
      text: `Primeiro parágrafo.

Segundo parágrafo.

— Diálogo começa com travessão.`
    },
    {
      label: "Capítulo 1",
      title: "Título do Capítulo",
      when: "Lisboa · hoje",
      recap: "Resumo do que aconteceu antes (aparece na caixa \"Antes, em ...\").",
      epigraph: "Outra citação.",
      art: "door",
      text: `Texto do capítulo.

— FIM —`
    }
  ]
};
