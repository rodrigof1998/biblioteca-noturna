// Fogo Frio — um dark romance.
// Convenções do texto: parágrafos separados por linha em branco;
// linhas começadas por "> " são inscrições/cartas; "***" é uma quebra de cena.
window.LIVROS["fogo-frio"] = {
  title: "Fogo Frio",
  subtitle: "um dark romance",
  tagline: "Toda a gente foge quando o ouve chegar. Ela ficou para lhe coser o ferimento.",
  coverTitle: ["fogo", "frio"],
  names: ["Carla", "Rodrigo"],
  cover: "ff-herdade",
  tocTagline: "Calor seco. Um passado em Marselha. Uma porta que nunca devia ter aberto.",

  // Página "Personagens" — sem spoilers.
  characters: [
    {
      name: "Carla Silveira",
      age: "29 anos",
      role: "Médica veterinária rural · dona da clínica da vila",
      text: "1,73 m, cabelo escuro e ondulado quase sempre preso numa trança larga ou num rabo-de-cavalo solto, olhos castanhos vivos e um corpo cheio de curvas — uns quilinhos a mais que lhe dão uma beleza natural e quente, com peito generoso, cintura marcada e um rabo cheio que nem a bata de trabalho nem as calças gastas de campo escondem. Cresceu no Alentejo e herdou do tio a pequena clínica veterinária de Vila Branca. Prática, direta, acostumada a noites longas de trabalho e a não baixar os olhos a ninguém."
    },
    {
      name: "Rodrigo Monteiro",
      age: "35 anos",
      role: "Dono da Herdade do Corvo · o estranho da vila",
      text: "1,83 m, pele morena queimada do sol do campo, olhos castanhos-claros que parecem apanhar qualquer réstia de luz, magro e seco de músculo, barba curta, cabelo fino com entradas e uma pequena cicatriz na sobrancelha esquerda. Passou doze anos em Marselha, num mundo de que nunca fala, antes de regressar a Portugal há três anos e comprar a isolada Herdade do Corvo a pronto pagamento. Fala pouco, observa tudo e prefere que a vila tenha medo dele — é a forma mais simples de manter toda a gente longe."
    },
    {
      name: "Mateus",
      age: "38 anos",
      role: "Caseiro da Herdade do Corvo",
      text: "Ombros largos, mãos calejadas, voz grave que raramente se ouve. Trabalhou lado a lado com o Rodrigo em França e veio com ele para o Alentejo cuidar dos cavalos, das vedações e de tudo o que possa aparecer nos caminhos de terra depois do pôr do sol."
    },
    {
      name: "Dona Amélia",
      age: "68 anos",
      role: "Ajudante da clínica · memória viva da vila",
      text: "Trabalhou trinta anos com o tio da Carla e recusou-se a reformar-se de vez. Faz o melhor café de cafeteira da rua, conhece os segredos de três gerações e benze-se cada vez que o jipe preto da Herdade do Corvo passa na praça."
    },
    {
      name: "Julien Marchetti",
      age: "42 anos",
      role: "Herdeiro de um clã corso em Marselha",
      text: "Elegante, calmo, fala português com sotaque suave e sorri como quem já ganhou o jogo antes de começar. Não esquece dívidas antigas — e atravessou a fronteira para cobrar a que Rodrigo deixou em aberto há três anos."
    },
    {
      name: "Bruma",
      age: "6 anos",
      role: "Égua lusitana",
      text: "Pelo negro brilhante, temperamento desconfiado e casco fácil para quem se aproxima com medo. O Rodrigo resgatou-a de um abandono numa quinta vizinha; só se acalma com a voz baixa dele e, para espanto de toda a gente, com a mão firme da Carla."
    }
  ],

  links: [
    "A Carla gere sozinha a clínica veterinária de Vila Branca com a ajuda da Dona Amélia, a cinco quilómetros da isolada Herdade do Corvo.",
    "O Rodrigo e o Mateus vieram juntos de Marselha há três anos, deixando para trás o clã de Julien Marchetti.",
    "Uma bala no ombro numa noite de trovoada seca põe a Carla dentro do mundo que o Rodrigo passou anos a esconder."
  ],

  chapters: [
    {
      label: "Prólogo",
      title: "A Noite de Trovoada Seca",
      when: "Vila Branca, Alentejo · sexta-feira, 25 de setembro · 23h45",
      epigraph: "Há feridas que só deixam de sangrar quando se confia nas mãos erradas.",
      art: "ff-storm",
      text: `No fim de setembro, o calor no Alentejo interior não morre com o pôr do sol — fica agarrado às paredes caiadas, ao pó dos caminhos e à pele das pessoas como um peso parado.

Às onze e quarenta e cinco da noite, o céu sobre Vila Branca iluminava-se de cinco em cinco minutos com relâmpagos brancos e mudos que não traziam uma única gota de chuva. A Carla Silveira estava a terminar de esterilizar os instrumentos da clínica veterinária depois de um parto difícil numa vaca a oito quilómetros dali. Tinha os ombros doridos, a t-shirt húmida de suor colada às costas e o cabelo escuro meio solto da trança que fizera de manhã.

Ia apagar a luz da sala de espera quando ouviu o som grave de um motor a diesel a abrandar no beco de terra nas traseiras.

Não havia faróis acesos.

A Carla franziu o sobrolho e espreitou pelo vidro fosco da porta das traseiras. Um jipe escuro e alto, coberto de pó vermelho dos caminhos do montado, tinha acabado de parar mesmo junto ao degrau. A porta do condutor abriu-se devagar.

O homem que saiu de lá dentro apoiou-se um segundo na chapa antes de se endireitar.

A Carla conhecia-o — toda a gente na vila o conhecia de vista, embora quase ninguém lhe tivesse ouvido a voz mais do que três vezes em três anos. Rodrigo Monteiro. O homem que tinha comprado a Herdade do Corvo a dinheiro vivo, que chegara de França sem família e de quem os velhos da taberna falavam sempre baixinho quando ele entrava para comprar tabaco.

Deu duas pancadas lentas na porta de madeira.

A Carla destrancou o trinco sem pensar duas vezes. Se ele estava ali àquela hora, devia ter um cavalo magoado no reboque.

— Boa noite — começou ela, abrindo a porta. — É a égua...?

As palavras morreram-lhe na garganta.

Não havia reboque nenhum. E o Rodrigo tinha a mão direita pressionada com força contra o ombro esquerdo. A camisa preta estava escura e brilhante de sangue fresco até meio do peito; o rosto moreno estava pálido debaixo da barba curta, com gotas finas de suor na testa junto à pequena cicatriz da sobrancelha.

— Não posso ir ao hospital de Beja — disse ele, a voz baixa, tensa mas estranhamente calma. — E o Mateus ficou preso na estrada de Moura.

A Carla olhou para o sangue que começava a pingar no chão de tijoleira, depois subiu os olhos para os dele. Os olhos claros dele — castanho-âmbar sob a luz fria do néon da clínica — não pediam pena nenhuma. Estavam apenas à espera de ver se ela ia fechar a porta ou deixá-lo entrar.

Ela afastou-se um passo para o lado e apontou para a sala de cirurgia.

— Entra antes que me sujes o corredor todo.

Ele entrou, fechando a porta atrás de si com o pé e rodando o trinco. Mesmo ferido, tinha uma presença silenciosa que parecia encher a sala pequena inteira — magro, alto, seco de músculo, com cheiro a poeira de campo, suor e pólvora antiga.

— Senta-te na marquesa — ordenou a Carla, já a lavar as mãos no lavatório e a calçar luvas de látex. — E tira a camisa. Se não conseguires, eu corto-a.

— Consigo — respondeu ele.

Desabotoou a camisa com a mão direita, devagar, sem soltar um único som mesmo quando o pano empapado se descolou da pele do ombro. Deixou-a cair sobre o banco de metal.

A Carla aproximou-se com o candeeiro articulado e acendeu o foco branco.

O tronco dele era uma mapa de músculo seco e pele queimada de sol — e marcas que não vinham de trabalhos agrícolas. Duas cicatrizes antigas nas costelas, outra pequena no antebraço. E agora, logo abaixo da clavícula esquerda, um orifício escuro e rasgado de onde o sangue escorria num fio constante.

— Isto é uma bala — disse ela baixinho, tocando com dois dedos a pele tensa à volta da entrada.

— É — confirmou o Rodrigo, sem piscar. — De calibre pequeno. Ficou cá dentro, mas acho que não partiu osso.

— E achas que eu sou médica de gente?

— Acho que coses animais mais difíceis do que eu todas as semanas, doutora — respondeu ele, erguendo ligeiramente o olhar para o rosto dela. — E acho que tens mãos que não tremem.

A Carla olhou para ele durante um segundo inteiro. Qualquer pessoa com juízo teria ligado para a GNR. Ela sabia disso. Mas também via a forma como ele estava sentado ali, vulnerável e ainda assim contido, sem ameaçar, sem levantar a voz, a confiar-lhe a vida num silêncio absoluto.

— Se te mexeres enquanto eu estiver com a pinça lá dentro, não me responsabilizo — avisou ela, já a preparar a anestesia local, a gaze e o fio de sutura.

— Não me mexo.

A anestesia ardeu primeiro; depois veio a pressão funda e desagradável enquanto ela procurava o pequeno pedaço de chumbo alojado no músculo. A Carla inclinou-se muito perto dele para trabalhar sob o foco de luz. O rosto dele estava a poucos centímetros do pescoço dela; ela sentia-lhe a respiração controlada, lenta, quase quente contra a pele da clavícula, e o cheiro seco a cedro e calor de verão que vinha dele.

Quando o metal bateu na pinça e a Carla puxou a bala para fora, pousando-a com um tilintar seco na bandeja de inox, os dedos da mão direita do Rodrigo apertaram a borda metálica da marquesa até os nós ficarem brancos — mas não saiu um gemido da boca dele.

— Já saiu — murmurou ela, aliviada, começando a limpar a ferida e a dar os pontos com movimentos rápidos e seguros. — Tiveste mais sorte do que juízo. Passou a dois dedos da artéria.

— Sorte nunca tive muita — disse ele baixinho.

A Carla levantou os olhos enquanto cortava o último fio. Apanhou-o a olhar diretamente para ela — não para o ombro, nem para a bandeja, mas para a linha da boca dela, para a mecha solta de cabelo escuro que lhe caía junto ao rosto, para a curva cheia do peito sob a t-shirt justa de trabalho. Havia uma atenção calma e intensa naquele olhar que a fez esquecer, durante dois segundos compridos, o que tinha nas mãos.

Ela pigarreou suavemente e colou o penso grosso sobre os pontos.

— Toma isto — disse ela, entregando-lhe uma caixa de antibiótico e analgésicos do armário. — Um comprimido de oito em oito horas. Não levantes peso, não montes a cavalo e não deixes isto apanhar pó. Se tiveres febre amanhã, vais ao hospital, queiras ou não.

O Rodrigo desceu da marquesa, pegou na camisa ensanguentada e enfiou-a debaixo do braço, ficando de tronco nu na luz suave da clínica. Tirou da carteira um maço dobrado de notas de cinquenta euros e pousou-o em cima da secretária.

— Guarda o dinheiro — disse a Carla de imediato, cruzando os braços. — Eu não sou clínica clandestina. Só não deixo ninguém esvair-se em sangue no meu beco.

O Rodrigo parou junto à porta, olhando para ela em silêncio durante três segundos longos. O canto da boca dele mexeu-se apenas o suficiente para desenhar o esboço de um sorriso raro.

— Obrigado, Carla.

Ela sobressaltou-se ligeiramente por ele saber o nome dela.

— Daqui a dois dias passo pela herdade para ver se isso não infetou — disse ela, erguendo o queixo. — Aproveito e vejo a tua égua preta, que o Mateus disse há tempos que estava a coxear de uma pata. Assim ninguém na vila faz perguntas.

Os olhos claros dele suavizaram-se quase impercetivelmente.

— Os portões vão estar abertos para ti — respondeu ele.

Quando o jipe desapareceu de novo na noite seca, a Carla olhou para a pequena bala deformada dentro da bandeja de metal e soube que tinha acabado de atravessar uma linha da qual não havia regresso.`
    }
  ]
};
