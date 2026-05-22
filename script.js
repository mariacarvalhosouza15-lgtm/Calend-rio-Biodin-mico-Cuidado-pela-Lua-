// Dados do Calendário Agrícola Lunar
const dadosLunares = {
    nova: {
        titulo: "Lua Nova",
        status: "Força no Solo e Raízes",
        descricao: "Nesta fase, a seiva das plantas se concentra nos sistemas radiculares (raízes) e o crescimento aéreo desacelera. É o momento perfeito para preparar a terra com compostagem orgânica e focar no que cresce abaixo do solo.",
        tarefas: [
            "Plantar tubérculos e raízes (cenoura, batata, beterraba, rabanete).",
            "Fazer o controle de pragas e remoção de plantas espontâneas (o crescimento delas é mais lento agora).",
            "Evitar podas drásticas, pois as plantas cicatrizam mais devagar nesta fase."
        ]
    },
    crescente: {
        titulo: "Lua Crescente",
        status: "Força no Caule e Folhas",
        descricao: "A seiva começa a subir em direção às folhas e ao caule. A força gravitacional estimula um crescimento vegetativo rápido acima do solo. Excelente período para o desenvolvimento geral da lavoura.",
        tarefas: [
            "Plantar cereais e hortaliças de folhas (alface, couve, espinafre, milho, arroz).",
            "É a melhor época para realizar enxertias em árvores frutíferas.",
            "Ideal para fazer adubação verde e irrigação ritmada, aproveitando a absorção acelerada."
        ]
    },
    cheia: {
        titulo: "Lua Cheia",
        status: "Força Máxima em Frutos e Flores",
        descricao: "A seiva atinge seu ápice nas extremidades superiores das plantas (frutos e flores). Há maior luminosidade natural à noite, estimulando a seiva a subir. Fase de máxima energia biológica.",
        tarefas: [
            "Colher frutas e hortaliças de fruto (tomate, pimentão, maçã, morango) – eles ficam mais suculentos e saborosos.",
            "Momento ideal para o plantio de flores e plantas ornamentais.",
            "Evite podar, pois a perda de seiva nas extremidades superiores é muito alta nesta fase."
        ]
    },
    minguante: {
        titulo: "Lua Minguante",
        status: "Repouso e Fortalecimento",
        descricao: "A energia e a seiva começam a descer novamente. O crescimento acima do solo desacelera consideravelmente. A planta entra em um período de descanso, ideal para manutenções estruturais.",
        tarefas: [
            "Fazer podas de galhos, ramos e limpeza de árvores frutíferas (estimula a brotação futura).",
            "Colher grãos e sementes destinados ao armazenamento (duram muito mais tempo sem caruncho ou mofo).",
            "Aplicar defensivos naturais e biofertilizantes diretamente no solo."
        ]
    }
};

// Seleção de elementos do DOM
const botoesLua = document.querySelectorAll('.lua-btn');
const tituloFase = document.getElementById('fase-titulo');
const statusFase = document.getElementById('fase-status');
const descricaoFase = document.getElementById('fase-descricao');
const listaFazer = document.getElementById('fase-fazer');
const painelInfo = document.getElementById('info-painel');

// Função para atualizar as informações do painel
function atualizarCalendario(fase) {
    const dados = dadosLunares[fase];
    
    // Atualiza os textos
    tituloFase.textContent = dados.titulo;
    statusFase.textContent = dados.status;
    descricaoFase.textContent = dados.descricao;
    
    // Limpa a lista antiga e insere as novas tarefas
    listaFazer.innerHTML = '';
    dados.tarefas.forEach(tarefa => {
        const li = document.createElement('li');
        li.textContent = tarefa;
        listaFazer.appendChild(li);
    });

    // Pequeno efeito visual de transição ao mudar de aba
    painelInfo.style.animation = 'none';
    painelInfo.offsetHeight; /* truque para reiniciar a animação CSS */
    painelInfo.style.animation = 'fadeIn 0.5s ease-in-out';
}

// Event Listener para os botões
botoesLua.forEach(botao => {
    botao.addEventListener('click', () => {
        // Remove a classe 'active' de todos os botões
        botoesLua.forEach(btn => btn.classList.remove('active'));
        
        // Adiciona a classe 'active' ao botão clicado
        botao.classList.add('active');
        
        // Pega o atributo data-fase e atualiza o painel
        const faseSelecionada = botao.getAttribute('data-fase');
        atualizarCalendario(faseSelecionada);
    });
});