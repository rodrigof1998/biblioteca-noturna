// Catálogo da biblioteca.
// Para acrescentar uma história: cria uma pasta em historias/<id>/ com os ficheiros
// dela e acrescenta aqui uma entrada. A ordem desta lista é a ordem na estante.
// (Este ficheiro também é lido pelo service worker, para guardar tudo offline.)
self.BIBLIOTECA = {
  titulo: "Biblioteca Noturna",
  subtitulo: "dark romance para ler às escondidas",
  historias: [
    {
      id: "fio-vermelho",
      ficheiros: [
        "livro.js",
        "capitulos-01-03.js",
        "capitulos-04-06.js",
        "capitulos-07-08.js",
        "capitulos-09-10.js"
      ]
    },
    {
      id: "mare-negra",
      ficheiros: [
        "livro.js",
        "capitulos-01-03.js",
        "capitulos-04-06.js",
        "capitulos-07-08.js",
        "capitulos-09-10.js"
      ]
    },
    {
      id: "fogo-frio",
      ficheiros: [
        "livro.js",
        "capitulos-01-03.js",
        "capitulos-04-06.js",
        "capitulos-07-08.js",
        "capitulos-09-10.js"
      ]
    },
    {
      id: "chave-de-ferro",
      ficheiros: [
        "livro.js",
        "capitulos-01-03.js",
        "capitulos-04-06.js",
        "capitulos-07-08.js",
        "capitulos-09-10.js"
      ]
    },
    {
      id: "vinho-e-cinza",
      ficheiros: [
        "livro.js",
        "capitulos-01-03.js",
        "capitulos-04-06.js",
        "capitulos-07-08.js",
        "capitulos-09-10.js"
      ]
    }
  ]
};

self.LIVROS = self.LIVROS || {};
