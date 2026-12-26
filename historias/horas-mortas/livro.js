// Horas Mortas — um dark romance.
// Convenções do texto: parágrafos separados por linha em branco;
// linhas começadas por "> " são inscrições/cartas; "***" é uma quebra de cena.
window.LIVROS["horas-mortas"] = {
  title: "Horas Mortas",
  subtitle: "um dark romance",
  tagline: "Ele ensinou-a a abrir qualquer cofre. Menos o dele.",
  coverTitle: ["horas", "mortas"],
  names: ["Rita", "Duarte"],
  cover: "hm-watch",
  tocTagline: "Alfama à noite. Um relógio lendário. Um último golpe sem rede.",

  // Página "Personagens" — sem spoilers.
  characters: [
    {
      name: "Rita Nogueira",
      age: "28 anos",
      role: "Relojoeira em Alfama · filha de António Nogueira",
      text: "1,73 m, cabelo escuro e ondulado quase sempre preso com uma fita enquanto trabalha à lupa, olhos castanhos perspicazes e um corpo cheio de curvas — uns quilinhos a mais que lhe dão uma presença quente e natural, com peito generoso, cintura marcada e um rabo cheio. Herdou do pai as mãos precisas para engrenagens minúsculas, a língua afiada e uma desconfiança feroz em relação ao antigo parceiro dele. Quando homens sem escrúpulos entram na sua oficina a exigir um relógio lendário desaparecido há cinco anos, Rita percebe que só sobrevive se jogar no terreno que sempre jurou evitar."
    },
    {
      name: "Duarte Siqueira",
      age: "35 anos",
      role: "Consultor de segurança · antigo parceiro de António Nogueira",
      text: "1,83 m, pele morena, olhos castanhos-claros que alternam entre o âmbar e o mel sob a luz baixa dos bares de Lisboa, magro e seco de músculo, barba curta, cabelo fino com entradas e uma pequena cicatriz na sobrancelha esquerda. Frio, cínico, letalmente charmoso e mestre em sistemas de segurança e cofres de alta precisão. Desde o golpe falhado em Genebra há cinco anos, toda a gente no submundo acredita que foi ele quem vendeu António à polícia — uma fama que Duarte nunca se dignou desmentir."
    },
    {
      name: "António Nogueira",
      age: "56 anos (falecido)",
      role: "Mestre relojoeiro · lendário ladrão de joias",
      text: "Conhecido na Europa inteira como o homem capaz de abrir qualquer cofre sem deixar um único risco no metal. Morreu na prisão há cinco anos, pouco depois do golpe falhado em Genebra, deixando à filha a pequena oficina de Alfama, um velho relógio de bolso gravado e um silêncio cheio de perguntas por responder."
    },
    {
      name: "Armando Veloso",
      age: "61 anos",
      role: "Colecionador bilionário · empresário",
      text: "Dono de galerias, fundos imobiliários e de um piso inteiro no mais exclusivo hotel da Avenida da Liberdade. Impecável nos fatos feitos à medida e calmo até quando ameaça arruinar vidas, está disposto a tudo para recuperar o lendário relógio Estrela de Lisboa."
    },
    {
      name: "Matilde",
      age: "58 anos",
      role: "Vizinha e dona da tasca em frente à oficina",
      text: "Nascida e criada nas escadinhas de Alfama, conhece meio bairro pelo nome e trata Rita como a filha que nunca teve. Serve o melhor café quente e os melhores petiscos da rua, e observa com desconfiança qualquer fato caro que ouse subir a calçada."
    },
    {
      name: "Simão",
      age: "32 anos",
      role: "Hacker e perito em alarmes · amigo de Duarte",
      text: "Fala depressa, bebe café frio às três da manhã e consegue entrar no circuito de câmaras de um banco antes de o segurança acabar a ronda. É a única pessoa em Lisboa em quem Duarte confia para cobrir as costas num golpe."
    }
  ],

  links: [
    "Há cinco anos, António Nogueira — pai de Rita — foi apanhado num golpe falhado em Genebra e morreu na prisão pouco depois. Todo o submundo culpou o seu parceiro, Duarte Siqueira, de o ter traído.",
    "Armando Veloso, um colecionador bilionário sem escrúpulos, dá dez dias a Rita para encontrar e entregar o lendário relógio Estrela de Lisboa que o pai terá escondido antes de ser detido.",
    "Sem saída, Rita vê-se obrigada a pedir ajuda ao homem que mais odeia em Lisboa — Duarte — para roubar a segunda chave do cofre de Veloso."
  ],

  chapters: [
    {
      label: "Prólogo",
      title: "As Horas Mortas de Genebra",
      when: "Genebra · quinta-feira, 14 de novembro · cinco anos antes",
      epigraph: "Um bom relógio não mente sobre o tempo — só esconde quem deu corda às engrenagens.",
      art: "hm-gears",
      text: `Na Rue du Rhône, a chuva de novembro caía tão fria que parecia agulhas finas contra o granito escuro dos bancos privados. Eram três da manhã e Genebra dormia com a calma silenciosa das cidades que guardam fortunas inteiras atrás de portas blindadas.

No terceiro andar de um edifício de pedra cinzenta, o único som dentro da sala do cofre era o clique quase inaudível de um tambor mecânico a alinhar-se sob dedos enluvados.

António Nogueira trabalhava sem pressa, com a lupa de relojoeiro presa ao olho direito e o rosto iluminado apenas pela lanterna fina entre os dentes. Tinha cinquenta e seis anos, cabelos grisalhos aparados rentes e a reputação lendária de abrir cofres suíços como quem desata um nó de seda.

— Trinta segundos — murmurou Duarte Siqueira junto à porta de aço, os olhos castanhos-claros fixos no ecrã pequeno do telefone onde as câmaras do corredor continuavam congeladas. Tinha trinta anos, os músculos tensos debaixo do casaco preto e o instinto afiado de quem detetava uma armadilha pelo cheiro. — António, o turno da rua atrasou-se dois minutos. Isto não está certo.

— Já abriu — disse António baixinho, rodando o volante de aço sem produzir um gemido.

De dentro do cofre tirou uma caixa forrada a veludo azul-noite. No centro repousava a Estrela de Lisboa: um relógio de bolso do século XIX em ouro rosa e platina, com uma safira profunda incrustada na coroa e um mostrador trabalhado em esmalte negro onde os ponteiros pareciam flutuar sobre o vazio.

Mas o rosto de António não sorriu. Em vez de fechar a caixa, levantou o fundo falso de veludo e ficou imóvel durante três segundos longos a olhar para o pequeno envelope lacrado e o cartão metálico que ali estavam escondidos por baixo do relógio.

Nesse exato instante, o alarme silencioso do edifício não tocou dentro da sala — mas lá fora, na rua molhada, o silêncio da madrugada rasgou-se ao som de quatro carros da polícia suíça a travar em simultâneo diante da entrada principal.

— Fomos vendidos — soltou Duarte, agarrando António pelo braço. — Pelas escadas de serviço, agora!

A porta do corredor rebentou de fora para dentro antes de chegarem ao patamar. Um estilhaço de madeira e vidro cortou a sobrancelha esquerda de Duarte num fio quente de sangue escuro. No meio dos gritos em francês e dos feixes brancos das lanternas, António empurrou Duarte com toda a força na direção da janela aberta sobre o telhado vizinho e atirou-lhe algo pequeno que brilhou brevemente na penumbra.

— Vai! — rugiu António, virando-se de frente para o corredor para bloquear a passagem. — Se nos apanharem aos dois, ela fica sozinha!

Duarte hesitou uma fração de segundo — o suficiente para ver os dois polícias agarrarem o mentor pelos ombros contra a parede. Depois saltou para a chuva negra de Genebra e desapareceu pelos telhados antes de o cerco fechar o quarteirão inteiro.

No dia seguinte, os jornais noticiaram a captura do ladrão português mais procurado da Europa. No submundo de Lisboa, bastaram quarenta e oito horas para correr a única explicação que toda a gente quis acreditar: que o parceiro mais novo tinha vendido António Nogueira à polícia suíça em troca de impunidade e de metade do saque.

Dois meses depois, antes sequer de chegar a julgamento, António morreu de uma paragem cardíaca súbita na enfermaria da prisão de Champ-Dollon.

Três dias após o funeral sem flores em Lisboa, Rita Nogueira recebeu na pequena oficina de Alfama um pacote simples sem remetente, vindo da Suíça. Lá dentro estava o velho relógio de bolso de latão e prata que o pai nunca tirava do bolso do colete — parado exatamente nas três horas e dezassete minutos.

Quando Rita abriu a tampa interior com uma lâmina fina de relojoeira, encontrou uma única frase gravada à mão com a caligrafia firme do pai:

> Quando o ouro chamar por ti, não confies nos olhos que choram. Procura as horas mortas — só aí a verdade bate certa.

Rita fechou a tampa com as mãos a tremer, guardou o relógio na gaveta trancada da bancada e jurou nesse dia duas coisas: que nunca mais tocaria num único golpe da vida antiga do pai — e que, se Duarte Siqueira alguma vez voltasse a pôr os pés em Alfama, ela própria lhe mostraria o que acontecia a um traidor.`
    }
  ]
};
