// Fio Vermelho — um dark romance.
// Convenções do texto: parágrafos separados por linha em branco;
// linhas começadas por "> " são inscrições/cartas; "***" é uma quebra de cena.
window.LIVROS["fio-vermelho"] = {
  title: "Fio Vermelho",
  subtitle: "um dark romance",
  tagline: "Ele comprou a dívida dela. Ela nunca esteve à venda.",
  coverTitle: ["fio", "vermelho"],      // título grande da capa (1.ª palavra em néon)
  names: ["Carla", "Rodrigo"],          // nomes na capa
  cover: "thread",                      // ilustração na estante
  tocTagline: "Vinte anos. Um fio. Nenhuma saída.",

  // Página "Personagens" — sem spoilers.
  characters: [
    {
      name: "Carla Mendes", age: "28 anos", role: "Restauradora de livros · dona da Livraria Lua Nova",
      text: "Cresceu entre estantes, na Ribeira do Porto, por cima da livraria que a família Mendes tem há gerações. Perdeu a mãe aos doze anos e foi criada pelo pai, António. Formou-se em Conservação e Restauro e trabalhou quatro anos no atelier da Biblioteca Pública Municipal do Porto. Quando o pai morreu, há dois anos, despediu-se para manter a livraria aberta — e descobriu que ele deixara uma dívida enorme. Teimosa, calma por fora, incapaz de dizer que não a um livro estragado."
    },
    {
      name: "Rodrigo Sarmento", age: "34 anos", role: "Chefe da família Sarmento · o “vilão”",
      text: "1,83 m, pele morena, olhos castanhos-claros cor de whisky, magro, barba curta, cabelo fino com entradas e uma pequena cicatriz na sobrancelha esquerda. Os Sarmento têm armazéns, barcos e camiões no porto de Leixões há três gerações — transitários no papel, contrabandistas segundo os cafés. O pai, Henrique, era violento e foi morto a tiro há oito anos. Desde então, Rodrigo tenta tornar o negócio limpo, mas deixa que o temam. Foi criado pela avó, Beatriz, na casa da Foz. Fala pouco, ouve tudo e não suporta mentiras."
    },
    {
      name: "Dona Beatriz Sarmento", age: "† em março, aos 90 anos", role: "Avó do Rodrigo",
      text: "A única pessoa de quem o filho Henrique tinha medo. Pequenina, elegante, sempre de gabardina bege e broche de andorinha. Durante trinta anos foi à Livraria Lua Nova no primeiro sábado de cada mês comprar poesia ao pai da Carla — eram grandes amigos. Criou a Fundação Beatriz Sarmento, que apoia bibliotecas. Deixou ao neto a casa da Foz, um livro antigo e instruções muito precisas."
    },
    {
      name: "António Mendes", age: "† há dois anos", role: "Pai da Carla · livreiro",
      text: "O homem mais gentil da Ribeira e o pior a fazer contas. Para não perder a livraria e a casa quando o prédio foi posto à venda, pediu um empréstimo à Crédito Douro. Nunca contou à filha. Lia-lhe em voz alta só as histórias que acabavam bem."
    },
    {
      name: "Tomás Vasconcelos", age: "35 anos", role: "Herdeiro da família Vasconcelos",
      text: "Louro, charmoso, perigoso. Os Vasconcelos disputam o porto com os Sarmento há três gerações e controlam a Crédito Douro, uma financeira que empresta a quem os bancos recusam, com juros impossíveis. Tomás e Rodrigo foram melhores amigos no colégio, dos seis aos doze anos, até os pais entrarem em guerra. Quer o prédio da livraria para um hotel e a concessão do porto de Leixões para a família."
    },
    {
      name: "Duarte", age: "36 anos", role: "Braço direito e amigo de infância do Rodrigo",
      text: "Tem o tamanho de um frigorífico, barba ruiva, nariz partido e a voz mais suave do Porto. Filho de um estivador dos Sarmento, conheceu o Rodrigo aos onze anos no cais, quando este se meteu numa briga para o defender. Desde então, nunca saiu do lado dele. Tem uma filha de três anos, a Matilde, que quer ser astronauta e dentista."
    },
    {
      name: "Inês", age: "28 anos", role: "Melhor amiga da Carla",
      text: "Gere o Café Ribeirinho, mesmo em frente à livraria. Amigas desde o quinto ano. Fala depressa, protege a Carla como uma leoa e sabe tudo o que se passa na Ribeira antes de toda a gente."
    },
    {
      name: "Camões", age: "idade desconhecida", role: "Gato",
      text: "Cinzento, despenteado, com um olho só (daí o nome). Apareceu ferido no jardim da Foz e a Dona Beatriz tratou dele. Não confia em ninguém, mas vem jantar todos os dias."
    }
  ],

  links: [
    "A Dona Beatriz era cliente e amiga do António Mendes há trinta anos — é por isso que o Rodrigo vai bater à porta da Carla.",
    "O António pediu dinheiro à Crédito Douro, a financeira dos Vasconcelos. Essa dívida passa para as mãos do Rodrigo.",
    "O Rodrigo e o Tomás foram melhores amigos em crianças. Hoje são rivais pelo porto de Leixões — e o Rodrigo acredita que o pai do Tomás mandou matar o seu pai.",
    "O Duarte e o Rodrigo cresceram juntos no cais. A Inês e a Carla cresceram juntas na Ribeira."
  ],

  chapters: [
{
label: "Prólogo",
title: "A Miúda dos Livros",
when: "Ribeira, Porto · vinte anos antes",
epigraph: "Há promessas que se fazem antes de se saber o que é prometer.",
art: "storm",
text: `O Rodrigo tinha catorze anos na noite em que aprendeu do que o pai era capaz.

Não foi a primeira vez que Henrique Sarmento levantou a mão dentro de casa. Foi apenas a primeira vez que o filho se meteu à frente.

Lá fora caía uma daquelas tempestades de novembro que fazem o Douro subir até às portas dos armazéns. A luz tinha ido abaixo meia hora antes e a mãe, Leonor, como sempre, andara pela casa a acender velas, uma em cada divisão, a cantarolar baixinho para fingir que não tinha medo. O pai chegou tarde, molhado e furioso, com o cheiro do cais agarrado ao casaco. Alguma coisa tinha corrido mal com um barco, com uma carga, com uns homens chamados Vasconcelos. O Rodrigo nunca soube exatamente o quê. Soube apenas que, quando o pai agarrou a mãe pelo braço junto à lareira, ele atravessou a sala antes de conseguir pensar.

O anel do pai abriu-lhe a sobrancelha esquerda. Ficaria com a cicatriz para o resto da vida.

Foi a avó quem os tirou de lá. Beatriz Sarmento tinha setenta anos, metro e meio de altura e uma coragem que o filho nunca herdou. Apareceu vinte minutos depois de a nora lhe telefonar, de gabardina bege e guarda-chuva, olhou para o filho com uma frieza que o fez baixar os olhos, e disse apenas:

— A Leonor vem comigo. O rapaz também.

Henrique não discutiu. Com a mãe, nunca discutia.

Deixaram a Leonor em casa de uma prima, em Gaia. Mas a avó não levou logo o Rodrigo para a casa da Foz. Disse que precisava primeiro de falar com alguém — alguém em quem confiava, alguém que conhecia um bom médico e um bom advogado e não fazia perguntas. Conduziu o velho Mercedes pela marginal, debaixo de chuva, até à Ribeira, e parou em frente a uma livraria pequena, de montra estreita, com um letreiro de madeira pintado à mão e ligeiramente torto.

Livraria Lua Nova.

Estava fechada, claro. Passava das onze. Mas a avó bateu à porta com o castão do guarda-chuva e, passado um bocado, acendeu-se uma luz no primeiro andar e desceu um homem de pijama e camisola de lã, de óculos tortos e cabelo em pé.

— Dona Beatriz? — disse ele. Depois viu o sangue na cara do rapaz e deixou de fazer perguntas. — Entrem. Entrem depressa.

Chamava-se António Mendes. O Rodrigo soube mais tarde que a avó lhe comprava livros de poesia havia anos, sempre no primeiro sábado do mês, e que aqueles dois tinham uma amizade antiga, feita de conversas ao balcão sobre Sophia e Eugénio de Andrade. Naquela noite, o livreiro limpou-lhe o corte com água oxigenada, pôs-lhe um penso, sentou-o num banco atrás do balcão à luz de um candeeiro a pilhas e subiu com a avó para o andar de cima, para telefonarem ao médico e ao advogado.

— Fica aqui quietinho — disse o senhor António. — Os livros não mordem.

O Rodrigo ficou. A livraria cheirava a papel, a cera e a chuva. As estantes subiam até ao teto, escuras, cheias de lombadas que ele não conseguia ler. A tempestade batia na montra. E ele, que não tinha chorado quando o pai lhe bateu, nem no carro, nem quando o livreiro lhe pôs o algodão na ferida, sentiu de repente os olhos encherem-se de água, sozinho no escuro. Detestou-se por isso.

— Porque é que estás a chorar?

Deu um salto. Ao fundo da livraria, junto à escada de caracol que subia para a casa, estava uma miúda. Sete, oito anos. Pijama cor-de-rosa com luas amarelas, meias de lã desencontradas, o cabelo escuro todo despenteado de quem acabou de sair da cama. Trazia uma lanterna na mão e um livro enorme debaixo do braço.

— Não estou a chorar — disse ele.

— Estás. — Ela aproximou-se sem medo nenhum e apontou-lhe a lanterna à cara. — E tens um penso.

— Tira isso dos meus olhos.

Ela baixou a lanterna. Ficou a olhar para ele com a seriedade absoluta das crianças.

— Caíste?

O Rodrigo pensou em mentir. Não conseguiu.

— Não.

A miúda pensou nisso durante um bocado. Depois sentou-se no chão, ao lado do banco, abriu o livro enorme no colo e disse:

— O meu pai diz que quando uma pessoa está triste é preciso ler-lhe uma história. Mas tem de ser das boas. Não pode ser das que acabam mal.

— Eu não gosto de histórias.

— Isso é porque ainda não ouviste esta.

O livro chamava-se Lendas do Mundo Inteiro e tinha a capa a descolar. Ela folheou-o à luz da lanterna até encontrar a página certa — via-se que já a lera muitas vezes — e começou a ler em voz alta, devagar, a tropeçar nas palavras maiores.

Era uma lenda oriental. Dizia que os deuses atavam um fio vermelho, invisível, ao dedo mindinho de cada pessoa, e que a outra ponta estava atada ao dedo de quem ela estava destinada a encontrar. Que o fio podia esticar, enrolar-se e ficar todo emaranhado durante anos, durante uma vida inteira. Mas que nunca, nunca se partia.

— E depois? — perguntou o Rodrigo, sem querer, quando ela parou.

— E depois as pessoas encontram-se. — Ela fechou o livro. — Sempre. Mesmo que se percam.

— Isso é mentira.

— Não é nada. — Ela levantou-se de repente, foi ao balcão e remexeu num cesto de vime cheio de novelos de lã. — Isto é da minha mãe. Está a fazer-me uma camisola.

Voltou com um bocado de lã vermelha, arrancado do novelo com os dentes. Agarrou-lhe na mão esquerda sem pedir licença e atou-lhe a lã à volta do dedo mindinho, com um nó desajeitado e muito apertado.

— Pronto — disse, satisfeita. — Agora já não te perdes. Se te perderes, é só seguires o fio.

— Até onde?

Ela encolheu os ombros, como se fosse óbvio.

— Até à pessoa certa.

O Rodrigo olhou para o nó vermelho no dedo. Não soube o que dizer. Ninguém, em catorze anos, lhe tinha dado alguma coisa sem esperar outra em troca.

Ela sentou-se outra vez ao lado dele, encostou a cabeça ao banco e leu-lhe mais três histórias, todas das boas, até a voz se ir arrastando e a lanterna lhe escorregar da mão. Adormeceu ali, no chão da livraria, com o livro no colo. Ele tirou o casaco e tapou-a.

Foi assim que os adultos os encontraram quando desceram, já de madrugada: ela a dormir no chão, ele acordado, de mão fechada à volta do fio de lã, a vigiá-la como um cão de guarda.

O senhor António pegou na filha ao colo para a levar para a cama. A avó ficou muito tempo parada a olhar para o neto. Depois olhou para o livro de lendas aberto no chão, na página do fio vermelho, e passou-lhe pela cara uma expressão que o Rodrigo, na altura, não soube ler. Como quem reconhece uma coisa que esperava há muito tempo.

— Como é que ela se chama? — perguntou ele, já no carro, a caminho da Foz, com o dia a nascer cinzento sobre o mar.

A avó sorriu, de olhos na estrada.

— Carla.

Ele repetiu o nome baixinho, para não o esquecer.

Não precisava de se ter preocupado. Nos vinte anos que se seguiram, Rodrigo Sarmento foi viver com a avó, enterrou o pai, herdou o cais, aprendeu a ser temido e a não ter medo, e fez coisas de que nunca falaria a ninguém. Nunca mais voltou à Livraria Lua Nova. Disse a si próprio que era porque um homem como ele não tinha nada a fazer num sítio assim.

Mas guardou sempre na carteira, dentro de um envelope pequeno, um bocado de lã vermelha, gasta e desbotada, ainda com o nó desajeitado de uma miúda de oito anos.

Ela não se lembraria dele.

Ele nunca se esqueceu dela.`
}
  ]
};
