// Máscara de Veludo — um dark romance.
// Convenções do texto: parágrafos separados por linha em branco;
// linhas começadas por "> " são inscrições/cartas; "***" é uma quebra de cena.
window.LIVROS["mascara-de-veludo"] = {
  title: "Máscara de Veludo",
  subtitle: "um dark romance",
  tagline: "Ele conhece todos os segredos dela. Ela nem sabe o rosto dele.",
  coverTitle: ["máscara", "de veludo"],
  names: ["Sara", "Tomás"],
  cover: "mv-mask",
  tocTagline: "Um baile em Cascais. Um pacto às escuras. Uma voz impossível de esquecer.",

  // Página "Personagens" — sem spoilers.
  characters: [
    {
      name: "Sara Tavares",
      age: "29 anos",
      role: "Jornalista de investigação · autora anónima da coluna Sombra de Lisboa",
      text: "1,73 m, cabelo escuro e ondulado quase sempre solto sobre os ombros ou preso à pressa durante um fecho de edição, olhos castanhos atentos e um corpo cheio de curvas — uns quilinhos a mais que lhe dão uma silhueta bonita, quente e feminina, com peito generoso, cintura marcada e um rabo cheio. De dia assina reportagens económicas discretas; de noite escreve a coluna anónima mais temida da alta sociedade lisboeta enquanto procura desesperadamente a melhor amiga desaparecida."
    },
    {
      name: "Tomás Lacerda",
      age: "35 anos",
      role: "Empresário · sócio-gerente da Lacerda & Sequeira Investimentos",
      text: "1,83 m, pele morena, olhos castanhos-claros que oscilam entre o âmbar e o mel sob a luz dos escritórios e dos candelabros, magro e seco de músculo, barba curta bem aparada, cabelo fino com ligeiras entradas e uma pequena cicatriz na sobrancelha esquerda. Frio, reservado e temido nos meios financeiros de Lisboa e Cascais, bloqueia todas as perguntas de Sara com uma calma cortante — e esconde por trás da postura impenetrável muito mais do que deixa ver."
    },
    {
      name: "Joana Mendes",
      age: "28 anos",
      role: "Fotojornalista · melhor amiga de Sara",
      text: "Destemida, irónica e inseparável da sua câmara analógica e de uma pulseira fina de prata com um pequeno pingente. Desapareceu há quatro semanas sem deixar rasto depois de fotografar uma festa privada num palacete exclusivo de Cascais."
    },
    {
      name: "Dr. Nuno Sequeira",
      age: "49 anos",
      role: "Advogado influente · sócio de Tomás Lacerda",
      text: "Sempre de fato cortado à medida e sorriso impecável, move-se com a mesma facilidade nos salões políticos de Lisboa e nos jantares privados da linha de Cascais. Educado, diplomático e influente, conhece os nomes e as fraquezas de meia capital."
    },
    {
      name: "Marta Vasconcelos",
      age: "36 anos",
      role: "Editora-chefe · cúmplice de Sara",
      text: "Direta, incisiva e ferozmente protetora da redação que dirige. É a única pessoa em Lisboa que sabe que Sara é a voz por trás da coluna anónima Sombra de Lisboa — e a única que guarda as cópias de segurança das suas investigações."
    },
    {
      name: "André Silva",
      age: "34 anos",
      role: "Chefe de segurança pessoal de Tomás Lacerda",
      text: "Antigo fuzileiro, silencioso, atento a cada porta e a cada reflexo num vidro. Raramente diz mais do que duas frases seguidas, mas não há entrada nem saída em Cascais ou Lisboa que escape ao seu olhar."
    }
  ],

  links: [
    "Sara escreve em segredo a coluna anónima Sombra de Lisboa enquanto procura a melhor amiga Joana, desaparecida há quatro semanas depois de fotografar um baile privado em Cascais.",
    "Todas as pistas que Joana deixou antes de desaparecer apontam para o círculo de luxo gerido por Tomás Lacerda e pelo seu sócio, o advogado Dr. Nuno Sequeira.",
    "Um convite em papel negro selado a lacre vermelho arrasta Sara para o interior de um baile de máscaras exclusivo em Cascais — onde alguém parece saber exatamente quem ela é."
  ],

  chapters: [
    {
      label: "Prólogo",
      title: "O Lacre Vermelho",
      when: "Príncipe Real, Lisboa · quarta-feira, 6 de novembro · 23h40",
      epigraph: "Certos convites não pedem presença — exigem coragem para entrar no escuro.",
      art: "mv-seal",
      text: `A chuva de novembro escorria pelas janelas estreitas do quarto andar no Príncipe Real, transformando os candeeiros da rua em manchas douradas sobre a calçada escorregadia.

Sara Tavares rodou a chave na fechadura com os ombros tensos de cansaço e a mala de lona pesada a pender-lhe do braço. Tinha passado as últimas duas horas na esquadra da Polícia Judiciária, na Gomes Freire, a ouvir o mesmo inspetor repetir com uma polidez cansada que não havia sinais de crime, que adultos maiores de idade desaparecem por vontade própria e que o telemóvel de Joana Mendes continuava desligado desde a madrugada de 9 de outubro.

Quatro semanas.

Vinte e oito dias desde a última mensagem que a melhor amiga lhe enviara, escrita à pressa dentro de um táxi a caminho de Cascais: «Consegui entrar no palacete. Isto é muito maior do que pensávamos, Sara. Se não te ligar até às três da manhã, abre a pasta azul do meu portátil.»

Quando Sara arrombou a porta do estúdio de Joana na manhã seguinte, o portátil já lá não estava. A máquina fotográfica tinha desaparecido. O casaco verde de camurça, as chaves e o telemóvel também. Apenas uma chávena de café meio cheia em cima da mesa e um caderno rasgado com três palavras anotadas na margem da folha seguinte: «Boca do Mar. Máscaras.»

Sara fechou a porta do apartamento atrás de si, acendeu o candeeiro pequeno do hall e parou a meio do gesto de pousar as chaves.

No tapete escuro da entrada, enfiado por baixo da frincha da porta, estava um envelope negro.

Não tinha selo de correio, nem morada, nem nome escrito à mão. O papel era espesso, de algodão mate, pesado ao toque, e fechava-se nas costas com um lacre vermelho brilhante onde alguém imprimira o relevo nítido de uma meia-máscara veneziana.

O coração de Sara deu um salto seco contra as costelas.

Abriu o trinco de volta e espreitou para a escadaria antiga do prédio. A luz automática já se tinha apagado; só se ouvia o gotejar distante da chuva no pátio interior e o silêncio dos três andares abaixo.

Voltou para dentro, trancou a porta com duas voltas e levou o envelope até à mesa da cozinha. Os dedos tremeram-lhe ligeiramente quando partiu o lacre vermelho com a ponta de uma faca de manteiga.

Primeiro deslizou um cartão preto com letras caligrafadas a tinta dourada, limpas e firmes:

> Sábado, 9 de novembro · 22h30
> Palacete da Boca do Mar · Cascais
> Traje negro. Máscara obrigatória.
> Sem telemóveis. Sem nomes.

Por baixo do cartão vinha um segundo bilhete, mais pequeno, escrito à mão com tinta preta numa caligrafia angulosa e controlada:

> A Sombra de Lisboa faz demasiadas perguntas à luz do dia.
> Se quiser saber o que aconteceu à sua amiga, venha onde as máscaras não mentem.

O sangue gelou-lhe nas veias.

Ninguém sabia que era ela a autora da coluna Sombra de Lisboa. Ninguém, exceto Marta Vasconcelos, a sua editora. Nem os colegas da redação, nem as fontes, nem sequer os alvos milionários que todas as sextas-feiras acordavam com os seus negócios podres expostos em mil palavras cirúrgicas.

E então Sara reparou que havia ainda algo pequeno e pesado no fundo do envelope negro, embrulhado num quadrado de seda escura.

Desdobrou o tecido devagar sobre a mesa de madeira.

Ali, a brilhar sob a lâmpada quente da cozinha, estava uma pulseira fina de prata gasta pelo tempo, com um minúsculo pingente em forma de máquina fotográfica.

Joana tinha-a comprado numa banca da Feira da Ladra quando ambas acabaram a licenciatura. Nunca a tirava do pulso — nem para dormir, nem para tomar banho, nem para entrar no mar no verão. O fecho estava ligeiramente torto, como se alguém o tivesse soltado à pressa ou a própria Joana o tivesse arrancado para deixar um rasto.

Sara fechou os dedos em torno da prata fria até o pequeno pingente lhe marcar a palma da mão.

Lá fora, um trovão distante rolou sobre o Tejo.

Quem quer que tivesse enviado aquele envelope conhecia o segredo profissional que ela guardava há três anos, sabia onde ela morava e tinha nas mãos o único objeto de que Joana nunca se separava.

Era uma armadilha. Tinha todas as marcas de uma armadilha perfeita.

E ainda assim, enquanto olhava para o reflexo da sua própria cara séria no vidro escuro da janela, Sara soube com uma clareza absoluta que no sábado à noite ia estar em Cascais.`
    }
  ]
};
