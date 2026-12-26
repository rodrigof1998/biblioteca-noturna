// Dama de Copas — um dark romance.
// Convenções do texto: parágrafos separados por linha em branco;
// linhas começadas por "> " são inscrições/cartas; "***" é uma quebra de cena.
window.LIVROS["dama-de-copas"] = {
  title: "Dama de Copas",
  subtitle: "um dark romance",
  tagline: "Ela entrou no jogo para salvar o irmão. Acabou como a única aposta que ele não pode perder.",
  coverTitle: ["dama", "de copas"],
  names: ["Mariana", "Henrique"],
  cover: "dc-card",
  tocTagline: "Lisboa à noite. Uma dívida de sangue. Nenhuma carta inocente.",

  // Página "Personagens" — sem spoilers.
  characters: [
    {
      name: "Mariana Costa",
      age: "28 anos",
      role: "Restauradora de arte no Chiado · falsificadora por necessidade",
      text: "1,73 m, cabelo escuro e ondulado frequentemente preso com um lápis de carvão enquanto trabalha, olhos castanhos atentos a cada pincelada e um corpo cheio de curvas — uns quilinhos a mais que lhe dão uma presença quente e magnética, com peito generoso, cintura marcada e um rabo cheio. De dia restaura telas antigas sob as claraboias do Chiado; à noite, quando as contas apertam, replica assinaturas esquecidas com precisão cirúrgica. Teimosa, inteligente e ferozmente protetora do irmão mais novo, entra no submundo de Lisboa disposta a tudo para o salvar."
    },
    {
      name: "Henrique Moura",
      age: "35 anos",
      role: "Antigo advogado penalista · dono do clube clandestino de póquer",
      text: "1,83 m, pele morena, olhos castanhos-claros em tons de âmbar e mel que parecem ler cada mentira antes de sair da boca, magro e seco de músculo, barba curta, cabelo fino com entradas e uma pequena cicatriz na sobrancelha esquerda. Abandonou a advocacia depois de ver a justiça de Lisboa comprar-se a portas fechadas e construiu um império silencioso à volta de mesas de jogo e favores cobrados à elite. Frio, cirúrgico, possessivo e inesperadamente protetor, descobre em Mariana a única aposta que nunca pensou fazer."
    },
    {
      name: "Diogo Costa",
      age: "22 anos",
      role: "Irmão mais novo de Mariana · estudante de arquitetura",
      text: "Impulsivo, bem-intencionado e demasiado ingénuo para as mesas onde se sentou. Perdeu cento e vinte mil euros numa única noite de póquer clandestino no Cais do Sodré e ficou refém de cobradores que não aceitam desculpas."
    },
    {
      name: "Dr. Eduardo Vasconcelos",
      age: "54 anos",
      role: "Juiz desembargador · colecionador privado de arte",
      text: "Fato impecável, sorriso de tribunal e uma influência que abre todos os palacetes da Avenida da Liberdade. Nos bastidores dos leilões fechados de Lisboa, gere espólios milionários com a mesma frieza com que assina sentenças — e nunca perde uma peça que decide ter."
    },
    {
      name: "Raúl",
      age: "37 anos",
      role: "Gerente do clube de Henrique · braço direito",
      text: "Silencioso, observador e leal sem perguntas. Conhece cada porta traseira, cada dívida e cada rosto perigoso entre o Cais do Sodré e o Príncipe Real. Quando Henrique dá um sinal discreto, Raúl já tem o problema resolvido."
    },
    {
      name: "Dona Clara",
      age: "68 anos",
      role: "Mestra restauradora · mentora de Mariana no Chiado",
      text: "Quarenta anos com as mãos manchadas de pigmentos antigos, vernizes de resina e paciência infinita. Foi ela quem ensinou Mariana a distinguir um mestre do século XVIII de uma fraude a dois metros de distância — e a nunca vender o próprio talento barato."
    }
  ],

  links: [
    "Diogo Costa perde cento e vinte mil euros numa mesa clandestina ligada a cobradores que respondem nas sombras ao Dr. Eduardo Vasconcelos.",
    "Sem outra saída para impedir que matem o irmão, Mariana entra no clube privado de Henrique Moura para lhe pedir que compre a dívida.",
    "Henrique aceita pagar o resgate — mas exige três meses do olhar infalível de Mariana nos leilões privados de arte da elite de Lisboa."
  ],

  chapters: [
    {
      label: "Prólogo",
      title: "Cento e Vinte Mil Euros",
      when: "Chiado, Lisboa · sexta-feira, 8 de novembro · 02h15",
      epigraph: "Numa mesa viciada, ninguém perde por acaso — só perde quem já estava escolhido antes de a primeira carta virar.",
      art: "dc-atelier",
      text: `A chuva batia inclinada contra a claraboia do atelier quando Mariana ouviu passos descompassados a subir os quatro lanços de escadas de madeira do prédio na Rua Garrett.

Pousou o pincel de marta de imediato sobre o pano manchado de terebintina. Às duas e um quarto da manhã não havia clientes, nem vizinhos nos escritórios de baixo, nem razão nenhuma para alguém subir até ao sótão a correr daquela maneira.

A lâmpada de braço articulado continuava inclinada sobre a tela de finais do século XIX que estava a limpar — uma marinha escurecida por cem anos de fumo —, espalhando um círculo de luz branca sobre os frascos de verniz, os pigmentos em pó e os envelopes de contas por pagar encostados à parede.

Antes de chegar à porta, já três pancadas secas e desesperadas abanavam a madeira antiga.

Mariana destrancou o ferrolho e puxou a porta para trás.

Diogo caiu praticamente para dentro do atelier, encharcado até aos ossos, sem guarda-chuva, com o casaco de ganga rasgado no ombro e um fio de sangue escuro a escorrer do canto do lábio inchado até ao queixo.

— Diogo! — Mariana agarrou-o pelos braços, o coração a disparar contra as costelas enquanto fechava a porta à pressa e passava o trinco. — O que é que te fizeram? Quem é que te bateu?

Ele tremia tanto que quase não conseguia manter os joelhos direitos. Tinha vinte e dois anos, olhos escuros parecidos com os dela e o rosto branco de pânico puro.

— Foi no Cais do Sodré — murmurou ele, apoiando-se à bancada de trabalho e derrubando um frasco vazio de vidro que rolou pelo soalho sem partir. — Num porão por baixo de uma taberna antiga na Rua do Alecrim. Eu... Mariana, eu fiz a maior asneira da minha vida.

Mariana foi buscar uma toalha limpa e água fria ao lavatório pequeno do canto, regressou junto dele e obrigou-o a sentar-se no banco alto enquanto lhe limpava o sangue da boca com mãos que recusavam tremer.

— Respira fundo e fala comigo — pediu ela, a voz baixa mas firme, a mesma que usava desde que os pais morreram e ela ficara com a responsabilidade de o criar. — Dívida de jogo?

Diogo fechou os olhos com força, envergonhado, e deixou escapar um soluço seco.

— Começou há dois meses, com apostas pequenas de cinquenta euros. Depois um tipo chamado Sérgio Bastos convidou-me para uma mesa fechada de póquer. Disse que me dava crédito até ao fim da noite, que eu tinha sorte de principiante... — Engoliu em seco, os dedos trémulos a agarrarem o bordo da bancada. — Tive um *full house* na última mão. Apostei tudo o que já devia para recuperar. E o tipo da frente virou um póquer de damas.

O estômago de Mariana arrefeceu de golpe.

— Quanto, Diogo?

Ele não conseguiu olhar para ela.

— Cento e vinte mil euros.

O silêncio que caiu sobre o atelier pareceu sugar todo o ar da sala. Só o tamborilar da chuva na claraboia e o zumbido fraco do aquecedor antigo continuavam vivos.

Cento e vinte mil euros. Nem vendendo o atelier, os quadros todos que tinha em consignação e tudo o que os pais tinham deixado no banco conseguia juntar um terço daquilo em cinco anos — quanto mais até segunda-feira.

— Deram-me quarenta e oito horas — sussurrou Diogo, tirando do bolso molhado uma carta de jogar dobrada ao meio e pousando-a em cima da madeira manchada de tinta.

Era uma Dama de Copas, com o canto vermelho queimado por uma ponta de cigarro e três linhas escritas no verso a caneta preta de tinta grossa.

> 120.000 €. Domingo à meia-noite.
> Sem polícia. Sem desculpas.
> O teu irmão não precisa de dois braços para estudar arquitetura.

Mariana ficou imóvel a olhar para aquela caligrafia limpa, quase elegante, que não combinava nada com os punhos de um cobrador de bairro no Cais do Sodré.

— O Bastos disse mais alguma coisa? — perguntou ela devagar, o cérebro já a trabalhar a alta velocidade por baixo do pavor.

— Disse... — Diogo passou a manga húmida pelos olhos. — Disse que se eu não tivesse o dinheiro, a minha irmã sabia perfeitamente a quem vender o talento para pagar a conta. Mariana, ele sabia o teu nome. Sabia que restauras quadros aqui no Chiado.

Um arrepio gelado desceu-lhe pela espinha. Não era só azar numa mesa de póquer. Alguém no fundo daquele porão sabia exatamente quem ela era.

— Não vais sair daqui esta noite — disse Mariana, pegando no casaco comprido de lã preta pendurado atrás da porta e enfiando a carta de jogar no bolso. — Trancas a porta por dentro e não abres a ninguém.

— Onde é que vais a esta hora? — perguntou Diogo, assustado. — A polícia...

— A polícia não chega antes de te partirem as mãos, Diogo. E eu sei quem manda verdadeiramente nas mesas clandestinas desta cidade.

Havia apenas um homem em Lisboa a quem até cobradores como Sérgio Bastos baixavam a cabeça — um antigo advogado penalista que trocara a toga por um clube fechado atrás de uma porta sem nome na Rua das Flores, onde juízes, banqueiros e criminosos deixavam segredos como caução.

Henrique Moura.

Mariana olhou uma última vez para a Dama de Copas manchada de cinza no seu bolso, respirou fundo e desceu as escadas para a chuva fria de Lisboa.`
    }
  ]
};
