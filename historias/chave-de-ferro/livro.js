// Chave de Ferro — um dark romance.
// Convenções do texto: parágrafos separados por linha em branco;
// linhas começadas por "> " são inscrições/cartas; "***" é uma quebra de cena.
window.LIVROS["chave-de-ferro"] = {
  title: "Chave de Ferro",
  subtitle: "um dark romance",
  tagline: "A casa tem doze portas. Só uma não pode ser aberta.",
  coverTitle: ["chave", "de ferro"],
  names: ["Inês", "Afonso"],
  cover: "cf-palace",
  tocTagline: "Nevoeiro em Sintra. Um irmão desaparecido. Uma porta que guarda tudo.",

  // Página "Personagens" — sem spoilers.
  characters: [
    {
      name: "Inês Ferreira",
      age: "29 anos",
      role: "Arquiteta de conservação e restauro",
      text: "1,73 m, cabelo escuro e ondulado quase sempre apanhado com um lápis ou um gancho enquanto mede paredes e desenha plantas, olhos castanhos atentos e um corpo cheio de curvas — uns quilinhos a mais que lhe dão uma silhueta bonita e quente, com peito generoso, cintura marcada e um rabo cheio. Teimosa, observadora e apaixonada por casas antigas, aceita o contrato de inverno no Palacete das Camélias para salvar o seu pequeno atelier em Lisboa — sem imaginar que certas paredes foram erguidas para esconder muito mais do que pedra."
    },
    {
      name: "Afonso Albuquerque",
      age: "35 anos",
      role: "Dono do Palacete das Camélias · o recluso da serra",
      text: "1,83 m, pele morena, olhos castanhos-claros que mudam entre o âmbar e o mel à luz das lareiras, magro e seco de músculo, barba curta, cabelo fino com entradas e uma pequena cicatriz na sobrancelha esquerda. Vive isolado na serra de Sintra desde que o irmão mais novo, Duarte, desapareceu misteriosamente há cinco anos depois de uma discussão violenta entre ambos. A vila inteira murmura que ele teve culpa — e Afonso nunca se deu ao trabalho de desmentir ninguém."
    },
    {
      name: "Dona Lurdes",
      age: "64 anos",
      role: "Governanta do palacete",
      text: "Sobe à serra todas as manhãs para cozinhar e arejar as salas, mas desce sempre antes de cair o nevoeiro. Fala pouco, guarda os segredos da casa como se fossem seus e tem por Afonso uma lealdade silenciosa e inabalável."
    },
    {
      name: "Henrique Albuquerque",
      age: "58 anos",
      role: "Tio de Afonso · colecionador de arte",
      text: "Impecável nos sobretudos de caxemira, presença habitual em leilões e galerias de Lisboa. Tenta há anos comprar o Palacete das Camélias ao sobrinho e aparece em Sintra com uma simpatia demasiado polida para ser inocente."
    },
    {
      name: "Duarte Albuquerque",
      age: "31 anos",
      role: "Irmão mais novo de Afonso · desaparecido há cinco anos",
      text: "Historiador de arte e o único herdeiro que ainda mantinha ligação a Lisboa antes da noite de dezembro em que desapareceu sem deixar rasto. A ausência dele continua a pesar em cada corredor do palacete."
    },
    {
      name: "Nero",
      age: "7 anos",
      role: "Gato preto do palacete",
      text: "Grande, de pelo escuro comprido e olhos amarelos lentos. Dorme junto às lareiras durante o dia e passa as noites sentado diante da porta de ferro da cave, como se esperasse alguém."
    }
  ],

  links: [
    "Inês foi contratada por Afonso Albuquerque para fazer o restauro estrutural e o arquivo arquitetónico do Palacete das Camélias durante o inverno.",
    "Há cinco anos, o irmão de Afonso, Duarte, desapareceu numa noite de nevoeiro dentro do palacete. Desde então, Afonso vive isolado e a vila suspeita dele.",
    "Henrique Albuquerque é o tio de Afonso e insiste há anos em comprar a propriedade — demonstrando um interesse suspeito nas plantas antigas da casa."
  ],

  chapters: [
    {
      label: "Prólogo",
      title: "A Noite do Nevoeiro",
      when: "Serra de Sintra · quinta-feira, 12 de dezembro · cinco anos antes",
      epigraph: "Há mentiras que se vestem como culpa para salvar quem amamos.",
      art: "cf-fog",
      text: `Em Sintra, o nevoeiro de dezembro não avisa quando chega. Desce pelos pinheiros e pelas faias em silêncio absoluto, engole os muros de pedra cobertos de musgo e transforma cada casa da serra numa ilha separada do resto do mundo.

Naquela quinta-feira à noite, quase à meia-noite, a chuva caía fina e gelada sobre os telhados de ardósia do Palacete das Camélias.

Dentro do escritório do rés-do-chão, duas vozes subiram de tom o suficiente para se ouvirem até ao átrio de mármore. Uma era mais nova, tensa, quase quebrada de medo; a outra era mais grave, seca, a cortar o ar como uma ordem.

Um copo caiu e partiu-se junto à lareira.

Minutos depois, a porta do escritório abriu-se de golpe. Dois vultos atravessaram o corredor escuro sob a escadaria principal, parando diante da décima segunda porta da casa — a porta baixa e grossa de ferro negro que dava acesso às caves antigas do século XIX.

Ouviu-se o som pesado de uma chave de ferro a rodar duas vezes na fechadura, o ranger fundo das dobradiças húmidas e depois o eco abafado de passos a descerem os degraus de pedra húmida.

À uma da manhã, só um homem voltou a subir aquelas escadas.

Tinha a mão esquerda rasgada e a pingar sangue escuro sobre o mármore branco, o rosto pálido e os olhos castanhos-claros vazios de qualquer emoção. Fechou a porta de ferro atrás de si, rodou a chave duas vezes e enfiou-a no bolso do casaco.

Na manhã seguinte, quando a Dona Lurdes subiu da vila para acender as lareiras, Duarte Albuquerque já não estava no palacete. O carro dele continuava na garagem. A carteira e o passaporte continuavam em cima da cómoda do quarto. Apenas o casaco de lã dele apareceu rasgado junto ao muro baixo da mata, com uma pequena mancha de sangue seco na manga.

A polícia veio, fez perguntas durante três semanas, vasculhou a serra com cães e acabou por arquivar o caso por falta de provas e de corpo.

Mas na vila de Sintra ninguém esqueceu dois factos: que os dois irmãos tinham discutido naquela noite, e que Afonso Albuquerque nunca deixou ninguém — nem a polícia, nem o tio, nem a governanta — voltar a abrir a porta de ferro da cave.

Nos cinco invernos que se seguiram, a casa fechou as portadas, o jardim selvagem engoliu os caminhos de pedra e Afonso ficou ali sozinho, atrás dos portões altos, à espera do dia em que o passado voltasse a bater à porta.`
    }
  ]
};
