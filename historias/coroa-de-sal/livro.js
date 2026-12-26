// Coroa de Sal — um dark romance.
// Convenções do texto: parágrafos separados por linha em branco;
// linhas começadas por "> " são inscrições/cartas; "***" é uma quebra de cena.
window.LIVROS["coroa-de-sal"] = {
  title: "Coroa de Sal",
  subtitle: "um dark romance",
  tagline: "Na ilha ninguém entra sem a permissão dele. E ninguém sai sem pagar.",
  coverTitle: ["coroa", "de sal"],
  names: ["Helena", "Lourenço"],
  cover: "cs-island",
  tocTagline: "Nevoeiro nos Açores. Uma guerra no cais. Duas famílias presas pelo mar.",

  // Página "Personagens" — sem spoilers.
  characters: [
    {
      name: "Helena Medeiros",
      age: "29 anos",
      role: "Herdeira da Conserveira Medeiros · recém-chegada do continente",
      text: "1,73 m, cabelo escuro e ondulado que o vento atlântico nunca deixa quieto, olhos castanhos teimosos e um corpo cheio de curvas — uns quilinhos a mais que lhe dão uma silhueta generosa e marcante, com peito farto, cintura marcada e um rabo cheio. Cresceu entre o cheiro a maresia de São Miguel e o afastamento forçado em Lisboa, para onde foi mandada depois da tragédia que separou as famílias do porto. Regressa à ilha após a morte do avô para herdar a velha fábrica de conservas junto ao cais, determinada a não se dobrar perante ameaças nem fantasmas antigos."
    },
    {
      name: "Lourenço Cabral",
      age: "35 anos",
      role: "Armador · o senhor do cais e do transporte marítimo entre ilhas",
      text: "1,83 m, pele morena curtida de vento e sol de mar, olhos castanhos-claros que oscilam entre o âmbar e o mel à luz dos faróis, magro e seco de músculo, barba curta, cabelo fino com entradas e uma pequena cicatriz clara na sobrancelha esquerda. Comanda a frota de carga e pesca que liga São Miguel às ilhas vizinhas e controla cada metro do porto com mão silenciosa. Duro, territorial e ferozmente protetor da sua gente, carrega há doze anos o peso de uma dívida de sangue contra os Medeiros."
    },
    {
      name: "Mestre Manuel",
      age: "67 anos",
      role: "Antigo encarregado da fábrica de conservas",
      text: "Mãos calejadas por quarenta anos entre caldeiras, salmoura e latas de atum. Foi o braço direito do avô da Helena até ao último dia e continua a abrir os portões da conserveira todas as manhãs, mesmo com as máquinas paradas, à espera de que o nome Medeiros volte a ter futuro."
    },
    {
      name: "Sérgio Correia",
      age: "33 anos",
      role: "Braço direito de Lourenço nos barcos",
      text: "Homem de poucas palavras e reflexos rápidos, criado nos cais da ilha. Conhece cada corrente, cada recife e cada embarcação que cruza o canal. É os olhos e os ouvidos de Lourenço no mar e o único a quem o armador confia o leme quando o tempo fecha."
    },
    {
      name: "Victor Almeida",
      age: "48 anos",
      role: "Empresário continental · rosto de um cartel atlântico",
      text: "Fatos impecáveis, sorriso de investidor paciente e um interesse súbito nas infraestruturas portuárias dos Açores. Por trás das sociedades imobiliárias e logísticas de Lisboa, move dinheiro negro e homens sem escrúpulos para transformar o cais privado da fábrica numa porta de entrada livre para cargas ilegais no Atlântico."
    },
    {
      name: "Tia Esperança",
      age: "62 anos",
      role: "Dona da Pensão Atlântico · memória viva da ilha",
      text: "Acolhe viajantes e marinheiros numa casa de basalto e janelas brancas a dois passos do porto. Serve chá quente das Gorreanas, sabe sempre quem entrou na ilha no último barco e conhece todas as histórias — as que se contam à mesa e as que só se sussurram quando sopra o vento sul."
    }
  ],

  links: [
    "Helena regressou a São Miguel para assumir a velha Conserveira Medeiros e o seu cais privado de águas fundas, herdados do avô Augusto.",
    "Há doze anos, o pai de Lourenço Cabral morreu num naufrágio contra as falésias negras durante uma tempestade ligada a uma carga da conserveira, selando uma inimizade de sangue entre os Cabral e os Medeiros.",
    "Victor Almeida chegou do continente disposto a comprar — ou tomar à força — o acesso ao cais da fábrica, ameaçando destruir tanto o legado de Helena como o domínio de Lourenço sobre o porto."
  ],

  chapters: [
    {
      label: "Prólogo",
      title: "A Noite das Falésias Negras",
      when: "Ilha de São Miguel, Açores · novembro · doze anos antes",
      epigraph: "O Atlântico nunca devolve o que engole — mas deixa sempre sal nas feridas de quem fica em terra.",
      art: "cs-cliff",
      text: `Nos Açores, o mar não pede licença quando decide mostrar quem manda. Levanta-se negro debaixo de um céu sem lua, engole o horizonte num manto de nevoeiro salgado e bate contra as falésias de basalto com um estrondo que faz tremer os vidros das casas a quilómetros de distância.

Naquela noite de novembro, há doze anos, a tempestade chegou antes das onze e cortou a ilha do resto do mundo.

No pequeno cais privado da Conserveira Medeiros — uma língua de pedra escura encostada à enseada funda onde os cargueiros maiores não precisavam de maré alta para atracar — a chuva caía na horizontal, rasgada por rajadas que faziam gemer os cabos de aço.

Lá fora, a menos de meia milha da barra, o barco de carga dos Cabral lutava contra ondas de seis metros.

Ao leme ia António Cabral, o pai de Lourenço, com quarenta anos de Atlântico nos braços e o porão carregado até à linha de água com caixas seladas vindas da fábrica dos Medeiros para seguirem de madrugada para o Faial. A única coisa que lhe permitia encontrar a entrada estreita entre os rochedos naquela escuridão cerrada era o farolim verde montado no topo do armazém de sal da conserveira.

Às onze e vinte e quatro, o farolim apagou-se.

Em terra, debaixo da chuva gelada, Lourenço Cabral — então com vinte e três anos, encharcado até aos ossos no cais público — correu ao longo do paredão com uma lanterna na mão, a gritar contra o vento para o cais vizinho dos Medeiros. Os portões de ferro da fábrica estavam trancados com correntes grossas. Nenhuma luz se acendeu nas janelas do escritório. Nenhum vigia respondeu aos gritos.

Quando o casco do barco dos Cabral rasgou a primeira crista de basalto à entrada da enseada, o estalo da madeira e do ferro ouviu-se por cima do trovão.

Lourenço lançou-se à água negra com um cabo atado à cintura antes que os marinheiros o conseguissem segurar. As ondas atiraram-no duas vezes contra as pedras da rampa — uma lasca de rocha abriu-lhe a sobrancelha esquerda até ao osso —, mas ele voltou a nadar para a espuma branca a chamar pelo pai até lhe faltar o ar e até dois homens o puxarem quase sem sentidos de volta ao paredão.

O mar só devolveu o corpo de António Cabral ao amanhecer, preso entre os destroços das caixas com o carimbo azul da Conserveira Medeiros.

Na manhã seguinte, toda a vila viu o relatório breve da capitania: falha elétrica no farolim privado do cais Medeiros e despacho marítimo assinado de urgência por Augusto Medeiros apesar do aviso de temporal.

Três dias depois do funeral, quando Lourenço subiu à casa de pedra dos Medeiros com o sangue seco ainda à volta dos pontos na sobrancelha, Augusto não abriu a porta. Mandou apenas a neta de dezassete anos — uma rapariga de olhos castanhos assustados e cabelo escuro molhado de chuva — num táxi direto para o aeroporto de Ponta Delgada, com bilhete só de ida para Lisboa.

Lourenço ficou no cais sob o céu cinzento, com o gosto a sal e sangue na boca, e jurou diante do mar que nenhum Medeiros voltaria a mandar numa única pedra daquela costa.

Durante doze anos, a ilha inteira respeitou esse juramento.

Até ao dia em que Helena Medeiros voltou para reclamar o que era seu.`
    }
  ]
};
