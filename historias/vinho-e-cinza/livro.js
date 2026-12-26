// Vinho e Cinza — um dark romance.
// Convenções do texto: parágrafos separados por linha em branco;
// linhas começadas por "> " são inscrições/cartas; "***" é uma quebra de cena.
window.LIVROS["vinho-e-cinza"] = {
  title: "Vinho e Cinza",
  subtitle: "um dark romance",
  tagline: "Ele casou com a filha do inimigo para a destruir. O plano falhou na primeira noite.",
  coverTitle: ["vinho", "e cinza"],
  names: ["Beatriz", "Vasco"],
  cover: "vc-douro",
  tocTagline: "Cinquenta anos de ódio. Um casamento de um ano. Um rio que guarda tudo.",

  // Página "Personagens" — sem spoilers.
  characters: [
    {
      name: "Beatriz Mendonça",
      age: "28 anos",
      role: "Enóloga · herdeira da Quinta das Cinzas",
      text: "1,73 m, cabelo escuro e ondulado quase sempre apanhado à pressa durante as vindimas, olhos castanhos teimosos e um corpo cheio de curvas — uns quilinhos a mais que lhe dão uma beleza natural e quente, com peito generoso, cintura marcada e um rabo cheio. Cresceu entre lagares de pedra e socalcos de xisto no Alto Douro. Quando o pai desaparece deixando a quinta à beira da penhora, aceita o contrato cruel do seu maior rival para salvar a terra da família — e descobrir o que realmente aconteceu na noite em que o pai sumiu."
    },
    {
      name: "Vasco Valente",
      age: "35 anos",
      role: "Dono da Quinta da Escarpa · chefe da família Valente",
      text: "1,83 m, pele morena queimada do sol das vinhas, olhos castanhos-claros que se acendem à luz do lume e das caves, magro e seco de músculo, barba curta, cabelo fino com entradas e uma pequena cicatriz na sobrancelha esquerda. Assumiu os negócios da família aos vinte anos depois de um incêndio nos armazéns matar o pai — um crime de que os Valente sempre culparam os Mendonça. Frio, reservado e temido em todo o vale do Douro, descobre depressa que odiar Beatriz debaixo do mesmo teto é mais difícil do que imaginou."
    },
    {
      name: "Artur Mendonça",
      age: "59 anos",
      role: "Pai de Beatriz · enólogo da Quinta das Cinzas",
      text: "Homem orgulhoso, mãos manchadas de mosto e décadas de rivalidade surda com os Valente. Desapareceu há três semanas numa noite de chuva junto ao cais do Pinhão, deixando dívidas inexplicáveis e uma filha que se recusa a acreditar que ele fugiu."
    },
    {
      name: "Gaspar Valente",
      age: "41 anos",
      role: "Primo mais velho de Vasco · diretor de exportações",
      text: "Sempre de camisa impecável e sorriso fácil, gere as contas em Lisboa e os transportes no rio. Ambicioso, sedutor quando lhe convém e demasiado interessado no destino das duas quintas."
    },
    {
      name: "Tiago",
      age: "33 anos",
      role: "Capataz da Quinta da Escarpa · braço direito de Vasco",
      text: "Nascido e criado nos socalcos do Douro, calado, forte e fiel até ao fim. Conhece cada curva do rio de olhos fechados e é a única pessoa em quem Vasco confia sem reservas."
    },
    {
      name: "Dona Conceição",
      age: "66 anos",
      role: "Cozinheira da Quinta da Escarpa",
      text: "Trabalha na casa há quarenta anos, viu Vasco crescer e é a única pessoa no vale capaz de lhe dizer duas verdades à frente sem baixar os olhos."
    }
  ],

  links: [
    "As famílias Mendonça e Valente disputam as melhores encostas do Alto Douro — e os acessos ao rio — há cinquenta anos.",
    "Há quinze anos, um incêndio nos armazéns junto ao rio matou o pai de Vasco; os Valente sempre acreditaram que foi sabotagem dos Mendonça.",
    "Com o desaparecimento de Artur Mendonça e a quinta à beira da falência, Vasco propõe a Beatriz um casamento de um ano para assumir a dívida e as terras."
  ],

  chapters: [
    {
      label: "Prólogo",
      title: "O Fogo nos Armazéns",
      when: "Margem do Douro · outubro · quinze anos antes",
      epigraph: "Há cinzas que o vento não leva — ficam no fundo do peito durante anos à espera de arder outra vez.",
      art: "vc-ash",
      text: `Naquela noite de outubro, o rio Douro correu cor de cobre sob o reflexo das chamas.

Os armazéns antigos dos Valente, encostados ao cais de pedra abaixo da Quinta da Escarpa, arderam durante quatro horas seguidas. Os tonéis de carvalho estalavam com estrondos secos como tiros, libertando rios de vinho tinto a ferver que escorriam pelo xisto abaixo até se misturarem com a água negra do rio.

Vasco Valente tinha vinte anos.

Ficou parado na margem de pedra com as mãos queimadas de tentar abrir a porta de ferro do armazém principal até o primo Gaspar e dois trabalhadores o agarrarem pelos braços e o puxarem para trás antes de o telhado de madeira ruir por inteiro.

O pai dele estava lá dentro.

De manhã, quando o fumo finalmente assentou sobre as vinhas molhadas de orvalho, os bombeiros encontraram três bidões de gasóleo vazios junto ao muro das traseiras — e, preso num arame da vedação partida junto ao caminho que subia para a margem oposta, um lenço de trabalho com o bordado discreto da Quinta das Cinzas.

A polícia investigou durante meses e não encontrou testemunhas. Artur Mendonça jurou que não tinha saído de casa naquela noite e que nunca poria fogo a uma adega no Douro, por maior que fosse a guerra entre as duas famílias. O processo foi arquivado por falta de provas.

Mas na tarde do funeral, debaixo de uma chuva fria que lavava a terra vermelha do cemitério do Pinhão, Vasco ficou muito tempo parado a olhar para a encosta do outro lado do rio — onde as videiras dos Mendonça desciam ordenadas até à água.

Tinha a sobrancelha esquerda cortada por uma lasca de madeira da porta que tentara derrubar, o sabor a fumo colado à garganta e uma única promessa seca a crescer-lhe por dentro.

Não precisava de justiça dos tribunais.

Um dia, mais cedo ou mais tarde, ia ficar com tudo o que tinha o nome Mendonça — e ver o império deles reduzir-se exatamente ao mesmo que deixaram ao pai dele: vinho derramado e cinza.`
    }
  ]
};
