// ==========================================================================
// 1. GESTÃO DE DADOS COMPONENTIZADOS (Arrays de Objetos Globais)
// ==========================================================================

const dadosCarrossel = [
    { 
        titulo: "Hardware & Performance", 
        descricao: "Análises profundas de processadores, placas de vídeo de última geração e memórias para extrair a máxima taxa de quadros (FPS) do seu setup." 
    },
    { 
        titulo: "Sistemas & Otimização", 
        descricao: "Guias passo a passo para configurar o Windows e o Linux de forma a reduzir a latência, limpar ficheiros inúteis e maximizar o desempenho em jogos." 
    },
    { 
        titulo: "Modding & Periféricos", 
        descricao: "Análises honestas e completas sobre teclados mecânicos, mouses ultraleves, monitores de alta taxa de atualização e iluminação RGB sincronizada." 
    }
];

const dadosFAQ = [
    { 
        pergunta: "Qual é a real diferença entre SSD SATA e NVMe para jogos?", 
        resposta: "O SSD SATA está limitado a cerca de 550MB/s. Já o NVMe se conecta diretamente na placa-mãe via barramento PCIe, atingindo velocidades superiores a 3500MB/s. Nos jogos modernos, o NVMe reduz drasticamente as telas de carregamento (Loading Screens)." 
    },
    { 
        pergunta: "Como posso limpar o meu computador gamer em segurança?", 
        resposta: "Deslique-o totalmente da tomada. Utilize um pincel antiestático macio ou uma lata de ar comprimido para remover a poeira das ventoinhas e dissipadores. Nunca use panos convencionais (que geram estática) ou produtos líquidos diretamente nos circuitos." 
    },
    { 
        pergunta: "Quanta memória RAM é necessária para jogar atualmente?", 
        resposta: "Atualmente, 16GB de RAM é o padrão ideal para a grande maioria dos jogos modernos em simultâneo com aplicações secundárias como Discord ou navegadores. Para streaming ou edição pesada, 32GB passa a ser o recomendado." 
    }
];

const dadosPecas = [
    {
        nome: "Processador (CPU)",
        funcao: "É o 'cérebro' do computador. Ele processa todas as instruções, cálculos e dados necessários para rodar o sistema operacional, jogos e programas.",
        escolha: "Fique atento à quantidade de núcleos (cores) e threads para multitarefas, além do clock (GHz). Atualmente, processadores das linhas AMD Ryzen (série 5000 ou superior) e Intel Core (12ª geração ou superior) oferecem o melhor desempenho."
    },
    {
        nome: "Placa de Vídeo (GPU)",
        funcao: "Responsável por renderizar os gráficos que você vê na tela. É o componente mais importante para quem quer jogar ou trabalhar com edição de vídeo e renderização 3D.",
        escolha: "Verifique a quantidade e tipo de memória de vídeo (VRAM, ex: 8GB GDDR6 é o padrão recomendado hoje). Compare os benchmarks (testes de desempenho) em jogos. Placas NVIDIA RTX (série 40) e AMD Radeon (série 7000) lideram o mercado."
    },
    {
        nome: "Placa-Mãe (Motherboard)",
        funcao: "A 'espinha dorsal' do PC. Ela une e permite a comunicação de todos os componentes entre si (processador, memória, placa de vídeo, SSD).",
        escolha: "Garanta que o socket seja 100% compatível com o seu processador escolhido. Escolha chipsets que permitam futuros upgrades (como linhas B ou X para AMD, e B ou Z para Intel) e verifique a presença de slots de expansão como M.2 NVMe e PCIe 4.0/5.0."
    }
];

// ==========================================================================
// 2. INICIALIZAÇÃO DE COMPONENTES E RENDERING CONDICIONAL
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
    // Renderizadores Dinâmicos baseados na página atual
    if (document.getElementById("carousel-track")) {
        renderizarCarrossel();
        initCarrossel();
    }
    
    if (document.getElementById("faq-accordion")) {
        renderizarAccordion();
        initAccordion();
    }

    if (document.getElementById("pecas-dinamicas-container")) {
        renderizarPecas();
    }
    
    // Funcionalidades Globais e de Acessibilidade
    initAcessibilidadeFontes();
    initModoContraste();
    initScrollReveal();
});

function renderizarCarrossel() {
    const track = document.getElementById("carousel-track");
    track.innerHTML = dadosCarrossel.map(item => `
        <li class="carousel__slide">
            <div class="card">
                <h3>${item.titulo}</h3>
                <p>${item.descricao}</p>
            </div>
        </li>
    `).join('');
}

function renderizarAccordion() {
    const container = document.getElementById("faq-accordion");
    container.innerHTML = dadosFAQ.map((item, index) => `
        <div class="accordion__item">
            <button class="accordion__trigger" aria-expanded="false" aria-controls="panel-${index}" id="accordion-${index}">
                ${item.pergunta}
                <span class="accordion__icon" aria-hidden="true">+</span>
            </button>
            <div id="panel-${index}" class="accordion__panel" role="region" aria-labelledby="accordion-${index}">
                <p>${item.resposta}</p>
            </div>
        </div>
    `).join('');
}

function renderizarPecas() {
    const container = document.getElementById("pecas-dinamicas-container");
    container.innerHTML = dadosPecas.map((peca) => `
        <article class="pecas-card reveal active">
            <h2>${peca.nome}</h2>
            <p class="pecas-funcao"><strong>O que faz:</strong> ${peca.funcao}</p>
            <p class="pecas-escolha"><strong>Como saber qual é a melhor:</strong> ${peca.escolha}</p>
        </article>
    `).join('');
}

// ==========================================================================
// 3. LOGICA DO CARROSSEL SENSÍVEL A TOUCH/BOTÕES
// ==========================================================================

function initCarrossel() {
    const track = document.getElementById("carousel-track");
    const nextBtn = document.getElementById("next-btn");
    const prevBtn = document.getElementById("prev-btn");
    let currentIndex = 0;

    function moverParaSlide(index) {
        track.style.transform = `translateX(-${index * 100}%)`;
        currentIndex = index;
    }

    nextBtn.addEventListener("click", () => {
        let index = currentIndex + 1 >= dadosCarrossel.length ? 0 : currentIndex + 1;
        moverParaSlide(index);
    });

    prevBtn.addEventListener("click", () => {
        let index = currentIndex - 1 < 0 ? dadosCarrossel.length - 1 : currentIndex - 1;
        moverParaSlide(index);
    });
}

// ==========================================================================
// 4. LÓGICA DO ACORDEÃO (EXPANDABLES COM ATRIBUTOS ARIA)
// ==========================================================================

function initAccordion() {
    const triggers = document.querySelectorAll(".accordion__trigger");

    triggers.forEach(trigger => {
        trigger.addEventListener("click", () => {
            const isExpanded = trigger.getAttribute("aria-expanded") === "true";
            const panel = trigger.nextElementSibling;
            const icon = trigger.querySelector(".accordion__icon");

            triggers.forEach(t => {
                t.setAttribute("aria-expanded", "false");
                t.nextElementSibling.style.maxHeight = null;
                const innerIcon = t.querySelector(".accordion__icon");
                if (innerIcon) innerIcon.textContent = "+";
            });

            if (!isExpanded) {
                trigger.setAttribute("aria-expanded", "true");
                panel.style.maxHeight = panel.scrollHeight + "px";
                if (icon) icon.textContent = "−";
            }
        });
    });
}

// ==========================================================================
// 5. ACESSIBILIDADE GLOBAL (Aumento Relativo de Fontes & Alto Contraste)
// ==========================================================================

function initAcessibilidadeFontes() {
    let tamanhoAtual = 100;
    const htmlElement = document.documentElement;
    const btnAumentar = document.getElementById("btn-aumentar-fonte");
    const btnDiminuir = document.getElementById("btn-diminuir-fonte");

    if (btnAumentar && btnDiminuir) {
        btnAumentar.addEventListener("click", () => {
            if (tamanhoAtual < 140) {
                tamanhoAtual += 10;
                htmlElement.style.setProperty('--font-base', `${tamanhoAtual}%`);
            }
        });

        btnDiminuir.addEventListener("click", () => {
            if (tamanhoAtual > 80) {
                tamanhoAtual -= 10;
                htmlElement.style.setProperty('--font-base', `${tamanhoAtual}%`);
            }
        });
    }
}

function initModoContraste() {
    const btnContraste = document.getElementById("btn-contraste");
    if (!btnContraste) return;

    btnContraste.addEventListener("click", () => {
        document.body.classList.toggle("high-contrast");
        const ativo = document.body.classList.contains("high-contrast");
        btnContraste.setAttribute("aria-pressed", ativo ? "true" : "false");
    });
}

// ==========================================================================
// 6. SCROLL REVEAL (Intersection Observer API para Animações Suaves)
// ==========================================================================

function initScrollReveal() {
    const elementosParaRevelar = document.querySelectorAll(".reveal");

    const observerOptions = {
        root: null,
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    elementosParaRevelar.forEach(el => observer.observe(el));
}