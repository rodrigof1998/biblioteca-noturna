// Maré Negra — um dark romance.
// Convenções do texto: parágrafos separados por linha em branco;
// linhas começadas por "> " são inscrições/cartas; "***" é uma quebra de cena.
window.LIVROS["mare-negra"] = {
  title: "Maré Negra",
  subtitle: "um dark romance",
  tagline: "Ele foi pago para a manter viva. Não para a desejar.",
  coverTitle: ["maré", "negra"],
  names: ["Carla", "Rodrigo"],
  cover: "mn-cliff",
  tocTagline: "Uma noite no cais. Uma casa nas arribas. Nenhuma regra que resista.",

  // Página "Personagens" — sem spoilers.
  characters: [
    {
      name: "Carla Nogueira",
      age: "29 anos",
      role: "Fotojornalista · a testemunha",
      text: "1,73 m, cabelo escuro e ondulado quase sempre apanhado à pressa com um lápis, olhos castanhos atentos e um corpo cheio de curvas — uns quilinhos a mais que lhe dão uma silhueta voluptuosa, com peito generoso, cintura marcada e um rabo cheio que os jeans gastos nunca conseguiram disfarçar. Cresceu em Setúbal, filha de um mecânico naval, e aprendeu cedo a não baixar os olhos a ninguém. Trabalha como fotojornalista de investigação em Lisboa. Teimosa, observadora, incapaz de largar uma boa história mesmo quando ela lhe pode custar a vida."
    },
    {
      name: "Rodrigo Tavares",
      age: "35 anos",
      role: "Ex-militar das Operações Especiais · o guarda-costas",
      text: "1,83 m, pele morena, olhos castanhos-claros cor de whisky, magro, barba curta, cabelo fino com entradas e uma pequena cicatriz na sobrancelha esquerda. Passou dez anos nas Operações Especiais antes de sair em circunstâncias que nunca conta a ninguém. Hoje trabalha nas sombras como «resolvedor de problemas»: extrai testemunhas, apaga rastos e neutraliza ameaças para quem sabe o número certo. Fala pouco, observa tudo, dorme leve e vive sob uma disciplina de ferro — até a mulher que lhe pagaram para proteger começar a desmanchar-lhe o controlo."
    },
    {
      name: "Vasco Almeida",
      age: "52 anos",
      role: "Editor de investigação · mentor da Carla",
      text: "Trinta anos de jornalismo nos ossos, voz rouca de tabaco e café frio, e o instinto de quem já viu demasiados processos desaparecerem em gavetas. Foi ele quem deu à Carla o primeiro estágio e quem, ao ver as fotografias do cais de Setúbal, percebeu que a polícia era o último sítio onde ela podia entrar."
    },
    {
      name: "Inspetor Paulo Serpa",
      age: "46 anos",
      role: "Subintendente da PSP · o homem no cais",
      text: "Impecável nos fatos cinzentos, presença habitual nos telejornais quando há operações antidroga de sucesso. Respeitado pelos superiores e temido nas esquadras. Nas sombras do porto comercial de Setúbal, usa o mesmo sorriso calmo para comandar um negócio muito diferente."
    },
    {
      name: "Nuno Ferreira",
      age: "34 anos",
      role: "Antigo camarada do Rodrigo · logística e comunicações",
      text: "Alto, humor seco, mãos rápidas num teclado e olhos que nunca perdem uma saída de emergência. Serviu com o Rodrigo durante seis anos e hoje gere comunicações seguras, documentos limpos e esconderijos. É a única pessoa em Portugal em quem o Rodrigo confia de costas voltadas."
    },
    {
      name: "Sombra",
      age: "idade desconhecida",
      role: "Cão rafeiro das arribas",
      text: "Pelo preto baço, orelha esquerda rasgada e passo silencioso. Aparece ao fim da tarde no muro de pedra da casa na Costa Vicentina. Não ladra a estranhos — fica apenas a olhar, até decidir se os deixa entrar."
    }
  ],

  links: [
    "O Vasco é o editor e mentor da Carla. Foi ele quem contratou o Rodrigo em segredo depois de ver as fotografias do cais de Setúbal.",
    "O Rodrigo e o Nuno serviram juntos nas Operações Especiais. É o Nuno quem garante os meios e vigia os movimentos da polícia enquanto o Rodrigo protege a Carla.",
    "A Carla fotografou o Inspetor Paulo Serpa num negócio ilegal e num homicídio no cais — e o cartão de memória é a única prova que o pode derrubar."
  ],

  chapters: [
    {
      label: "Prólogo",
      title: "A Noite no Cais",
      when: "Porto Comercial de Setúbal · quinta-feira, 14 de novembro · 02h40",
      epigraph: "Há fotografias que nunca deviam ter sido tiradas — e que ninguém consegue apagar.",
      art: "mn-dock",
      text: `O nevoeiro no Sado não sobe da água; cai em cima do cais como um cobertor molhado e cheira a sal, gasóleo e ferrugem.

A Carla Nogueira estava agachada entre dois contentores azuis no terminal sul, com o casaco impermeável fechado até ao queixo e os joelhos já dormentes do frio do cimento. Tinha a máquina fotográfica encostada ao rosto — uma Nikon pesada com uma teleobjetiva de duzentos milímetros — e respirava devagar pela boca para não embaciar o visor.

O Vasco tinha-lhe dito que era uma pista pequena. Um esquema de desvio de gasóleo marítimo, dois ou três despachantes comprados, um camião sem matrícula que entrava sempre às quintas-feiras depois das duas da manhã. Nada de heróico. Duas fotos nítidas das matrículas, uma da carga, e às quatro já estaria na cama em Lisboa com os pés quentes.

Só que o camião não trazia gasóleo.

Às duas e quarenta e três, os holofotes da grua número quatro apagaram-se todos ao mesmo tempo, deixando o cais apenas sob o brilho amarelo dos candeeiros distantes. Um barco de casco baixo e escuro encostou ao pontão sem luzes de navegação. Quatro homens saltaram para terra com movimentos rápidos, treinados, sem levantar a voz. Atrás deles, duas carrinhas brancas sem dísticos recuaram até à borda da água.

A Carla ajustou o ISO e a abertura com os dedos gelados. O obturador estava em modo silencioso, mas no silêncio húmido do cais cada clique parecia-lhe um disparo dentro do peito.

Tirou seis fotografias das caixas metálicas que passavam do barco para as carrinhas. Não eram bidões. Eram caixas compridas, cintadas a aço, demasiado pesadas para um homem só.

Depois apareceu o carro.

Um BMW escuro, descaracterizado, mas com o suporte da antena na mala e o pequeno pirilampo desligado sobre o tablier que ela já tinha visto centenas de vezes à porta das esquadras de Lisboa. Saíram três homens de fato escuro e casaco comprido. Um deles tirou o boné quando parou debaixo do candeeiro para acender um cigarro.

O coração da Carla parou um segundo inteiro.

Conhecia aquela cara. Toda a gente em Portugal conhecia aquela cara. O cabelo grisalho bem cortado nas têmporas, o maxilar largo, a postura direita de quem dá conferências de imprensa no Ministério da Administração Interna.

Paulo Serpa. Subintendente da PSP. O rosto da unidade especial de combate ao tráfico.

A Carla premia o disparador quase sem dar por isso. Um fotograma. Dois. Três. Serpa a apertar a mão ao homem que comandava o barco. Serpa a apontar para uma das caixas.

Foi então que um estivador — um rapaz novo, de colete refletor e capacete na mão — tropeçou atrás de um palete a vinte metros deles. O barulho de uma corrente de ferro a bater no chão ecoou pelo cais inteiro.

O silêncio que se seguiu foi pior do que qualquer grito.

O rapaz levantou as mãos, a recuar contra a parede do armazém, a dizer alguma coisa que a distância e o vento engoliram. Dois homens do barco agarraram-no pelos braços. Serpa não se apressou. Caminhou até ele devagar, tirou o cigarro da boca, disse-lhe duas frases calmas e encostou uma pistola com silenciador ao peito do miúdo.

O som foi um estalido seco, abafado, como uma garrafa de plástico esmagada com o pé.

O corpo caiu de lado. O capacete rolou dois metros sobre o alcatrão molhado e parou.

A Carla levou a mão à boca para não deixar escapar o som que lhe subiu à garganta. Os olhos ardiam-lhe. As mãos tremiam tanto que a objetiva bateu levemente na chapa ondulada do contentor.

Um som minúsculo. Quase nada.

Mas Serpa parou.

Virou a cabeça devagar na direção dos contentores azuis. Um dos homens dele ergueu uma lanterna tática, e o feixe branco varreu o corredor estreito, raspando na lente da Nikon.

— Está ali alguém! — gritou uma voz rouca. — Entre os contentores!

A Carla não pensou. Arrancou o cartão de memória da máquina enquanto já corria, agachada, pelo corredor paralelo. Enfiou o pequeno quadrado de plástico dentro da copa do soutien, encostado à pele quente do peito, porque era o único sítio que não largaria mesmo que perdesse a mochila ou o casaco.

Os passos pesados multiplicaram-se atrás dela. Um tiro abafado bateu no ferro acima da sua cabeça, arrancando uma faísca azulada na escuridão.

Ela correu como nunca tinha corrido na vida. Os pulmões ardiam-lhe, o peso do corpo impulsionava-a nas curvas apertadas entre as pilhas de madeira e os camiões estacionados, o coração batia-lhe nos ouvidos como um tambor. Saltou a vedação baixa das oficinas, rasgou o casaco num arame e chegou ao seu velho Peugeot estacionado na rua deserta atrás da linha de comboio.

Arrancou sem ligar os faróis. Só quando já ia na ponte da A2, com as luzes de Lisboa ao longe a tremer através da chuva miúda que começava a cair, é que percebeu que tinha as mãos coladas ao volante e lágrimas geladas na cara.

Levou dois dedos ao decote, por cima da camisola, e sentiu o canto duro do cartão de memória contra a pele.

Tinha o rosto de um dos polícias mais poderosos do país. Tinha um homicídio. E sabia, com um frio que lhe descia pela espinha, que aquela noite ainda não tinha acabado.`
    }
  ]
};
