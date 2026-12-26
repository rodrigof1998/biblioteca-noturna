// Tinta e Sangue — um dark romance.
// Convenções do texto: parágrafos separados por linha em branco;
// linhas começadas por "> " são inscrições/cartas; "***" é uma quebra de cena.
window.LIVROS["tinta-e-sangue"] = {
  title: "Tinta e Sangue",
  subtitle: "um dark romance",
  tagline: "Ele voltou oito anos depois para cobrar tudo o que lhe tiraram — menos ela.",
  coverTitle: ["tinta", "e sangue"],
  names: ["Sofia", "Miguel"],
  cover: "ts-quill",
  tocTagline: "Coimbra à chuva. Um crime de faculdade. Uma dívida que nunca prescreveu.",

  // Página "Personagens" — sem spoilers.
  characters: [
    {
      name: "Sofia Almeida",
      age: "29 anos",
      role: "Procuradora do Ministério Público em Coimbra",
      text: "1,73 m, cabelo escuro e ondulado quase sempre preso num gancho quando revê processos até tarde, olhos castanhos vivos e um corpo cheio de curvas — uns quilinhos a mais que lhe dão uma beleza quente e segura, com peito generoso, cintura marcada e um rabo cheio. Brilhante, teimosa e temida nos corredores do Palácio da Justiça pela precisão implacável nas audiências, construiu a carreira em Coimbra sem nunca esquecer o rapaz que desapareceu naquela noite de maio há oito anos."
    },
    {
      name: "Miguel Neves",
      age: "34 anos",
      role: "Investidor privado · antigo estudante de Direito",
      text: "1,83 m, pele morena, olhos castanhos-claros que mudam entre o âmbar e o mel conforme a luz dos candeeiros, magro e seco de músculo, barba curta bem aparada, cabelo fino com entradas e uma pequena cicatriz na sobrancelha esquerda. Incriminado há oito anos por um homicídio numa república académica durante a Queima das Fitas, fugiu do país sem se despedir de ninguém. Regressa agora a Coimbra rico, frio e perigoso, determinado a cobrar a dívida que destruiu a sua família."
    },
    {
      name: "Dr. Álvaro Mendonça",
      age: "61 anos",
      role: "Antigo professor catedrático de Direito Penal · figura influente de Coimbra",
      text: "Sempre de fato escuro impecável, voz serena e sorriso paternal nos salões da Alta e nos corredores do tribunal. Foi o mentor académico de Sofia e continua a ser tratado como uma instituição intocável na cidade, com ligações profundas a sociedades imobiliárias, bancos e magistrados."
    },
    {
      name: "Bruno",
      age: "34 anos",
      role: "Antigo colega de república de Miguel · livreiro e alfarrabista na Baixa",
      text: "Discreto, observador e dono de uma memória prodigiosa para nomes e datas. Ficou em Coimbra depois do escândalo de há oito anos, escondido atrás de prateleiras de livros jurídicos antigos, e é o único elo silencioso em quem Miguel confia na cidade."
    },
    {
      name: "Catarina",
      age: "30 anos",
      role: "Procuradora-adjunta · melhor amiga de Sofia",
      text: "Espirituosa, frontal e incansável a beber cafés curtos antes das audiências. Divide o corredor do Ministério Público com Sofia, conhece-lhe os silêncios melhor do que ninguém e é a primeira a avisá-la quando um processo cheira a perigo."
    },
    {
      name: "Inspetor Jorge",
      age: "47 anos",
      role: "Inspetor da Polícia Judiciária de Coimbra",
      text: "Cansado, de gabardina gasta e honestidade teimosa. Nunca se deixou comprar pelos círculos poderosos da cidade e guarda há oito anos uma pasta mal fechada no fundo da gaveta — à espera de que alguém tenha coragem de a voltar a abrir."
    }
  ],

  links: [
    "Há oito anos, Sofia e Miguel namoravam na Universidade de Coimbra quando um estudante apareceu morto numa república durante a Queima das Fitas — e todas as provas apontaram para Miguel.",
    "Miguel desapareceu nessa mesma madrugada sem deixar explicação; meses depois, o pai dele perdeu a pequena gráfica da família num processo judicial fulminante e morreu pouco tempo volvido.",
    "Hoje, Sofia lidera uma investigação de corrupção imobiliária e judicial em Coimbra que a coloca novamente frente a frente com Miguel — e demasiado perto do seu antigo mentor, o Dr. Álvaro Mendonça."
  ],

  chapters: [
    {
      label: "Prólogo",
      title: "A Noite da Queima",
      when: "Alta de Coimbra · madrugada de 11 de maio · oito anos antes",
      epigraph: "Há tinta que seca no papel e nunca mais sai — e há sangue que espera anos pela sua vez.",
      art: "ts-queima",
      text: `Em Coimbra, a chuva de maio tem um cheiro próprio: pedra antiga molhada, glicínias esmagadas na calçada e o fumo frio das fogueiras que se apagam junto ao Mondego quando a Queima das Fitas entra pela madrugada dentro.

Naquela noite de sexta-feira, a cidade inteira cantava lá em baixo, no Parque da Canção. Mas no alto da colina, perto do Arco de Almedina e das travessas estreitas da Alta, o silêncio era quase absoluto — quebrado apenas pelo bater da água nos telhados inclinados e pelo ranger de uma janela mal fechada no segundo andar da velha República dos Pátios.

Miguel Neves tinha vinte e seis anos, estava no último semestre de Direito e tinha na mão um envelope pardo ainda seco debaixo da capa negra rasgada.

Subiu as escadas de madeira gasta a dois degraus de cada vez. Tinha recebido uma mensagem aflita de Henrique Saraiva, um colega de mestrado que passara os últimos meses a rever as contas da fundação universitária e que prometera entregar-lhe nessa noite os documentos originais antes de falar com a Polícia Judiciária.

A porta do quarto do fundo estava encostada.

Quando Miguel a empurrou, o cheiro metálico chegou antes da imagem.

Um único candeeiro de secretária estava caído no chão de tábuas largas, iluminando de viés a parede manchada e o corpo imóvel de Henrique junto à estante tombada. Tinha a cabeça aberta contra a quina de pedra da lareira antiga e um abre-cartas pesado de latão caído a dois palmos dos dedos inertes. No ar ainda flutuava o cheiro seco a tabaco fino — uma marca cara que nenhum estudante daquela república fumava.

Miguel ajoelhou-se num reflexo cego, procurando o pulso no pescoço ainda morno do colega. As mãos ficaram-lhe manchadas de vermelho escuro.

Foi nesse segundo exato que uma sombra se moveu atrás da porta.

O golpe não veio de frente. Uma barra de ferro atingiu-lhe a têmpora esquerda de raspão, rasgando-lhe a sobrancelha e fazendo-o cair de joelhos sobre os papéis espalhados no chão. Antes de conseguir erguer o rosto, viu apenas o reflexo húmido de uns sapatos pretos de sola fina a recuar para o corredor e ouviu o som nítido de sirenes ao longe — demasiado rápidas, como se alguém já tivesse chamado a polícia antes mesmo de ele entrar na casa.

Ao lado do corpo, o envelope pardo que Henrique lhe prometera tinha desaparecido. Em seu lugar, caído mesmo junto ao sangue, estava o canivete gravado com as iniciais do pai de Miguel — desaparecido da secretária dele na faculdade duas semanas antes.

E em cima da mesa, alguém deixara aberta uma pasta com o nome dele rabiscado a tinta preta.

Miguel limpou o sangue da testa com as costas da mão. O chão parecia inclinar-se debaixo dos seus pés, mas o instinto falou mais alto do que o pânico. Se a polícia o apanhasse ali, com sangue nas mãos, o canivete no chão e um corpo ainda quente, nunca chegaria sequer a julgamento em liberdade. Quem montara aquilo tinha poder para o enterrar vivo — e para esmagar qualquer pessoa ligada a ele.

Pensou imediatamente na Sofia, que o esperava àquela hora no pequeno quarto alugado junto à Sé Velha, de vestido escuro e cabelo molhado da chuva, à espera de que ele voltasse para irem ver o nascer do sol sobre o rio.

Se fosse ter com ela, as sirenes iriam atrás dele até à porta dela.

Com o coração a bater contra as costelas como um martelo, Miguel saltou pela janela baixa das traseiras para o beco de calçada escorregadia, rasgou a capa negra num gradeamento de ferro e correu pelas escadinhas escuras em direção à estação velha antes de os primeiros carros da polícia fecharem a rua.

Não ligou. Não escreveu. Não olhou para trás.

Na manhã seguinte, o nome de Miguel Neves estava em todos os jornais de Coimbra como principal suspeito de homicídio qualificado. Três meses depois, o pai dele perdeu a gráfica da família num processo fulminante de dívidas forjadas e morreu de enfarte antes do outono. E a Sofia ficou sozinha numa cidade pequena demais, com um bilhete de comboio rasgado na gaveta e a certeza amarga de que o homem que ela amava tinha fugido sem lhe dizer uma única palavra.

Oito anos passaram sobre a pedra húmida de Coimbra.

As manchetes amareleceram nos arquivos, os culpados continuaram a beber vinho fino nos salões da Alta e quase toda a gente acreditou que Miguel Neves tinha desaparecido para sempre.

Quase toda a gente — menos ele.`
    }
  ]
};
