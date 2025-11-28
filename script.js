const membrosFamilia = [
    {
        nome: "Cintia Fritsch Sandoval",
        papel: "Mãe",
        descricao: "A pessoa mais carinhosa e dedicada do mundo. Sempre com um sorriso no rosto e um abraço quentinho."
    },
    {
        nome: "Edgar Sandoval",
        papel: "Pai",
        descricao: "Nosso herói e exemplo de força. Trabalha duro para cuidar de todos nós com muito amor."
    },
    {
        nome: "Antonio Fritsch Sandoval",
        papel: "Irmão",
        descricao: "Meu irmão do meio. Juntos compartilhamos risadas e aventuras incríveis."
    },
    {
        nome: "Joao Guilherme Fritsch Sandoval",
        papel: "irmão",
        descricao: "Meu irmão mais novo, Muito incrivel e especial."
    },
    {
        nome: "Pedro Fritsch Smaniotto",
        papel: "irmão",
        descricao: "sou o mais velho entre todos."
    }
];

const memorias = [
    {
        titulo: "Viagem para a praia",
        categoria: "viagens",
        descricao: "Foi incrível! Passamos uma semana na praia, construindo castelos de areia e vendo o pôr do sol juntos."
    },
    {
        titulo: "Aniversário do Joazinho",
        categoria: "festas",
        descricao: "Celebramos os 5 anos de vida do meu irmaozinho, com muitas artes e bagunças."
    },
    {
        titulo: "Nossa Sonhada Casa",
        categoria: "conquistas",
        descricao: "Momento de muito orgulho! Um sonho que a gente almejava muito."
    }
];

const mensagens = [];

// TEMA 2: OBJETOS - Cada membro, memória e mensagem é um objeto
let categoriaAtiva = "todas";

// Função para exibir membros da família
function exibirMembros() {
    const listaMembros = document.getElementById("listaMembros");
    listaMembros.innerHTML = "";

    for (let i = 0; i < membrosFamilia.length; i++) {
        const membro = membrosFamilia[i];
        const membroCard = document.createElement("div");
        membroCard.classList.add("membro-card");
        membroCard.innerHTML = `
            <h4>${membro.nome}</h4>
            <div class="papel">${membro.papel}</div>
            <p>${membro.descricao}</p>
        `;
        listaMembros.appendChild(membroCard);
    }
}

// Função para adicionar novo membro
function adicionarMembro(event) {
    event.preventDefault();

    const novoMembro = {
        nome: document.getElementById("nomeMembro").value,
        papel: document.getElementById("papelMembro").value,
        descricao: document.getElementById("descricaoMembro").value
    };

    membrosFamilia.push(novoMembro);
    exibirMembros();

    document.getElementById("formMembro").reset();
    alert("Membro adicionado com sucesso! ❤️");
}

// Função para exibir memórias
function exibirMemorias() {
    const galeriaMemoria = document.getElementById("galeriaMemoria");
    galeriaMemoria.innerHTML = "";

    for (let i = 0; i < memorias.length; i++) {
        const memoria = memorias[i];

        if (categoriaAtiva === "todas" || memoria.categoria === categoriaAtiva) {
            const memoriaCard = document.createElement("div");
            memoriaCard.classList.add("memoria-card");
            memoriaCard.innerHTML = `
                <h4>${memoria.titulo}</h4>
                <span class="categoria">${memoria.categoria}</span>
                <p>${memoria.descricao}</p>
            `;
            galeriaMemoria.appendChild(memoriaCard);
        }
    }
}

// Função para filtrar memórias
function filtrarMemorias(categoria) {
    categoriaAtiva = categoria;
    
    const botoesFiltro = document.querySelectorAll(".btn-filtro");
    for (let i = 0; i < botoesFiltro.length; i++) {
        botoesFiltro[i].classList.remove("ativo");
    }

    event.target.classList.add("ativo");
    exibirMemorias();
}

// Função para adicionar nova memória
function adicionarMemoria(event) {
    event.preventDefault();

    const novaMemoria = {
        titulo: document.getElementById("tituloMemoria").value,
        categoria: document.getElementById("categoriaMemoria").value,
        descricao: document.getElementById("descricaoMemoria").value
    };

    memorias.push(novaMemoria);
    exibirMemorias();

    document.getElementById("formMemoria").reset();
    alert("Memória adicionada com sucesso! 📸");
}

// Função para exibir mensagens
function exibirMensagens() {
    const listaMensagens = document.getElementById("listaMensagens");
    listaMensagens.innerHTML = "";

    if (mensagens.length === 0) {
        listaMensagens.innerHTML = "<p>Seja o primeiro a deixar uma mensagem! 💬</p>";
        return;
    }

    for (let i = 0; i < mensagens.length; i++) {
        const msg = mensagens[i];
        const mensagemCard = document.createElement("div");
        mensagemCard.classList.add("mensagem-card");
        mensagemCard.innerHTML = `
            <div class="autor">${msg.autor}</div>
            <p>${msg.texto}</p>
            <div class="data">${msg.data}</div>
        `;
        listaMensagens.appendChild(mensagemCard);
    }
}

// Função para adicionar nova mensagem
function adicionarMensagem(event) {
    event.preventDefault();

    const dataAtual = new Date();
    const dataFormatada = dataAtual.toLocaleDateString("pt-BR") + " às " + 
                          dataAtual.toLocaleTimeString("pt-BR", {hour: "2-digit", minute: "2-digit"});

    const novaMensagem = {
        autor: document.getElementById("autorMensagem").value,
        texto: document.getElementById("textoMensagem").value,
        data: dataFormatada
    };

    mensagens.push(novaMensagem);
    exibirMensagens();

    document.getElementById("formMensagem").reset();
    alert("Mensagem enviada com sucesso! 💙");
}

// Inicializar página
exibirMembros();
exibirMemorias();
exibirMensagens();

// Eventos
document.getElementById("formMembro").addEventListener("submit", adicionarMembro);
document.getElementById("formMemoria").addEventListener("submit", adicionarMemoria);
document.getElementById("formMensagem").addEventListener("submit", adicionarMensagem);

const botoesFiltro = document.querySelectorAll(".btn-filtro");
for (let i = 0; i < botoesFiltro.length; i++) {
    botoesFiltro[i].addEventListener("click", function() {
        filtrarMemorias(this.getAttribute("data-categoria"));
    });
}

// TEMAS ESCOLHIDOS:
// 1. VETOR (ARRAY) - Usado nos arrays "membrosFamilia", "memorias" e "mensagens" para armazenar dados
// 2. OBJETOS - Cada membro, m