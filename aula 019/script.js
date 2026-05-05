const divListaFilme = document.querySelector("#lista_filmes")
const btnTerror = document.querySelector("#btn_terror")

const filmes = [
    // 10 FILMES DE TERROR (Contando com o exemplo original)
    { titulo: "A Casa Sombria", sinopse: "Uma família se muda para uma casa assombrada por segredos antigos.", genero: "terror" },
    { titulo: "Invocação do Mal", sinopse: "Investigadores paranormais ajudam uma família aterrorizada por uma presença sombria.", genero: "terror" },
    { titulo: "Hereditário", sinopse: "Após a morte da avó, uma família começa a desvendar segredos terríveis sobre seus ancestrais.", genero: "terror" },
    { titulo: "O Exorcista", sinopse: "Uma mãe pede ajuda a padres para salvar sua filha possuída por uma entidade demoníaca.", genero: "terror" },
    { titulo: "A Bruxa", sinopse: "Na Nova Inglaterra de 1630, uma família é atormentada por forças de bruxaria e magia negra.", genero: "terror" },
    { titulo: "O Iluminado", sinopse: "Um homem se torna o caseiro de um hotel isolado e começa a perder a sanidade.", genero: "terror" },
    { titulo: "Sobrenatural", sinopse: "Pais tentam impedir que espíritos malignos prendam seu filho em um reino fantasmagórico.", genero: "terror" },
    { titulo: "Midsommar", sinopse: "Um grupo de amigos viaja para a Suécia para um festival que se torna um pesadelo pagão.", genero: "terror" },
    { titulo: "It: A Coisa", sinopse: "Crianças de uma pequena cidade se unem para combater um palhaço assassino milenar.", genero: "terror" },
    { titulo: "Um Lugar Silencioso", sinopse: "Uma família tenta sobreviver em silêncio absoluto para evitar serem caçados por criaturas sensíveis ao som.", genero: "terror" },

    // 10 FILMES DE AÇÃO
    { titulo: "Mad Max: Estrada da Fúria", sinopse: "Em um futuro pós-apocalíptico, uma mulher rebela-se contra um tirano em busca de sua terra natal.", genero: "acao" },
    { titulo: "John Wick", sinopse: "Um ex-assassino sai da aposentadoria para se vingar dos homens que tiraram tudo dele.", genero: "acao" },
    { titulo: "Missão Impossível: Efeito Fallout", sinopse: "Ethan Hunt e sua equipe precisam impedir que ogivas nucleares caiam em mãos erradas.", genero: "acao" },
    { titulo: "Duro de Matar", sinopse: "Um policial de Nova York tenta salvar sua esposa e reféns de terroristas em um prédio.", genero: "acao" },
    { titulo: "Gladiador", sinopse: "Um general romano busca vingança contra o imperador corrupto que assassinou sua família.", genero: "acao" },
    { titulo: "Batman: O Cavaleiro das Trevas", sinopse: "O herói de Gotham enfrenta o Coringa, um criminoso que busca instaurar o caos absoluto.", genero: "acao" },
    { titulo: "Top Gun: Maverick", sinopse: "Após anos de serviço, um piloto de elite treina um novo grupo para uma missão impossível.", genero: "acao" },
    { titulo: "Busca Implacável", sinopse: "Um ex-agente do governo usa suas habilidades para resgatar sua filha sequestrada em Paris.", genero: "acao" },
    { titulo: "O Resgate do Soldado Ryan", sinopse: "Soldados americanos atravessam linhas inimigas na 2ª Guerra para encontrar um único paraquedista.", genero: "acao" },
    { titulo: "Velozes e Furiosos 5", sinopse: "Dom e sua equipe planejam um assalto milionário no Rio de Janeiro enquanto fogem de um agente federal.", genero: "acao" },

    // 10 FILMES DE AVENTURA
    { titulo: "O Senhor dos Anéis: A Sociedade do Anel", sinopse: "Um hobbit recebe a missão de destruir um anel maligno para salvar o mundo.", genero: "aventura" },
    { titulo: "Indiana Jones e os Caçadores da Arca Perdida", sinopse: "Um arqueólogo aventureiro tenta encontrar a Arca da Aliança antes dos nazistas.", genero: "aventura" },
    { titulo: "Jurassic Park", sinopse: "Cientistas e visitantes tentam sobreviver em um parque onde dinossauros clonados fogem do controle.", genero: "aventura" },
    { titulo: "O Hobbit: Uma Jornada Inesperada", sinopse: "Um pequeno hobbit é convencido por um mago a ajudar anões a recuperar seu reino de um dragão.", genero: "aventura" },
    { titulo: "Interestelar", sinopse: "Exploradores viajam através de um buraco de minhoca no espaço para garantir a sobrevivência da humanidade.", genero: "aventura" },
    { titulo: "Piratas do Caribe: A Maldição do Pérola Negra", sinopse: "O capitão Jack Sparrow tenta recuperar seu navio de piratas amaldiçoados.", genero: "aventura" },
    { titulo: "As Crônicas de Nárnia", sinopse: "Quatro irmãos entram em um guarda-roupa e descobrem um mundo mágico sob o domínio de uma feiticeira.", genero: "aventura" },
    { titulo: "Jumanji: Bem-Vindo à Selva", sinopse: "Quatro adolescentes são sugados para dentro de um videogame e precisam vencer o jogo para voltar para casa.", genero: "aventura" },
    { titulo: "Avatar", sinopse: "Um fuzileiro naval paraplégico é enviado ao planeta Pandora em uma missão única de exploração.", genero: "aventura" },
    { titulo: "Life of Pi", sinopse: "Um jovem sobrevive a um naufrágio no mar e divide um bote salva-vidas com um tigre de Bengala.", genero: "aventura" },

    // 10 FILMES DE COMÉDIA
    { titulo: "Se Beber, Não Case!", sinopse: "Três amigos acordam em Las Vegas sem memória da noite anterior e precisam encontrar o noivo sumido.", genero: "comedia" },
    { titulo: "Superbad", sinopse: "Dois amigos inseparáveis tentam comprar bebidas para uma festa de formatura e vivem situações bizarras.", genero: "comedia" },
    { titulo: "As Branquelas", sinopse: "Dois agentes do FBI se disfarçam de socialites loiras para investigar um plano de sequestro.", genero: "comedia" },
    { titulo: "O Auto da Compadecida", sinopse: "As aventuras dos nordestinos João Grilo e Chicó que vivem de golpes para sobreviver.", genero: "comedia" },
    { titulo: "Gente Grande", sinopse: "Amigos de infância se reencontram após anos para passar um fim de semana com suas famílias.", genero: "comedia" },
    { titulo: "Meninas Malvadas", sinopse: "Uma jovem educada na África tenta se adaptar à hierarquia social de uma escola americana.", genero: "comedia" },
    { titulo: "Todo Mundo em Pânico", sinopse: "Uma paródia dos filmes de terror dos anos 90 envolvendo um assassino mascarado.", genero: "comedia" },
    { titulo: "Debi & Lóide", sinopse: "Dois amigos extremamente atrapalhados viajam pelo país para devolver uma maleta esquecida.", genero: "comedia" },
    { titulo: "Click", sinopse: "Um arquiteto ganha um controle remoto capaz de acelerar ou pausar os momentos de sua vida.", genero: "comedia" },
    { titulo: "Deadpool", sinopse: "Um ex-mercenário tagarela ganha poderes de cura e busca vingança com um senso de humor ácido.", genero: "comedia" },

    // 10 FILMES DE ANIMAÇÃO
    { titulo: "Toy Story", sinopse: "Brinquedos ganham vida quando os humanos não estão olhando e vivem grandes aventuras.", genero: "animacao" },
    { titulo: "O Rei Leão", sinopse: "Um jovem príncipe leão foge do seu reino após a morte do pai e aprende o valor da responsabilidade.", genero: "animacao" },
    { titulo: "Shrek", sinopse: "Um ogro tem sua paz interrompida por criaturas de contos de fadas e precisa resgatar uma princesa.", genero: "animacao" },
    { titulo: "Procurando Nemo", sinopse: "Um peixe-palhaço atravessa o oceano em busca de seu filho capturado por um mergulhador.", genero: "animacao" },
    { titulo: "Homem-Aranha: No Aranhaverso", sinopse: "Um jovem descobre que existem várias versões do Homem-Aranha em diferentes dimensões.", genero: "animacao" },
    { titulo: "Divertida Mente", sinopse: "As emoções dentro da mente de uma menina de 11 anos tentam ajudá-la a lidar com uma mudança.", genero: "animacao" },
    { titulo: "A Viagem de Chihiro", sinopse: "Uma menina entra em um mundo dominado por deuses e espíritos após seus pais serem transformados em porcos.", genero: "animacao" },
    { titulo: "Moana", sinopse: "Uma jovem parte em uma missão ousada no mar para salvar seu povo e descobrir sua identidade.", genero: "animacao" },
    { titulo: "Meu Malvado Favorito", sinopse: "Um supervilão planeja roubar a lua, mas vê seus planos mudarem ao adotar três órfãs.", genero: "animacao" },
    { titulo: "Ratatouille", sinopse: "Um rato com paladar refinado sonha em se tornar um grande chef em Paris.", genero: "animacao" }
];
function filtrarFilmesTerror () {
    divListaFilme.innerHTML = ""
    const filmesTerror = filmes.filter((filme) => {
        return filme.genero === "terror"
    })
    filmesTerror.forEach((filme) => {
        divListaFilme.innerHTML += ` <li><b>${filme.titulo}</b> <br> ${filme.sinopse} <br> <i>${filme.genero}</i></li>`
    })
}

btnTerror.addEventListener("click", filtrarFilmesTerror)

const btnAcao = document.querySelector("#btn_acao")
function filtrarFilmesAcao() {
    const filmesAcao = filmes.filter((filme) => {
        return filme.genero === "acao"
    })
    filmesAcao.forEach((filme) => {
        divListaFilme.innerHTML += ` <li><b>${filme.titulo}</b> <br> ${filme.sinopse} <br> <i>${filme.genero}</i></li>`
    })
}

btnAcao.addEventListener("click", filtrarFilmesAcao)

const btnComedia = document.querySelector("#btn_comedia")
function filtrarFilmesComedia() {
    const filmesComedia = filmes.filter((filme) => {
        return filme.genero === "comedia"
    })
    filmesComedia.forEach((filme) => {
        divListaFilme.innerHTML += ` <li><b>${filme.titulo}</b> <br> ${filme.sinopse} <br> <i>${filme.genero}</i></li>`
    })
}

btnComedia.addEventListener("click", filtrarFilmesComedia)

const btnAventura = document.querySelector("#btn_aventura")
function filtrarFilmesAventura() {
    const filmesAventura = filmes.filter((filme) => {
        return filme.genero === "aventura"
    })
    filmesAventura.forEach((filme) => {
        divListaFilme.innerHTML += ` <li><b>${filme.titulo}</b> <br> ${filme.sinopse} <br> <i>${filme.genero}</i></li>`
    })
}

btnAventura.addEventListener("click", filtrarFilmesAventura)

const btnAnimacao = document.querySelector("#btn_animacao")
function filtrarFilmesAnimacao() {
    const filmesAnimacao = filmes.filter((filme) => {
        return filme.genero === "animacao"
    })
    filmesAnimacao.forEach((filme) => {
        divListaFilme.innerHTML += ` <li><b>${filme.titulo}</b> <br> ${filme.sinopse} <br> <i>${filme.genero}</i></li>`
    })
}

btnAnimacao.addEventListener("click", filtrarFilmesAnimacao)


