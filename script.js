
/* ==========================================
   BE SMART — SCRIPT PRINCIPAL
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* ==========================================
       MENU DE NAVEGAÇÃO
    ========================================== */

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navMenu.classList.toggle("show");
            menuToggle.setAttribute("aria-expanded", isOpen);

        });

        navMenu.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", function () {

                navMenu.classList.remove("show");
                menuToggle.setAttribute("aria-expanded", "false");

                const activeLink = navMenu.querySelector("a.active");

                if (activeLink) {
                    activeLink.classList.remove("active");
                }

                link.classList.add("active");

            });

        });

        window.addEventListener("resize", function () {

            if (window.innerWidth > 760) {
                navMenu.classList.remove("show");
                menuToggle.setAttribute("aria-expanded", "false");
            }

        });

    }


/* ==========================================
   BE SMART — CARROSSEL 3D DA EQUIPA
   Transição refinada
========================================== */

const teamStage = document.getElementById("teamStage");

if (teamStage) {

    const cards = Array.from(
        teamStage.querySelectorAll(".team-card")
    );

    if (cards.length === 4) {

        let currentIndex = 0;

        function updatePositions() {

            cards.forEach((card, index) => {

                const position =
                    (index - currentIndex + cards.length) % cards.length;

                card.classList.remove(
                    "position-1",
                    "position-2",
                    "position-3",
                    "position-4"
                );

                card.classList.add(`position-${position + 1}`);

            });

        }

        // Posicionamento inicial
        updatePositions();

        // Rotação automática
        setInterval(() => {

            currentIndex = (currentIndex + 1) % cards.length;

            updatePositions();

        }, 3200);

    }

}



    /* ==========================================
       EFEITOS VISUAIS — REVEAL E PROGRESSO
       CONTAGEM ANIMADA DAS ESTATÍSTICAS
    ========================================== */

    const progressBar = document.createElement("div");

    progressBar.className = "scroll-progress";
    progressBar.setAttribute("aria-hidden", "true");

    document.body.appendChild(progressBar);


    function updateScrollProgress() {

        const scrollableHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const progress = scrollableHeight > 0
            ? (window.scrollY / scrollableHeight) * 100
            : 0;

        progressBar.style.width = `${Math.min(progress, 100)}%`;

    }


    updateScrollProgress();

    window.addEventListener("scroll", updateScrollProgress, {
        passive: true
    });

    window.addEventListener("resize", updateScrollProgress);


    /* ==========================================
       ELEMENTOS PARA REVEAL
    ========================================== */

    const revealSelectors = [
        ".stats-section",
        ".about-header",
        ".about-introduction",
        ".about-pillar",
        ".section-header",
        ".service-card",
        ".team-heading",
        ".contact-label",
        ".contact-container > h2",
        ".contact-container > h3",
        ".contact-container > p",
        ".contact-project-btn",
        ".contact-bottom > div",
        ".package-card",
        ".package-note"
    ];


    /* ==========================================
       CONTAGEM ANIMADA DAS ESTATÍSTICAS
    ========================================== */

    function animateCounter(counter) {

        if (counter.dataset.counted === "true") return;

        const target = Number(counter.dataset.count);

        if (!Number.isFinite(target)) return;

        counter.dataset.counted = "true";

        const duration = 2000;
        const startTime = performance.now();


        function updateCounter(currentTime) {

            const progress = Math.min(
                (currentTime - startTime) / duration,
                1
            );

            const easeOut = 1 - Math.pow(1 - progress, 3);

            counter.textContent = Math.floor(target * easeOut);

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }

        }

        requestAnimationFrame(updateCounter);

    }


    function startStatsCounters(section) {

        const counters = section.querySelectorAll("[data-count]");

        counters.forEach(counter => {
            animateCounter(counter);
        });

    }


    /* ==========================================
       OBSERVADOR DE ELEMENTOS
    ========================================== */

    const revealObserver = "IntersectionObserver" in window

        ? new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                const element = entry.target;

                element.classList.add("is-visible");

                if (element.matches(".stats-section")) {
                    startStatsCounters(element);
                }

                observer.unobserve(element);

            });

        }, {

            threshold: 0.12,
            rootMargin: "0px 0px -35px 0px"

        })

        : null;


    /* ==========================================
       PREPARAR ELEMENTOS PARA REVEAL
    ========================================== */

    function prepareReveal(root = document) {

        revealSelectors.forEach(selector => {

            const elements = [];

            if (root.matches && root.matches(selector)) {
                elements.push(root);
            }

            if (root.querySelectorAll) {
                elements.push(...root.querySelectorAll(selector));
            }

            elements.forEach((element, index) => {

                if (element.dataset.revealReady) return;

                element.dataset.revealReady = "true";
                element.setAttribute("data-reveal", "");

                if (
                    element.classList.contains("about-pillar") ||
                    element.classList.contains("service-card")
                ) {

                    element.setAttribute(
                        "data-reveal-delay",
                        String((index % 3) + 1)
                    );

                }

                if (revealObserver) {

                    revealObserver.observe(element);

                } else {

                    element.classList.add("is-visible");

                    if (element.matches(".stats-section")) {
                        startStatsCounters(element);
                    }

                }

            });

        });

    }


    prepareReveal();


    /* ==========================================
       OBSERVAR ELEMENTOS DINÂMICOS
       SISTEMA DE PACOTES
    ========================================== */

    const revealMutationObserver = new MutationObserver(mutations => {

        mutations.forEach(mutation => {

            mutation.addedNodes.forEach(node => {

                if (node.nodeType === 1) {
                    prepareReveal(node);
                }

            });

        });

    });


    revealMutationObserver.observe(document.body, {
        childList: true,
        subtree: true
    });


    /* ==========================================
       SISTEMA DE PACOTES — BE SMART
    ========================================== */

    const packagesGrid = document.getElementById("packagesGrid");

    if (!packagesGrid) return;


    const params = new URLSearchParams(window.location.search);
    const service = params.get("servico");

    const title = document.getElementById("packagesTitle");
    const description = document.getElementById("packagesDescription");


    /* ==========================================
       CATEGORIAS DE SERVIÇOS
    ========================================== */

    const categories = {

        websites: {
            title: 'DESENVOLVIMENTO <span>WEB</span>',
            description: 'Escolha a solução digital adequada às necessidades do seu negócio.'
        },

        branding: {
            title: 'BRANDING & <span>IDENTIDADE</span>',
            description: 'Soluções de identidade visual e posicionamento de marca.'
        },

        marketing: {
            title: 'MARKETING <span>DIGITAL</span>',
            description: 'Pacotes de comunicação e gestão da presença digital.'
        },

        design: {
            title: 'DESIGN <span>GRÁFICO</span>',
            description: 'Conheça as nossas soluções de comunicação gráfica.'
        },

        trafego: {
            title: 'TRÁFEGO <span>PAGO</span>',
            description: 'Soluções de publicidade digital orientadas para resultados.'
        },

        solucoes: {
            title: 'SOLUÇÕES <span>DIGITAIS</span>',
            description: 'Desenvolvemos soluções digitais personalizadas para optimizar processos, organizar operações e responder às necessidades específicas de cada empresa.'
        }

    };


    /* ==========================================
       VERIFICAR CATEGORIA
    ========================================== */

    if (!categories[service]) {

        if (title) {
            title.innerHTML = 'OS NOSSOS <span>SERVIÇOS</span>';
        }

        if (description) {
            description.textContent =
                'Seleccione um serviço na página principal para conhecer os respectivos pacotes.';
        }

        packagesGrid.innerHTML = `
            <div class="package-empty">

                <h2>ESCOLHA UM SERVIÇO</h2>

                <a href="index.html#servicos">
                    VER SERVIÇOS →
                </a>

            </div>
        `;

        return;

    }


    /* ==========================================
       ACTUALIZAR TÍTULO E DESCRIÇÃO
    ========================================== */

    if (title) {
        title.innerHTML = categories[service].title;
    }

    if (description) {
        description.textContent = categories[service].description;
    }


    /* ==========================================
       PACOTES DE DESENVOLVIMENTO WEB
    ========================================== */

    const websitePackages = [

        {
            name: "WEB STARTER",
            oldPrice: "199.999 Kz",
            price: "149,999 Kz",
            description: "Para profissionais e pequenos negócios.",
            idealFor: "Fotógrafos, cabeleireiros, barbeiros, maquilhadoras, consultores independentes e pequenos prestadores de serviços.",
            features: [
                "Website One Page",
                "Até 5 secções",
                "Design personalizado",
                "Responsividade",
                "WhatsApp e formulário",
                "Integração com redes sociais",
                "Certificado SSL",
                "Domínio e alojamento por 12 meses"
            ],
            ideal: "Ideal para começar a presença online."
        },

        {
            name: "WEB BUSINESS",
            oldPrice: "299.999 Kz",
            price: "249,999 Kz",
            description: "Para empresas que pretendem apresentar serviços e conquistar clientes.",
            idealFor: "Clínicas dentárias, salões de beleza, restaurantes, escritórios de contabilidade, escolas e empresas de prestação de serviços.",
            features: [
                "Até 5 páginas",
                "Design personalizado",
                "Formulários de contacto",
                "Integração com WhatsApp",
                "Integração com redes sociais",
                "SEO básico",
                "Domínio e alojamento por 12 meses",
                "Publicação online"
            ],
            ideal: "Ideal para apresentar serviços e captar novos clientes."
        },

        {
            name: "WEB CORPORATE",
            oldPrice: "449.999 Kz",
            price: "399,999 Kz",
            description: "Para empresas e instituições que necessitam de uma presença digital mais completa.",
            idealFor: "Construtoras, imobiliárias, instituições de ensino, empresas de consultoria, hotéis e grandes organizações.",
            features: [
                "Até 10 páginas",
                "Design personalizado",
                "Estrutura institucional",
                "Funcionalidades adicionais",
                "Formulários avançados",
                "Integração com WhatsApp e redes sociais",
                "SEO básico",
                "Domínio e alojamento por 12 meses"
            ],
            ideal: "Ideal para fortalecer a apresentação institucional da empresa."
        },

        {
            name: "WEB COMMERCE",
            oldPrice: "599.999 Kz",
            price: "549,999 Kz",
            description: "Para negócios que pretendem comercializar produtos através da Internet.",
            idealFor: "Lojas de roupa, lojas de electrónicos, perfumarias, lojas de cosméticos, supermercados e lojas de acessórios.",
            features: [
                "Loja virtual",
                "Catálogo de produtos",
                "Carrinho de compras",
                "Gestão de produtos",
                "Integração de meios de contacto",
                "Design responsivo",
                "SEO básico",
                "Domínio e alojamento por 12 meses"
            ],
            ideal: "Ideal para apresentar produtos e realizar vendas online."
        }

    ];


    /* ==========================================
       SERVIÇOS DE BRANDING E IDENTIDADE VISUAL
    ========================================== */

    const brandingPackages = [

        {
            name: "LOGÓTIPO PROFISSIONAL",
            oldPrice: "95.000 Kz",
            price: "14.999 Kz",
            description: "Criação de um logótipo para representar visualmente a identidade da marca.",
            category: "CRIAÇÃO DE MARCA"
        },

        {
            name: "IDENTIDADE VISUAL COMPLETA",
            oldPrice: ".000 Kz",
            price: "64.999 Kz",
            description: "Desenvolvimento da identidade visual da marca, de acordo com o seu posicionamento.",
            category: "IDENTIDADE DE MARCA"
        },

        {
            name: "MANUAL DE IDENTIDADE VISUAL",
            oldPrice: "120.000 Kz",
            price: "29.999 Kz",
            description: "Desenvolvimento de um manual com orientações para a utilização consistente da identidade visual.",
            category: "PADRONIZAÇÃO DA MARCA"
        },

        {
            name: "REBRANDING",
            oldPrice: "200.000 Kz",
            price: "49.999 Kz",
            description: "Actualização e renovação da identidade visual de uma marca já existente.",
            category: "RENOVAÇÃO DE MARCA"
        }

    ];


    /* ==========================================
       PACOTES DE MARKETING DIGITAL
    ========================================== */

    const marketingPackages = [

        {
            name: "GESTÃO DE PRESENÇA DIGITAL",
            price: "110.000 Kz",
            period: "Por mês",
            description: "Para marcas que pretendem construir uma presença regular e profissional nas redes sociais.",
            features: [
                "8 vídeos por mês (2 por semana)",
                "2 sessões de captação por mês, até 2 horas cada",
                "Edição profissional dos vídeos",
                "Planeamento mensal de conteúdos",
                "Legendas e chamadas à acção",
                "Agendamento das publicações",
                "Gestão básica de 1 rede social",
                "Relatório mensal simplificado"
            ]
        },

        {
            name: "GESTÃO DIGITAL PROFISSIONAL",
            price: "160.000 Kz",
            period: "Por mês",
            description: "Para marcas que procuram uma comunicação consistente, organizada e com acompanhamento.",
            features: [
                "12 vídeos por mês (3 por semana)",
                "4 sessões de captação por mês, até 2 horas cada",
                "Edição profissional dos vídeos",
                "Planeamento estratégico mensal",
                "Calendário editorial",
                "Legendas e chamadas à acção",
                "Gestão básica de 2 redes sociais",
                "Stories de apoio às publicações",
                "Agendamento e relatório mensal"
            ]
        },

        {
            name: "GESTÃO DIGITAL PREMIUM",
            price: "220.000 Kz",
            period: "Por mês",
            description: "Para marcas que desejam maior frequência de conteúdos e uma presença digital mais dinâmica.",
            features: [
                "16 vídeos por mês (4 por semana)",
                "4 sessões de captação por mês, até 3 horas cada",
                "Edição profissional dos vídeos",
                "Planeamento estratégico e calendário editorial",
                "Legendas e conteúdos comerciais",
                "Gestão de 2 redes sociais",
                "Stories frequentes",
                "Campanhas temáticas e promocionais",
                "Relatório mensal detalhado"
            ]
        }

    ];


    /* ==========================================
       SERVIÇOS DE DESIGN GRÁFICO
    ========================================== */

    const designPackages = [

        {
            name: "DESIGN START",
            oldPrice: "45.000 Kz",
            price: "35.000 Kz",
            description: "Para pequenos negócios que precisam de materiais gráficos para divulgação.",
            features: [
                "3 peças gráficas à escolha",
                "Flyers ou cartazes",
                "Design personalizado",
                "Até 2 revisões"
            ]
        },

        {
            name: "DESIGN BUSINESS",
            oldPrice: "85.000 Kz",
            price: "65.000 Kz",
            description: "Para empresas que procuram uma comunicação visual mais consistente.",
            features: [
                "6 peças gráficas à escolha",
                "Flyers e cartazes",
                "Banners publicitários",
                "Cartões de visita",
                "Até 2 revisões"
            ]
        },

        {
            name: "DESIGN CORPORATE",
            oldPrice: "150.000 Kz",
            price: "120.000 Kz",
            description: "Para empresas e instituições que necessitam de materiais de comunicação profissional.",
            features: [
                "10 peças gráficas",
                "Apresentação corporativa",
                "Materiais institucionais",
                "Catálogo ou brochura até 8 páginas",
                "Até 3 revisões"
            ]
        },

        {
            name: "DESIGN PREMIUM",
            oldPrice: "220.000 Kz",
            price: "180.000 Kz",
            description: "Para marcas que precisam de uma solução gráfica mais abrangente.",
            features: [
                "15 peças gráficas",
                "Catálogo ou brochura até 12 páginas",
                "Apresentação corporativa",
                "Materiais publicitários",
                "Materiais comerciais",
                "Até 3 revisões"
            ]
        }

    ];


    /* ==========================================
       SOLUÇÕES DIGITAIS PERSONALIZADAS
    ========================================== */

    const solucoesPackages = [

        {
            name: "SISTEMAS DE GESTÃO EMPRESARIAL",
            description: "Ferramentas digitais para organizar, acompanhar e controlar as operações e actividades de uma empresa.",
            category: "GESTÃO EMPRESARIAL"
        },

        {
            name: "SISTEMAS DE GESTÃO DE CLIENTES (CRM)",
            description: "Soluções para registar clientes, organizar contactos, acompanhar oportunidades e gerir relacionamentos comerciais.",
            category: "GESTÃO DE CLIENTES"
        },

        {
            name: "PLATAFORMAS DIGITAIS PERSONALIZADAS",
            description: "Desenvolvimento de plataformas digitais adaptadas aos objectivos, funcionalidades e modelo de negócio de cada empresa.",
            category: "DESENVOLVIMENTO DE PLATAFORMAS"
        },

        {
            name: "AUTOMATIZAÇÃO DE PROCESSOS",
            description: "Soluções que automatizam tarefas e procedimentos, reduzem actividades manuais e melhoram a eficiência operacional.",
            category: "AUTOMATIZAÇÃO"
        },

        {
            name: "SISTEMAS DE MARCAÇÃO E RESERVAS",
            description: "Ferramentas para gerir consultas, agendamentos, horários e reservas de forma organizada.",
            category: "AGENDAMENTOS E RESERVAS"
        },

        {
            name: "SISTEMAS DE GESTÃO DE STOCK",
            description: "Soluções para controlar produtos, entradas, saídas e inventário, facilitando a gestão do stock.",
            category: "CONTROLO DE STOCK"
        },

        {
            name: "SISTEMAS DE GESTÃO ESCOLAR",
            description: "Plataformas para organizar informações de alunos, professores, matrículas e actividades escolares.",
            category: "GESTÃO ESCOLAR"
        },

        {
            name: "OUTRAS SOLUÇÕES PERSONALIZADAS",
            description: "Desenvolvimento de ferramentas e soluções digitais específicas, de acordo com as necessidades de cada negócio.",
            category: "PROJECTOS PERSONALIZADOS"
        }

    ];


    /* ==========================================
       APRESENTAR PACOTES DE WEBSITES
    ========================================== */

    if (service === "websites") {

        packagesGrid.innerHTML = websitePackages.map(pkg => {

            const features = pkg.features.map(feature => {
                return `<li>${feature}</li>`;
            }).join("");

            const message = encodeURIComponent(
                `Olá, BE SMART! Tenho interesse no pacote ${pkg.name}, pelo preço de ${pkg.price}. Gostaria de obter mais informações.`
            );

            return `
                <article class="package-card">

                    <span class="package-category">
                        DESENVOLVIMENTO WEB
                    </span>

                    <h2>${pkg.name}</h2>

                    <div class="package-pricing">

                        <span class="package-old-price">
                            ${pkg.oldPrice}
                        </span>

                        <div class="package-price">
                            ${pkg.price}
                        </div>

                    </div>

                    <p class="package-description">
                        ${pkg.description}
                    </p>

                    <div class="package-ideal">

                        <strong>IDEAL PARA:</strong>

                        <p>${pkg.idealFor}</p>

                    </div>

                    <div class="package-divider"></div>

                    <h3>O QUE ESTÁ INCLUÍDO</h3>

                    <ul>
                        ${features}
                    </ul>

                    <p class="package-ideal">
                        ${pkg.ideal}
                    </p>

                    <a
                        href="https://wa.me/244958057984?text=${message}"
                        class="package-btn"
                        target="_blank"
                        rel="noopener noreferrer">

                        SOLICITAR PACOTE →

                    </a>

                </article>
            `;

        }).join("");

    }


    /* ==========================================
       APRESENTAR SERVIÇOS DE BRANDING
    ========================================== */

    else if (service === "branding") {

        packagesGrid.innerHTML = brandingPackages.map(pkg => {

            const message = encodeURIComponent(
                `Olá, BE SMART! Tenho interesse no serviço ${pkg.name}, pelo preço de ${pkg.price}. Gostaria de obter mais informações.`
            );

            return `
                <article class="package-card">

                    <span class="package-category">
                        ${pkg.category}
                    </span>

                    <h2>${pkg.name}</h2>

                    <div class="package-pricing">

                        <div class="package-price">
                            ${pkg.price}
                        </div>

                    </div>

                    <p class="package-description">
                        ${pkg.description}
                    </p>

                    <div class="package-divider"></div>

                    <a
                        href="https://wa.me/244958057984?text=${message}"
                        class="package-btn"
                        target="_blank"
                        rel="noopener noreferrer">

                        SOLICITAR SERVIÇO →

                    </a>

                </article>
            `;

        }).join("");

    }


    /* ==========================================
       APRESENTAR PACOTES DE MARKETING DIGITAL
    ========================================== */

    else if (service === "marketing") {

        packagesGrid.innerHTML = marketingPackages.map(pkg => {

            const features = pkg.features.map(feature => {
                return `<li>${feature}</li>`;
            }).join("");

            const message = encodeURIComponent(
                `Olá, BE SMART! Tenho interesse no pacote ${pkg.name}, pelo preço de ${pkg.price}. Gostaria de obter mais informações.`
            );

            return `
                <article class="package-card">

                    <span class="package-category">
                        MARKETING DIGITAL
                    </span>

                    <h2>${pkg.name}</h2>

                    <div class="package-pricing">

                        <div class="package-price">
                            ${pkg.price}
                        </div>

                        <span class="package-period">
                            ${pkg.period}
                        </span>

                    </div>

                    <p class="package-description">
                        ${pkg.description}
                    </p>

                    <div class="package-divider"></div>

                    <h3>O QUE ESTÁ INCLUÍDO</h3>

                    <ul>
                        ${features}
                    </ul>

                    <a
                        href="https://wa.me/244958057984?text=${message}"
                        class="package-btn"
                        target="_blank"
                        rel="noopener noreferrer">

                        SOLICITAR PACOTE →

                    </a>

                </article>
            `;

        }).join("");

    }


    /* ==========================================
       APRESENTAR PACOTES DE DESIGN GRÁFICO
    ========================================== */

    else if (service === "design") {

        packagesGrid.innerHTML = designPackages.map(pkg => {

            const features = pkg.features.map(feature => {
                return `<li>${feature}</li>`;
            }).join("");

            const message = encodeURIComponent(
                `Olá, BE SMART! Tenho interesse no pacote ${pkg.name}, pelo preço de ${pkg.price}. Gostaria de obter mais informações.`
            );

            return `
                <article class="package-card">

                    <span class="package-category">
                        DESIGN GRÁFICO
                    </span>

                    <h2>${pkg.name}</h2>

                    <div class="package-pricing">

                        ${pkg.oldPrice ? `<span class="package-old-price">${pkg.oldPrice}</span>` : ""}

                        <div class="package-price">
                            ${pkg.price}
                        </div>

                    </div>

                    <p class="package-description">
                        ${pkg.description}
                    </p>

                    <div class="package-divider"></div>

                    <h3>O QUE ESTÁ INCLUÍDO</h3>

                    <ul>
                        ${features}
                    </ul>

                    <a
                        href="https://wa.me/244958057984?text=${message}"
                        class="package-btn"
                        target="_blank"
                        rel="noopener noreferrer">

                        SOLICITAR PACOTE →

                    </a>

                </article>
            `;

        }).join("");

        packagesGrid.insertAdjacentHTML("beforeend", `
            <p class="package-note">
                <strong>OBS.:</strong> Os serviços de Design Gráfico também podem ser contratados separadamente, de acordo com as necessidades de cada cliente.
            </p>
        `);

    }


    /* ==========================================
       APRESENTAR SOLUÇÕES DIGITAIS
    ========================================== */

    else if (service === "solucoes") {

        packagesGrid.innerHTML = solucoesPackages.map(pkg => {

            const message = encodeURIComponent(
                `Olá, BE SMART! Tenho interesse no serviço ${pkg.name}. Gostaria de apresentar as necessidades do meu projecto e solicitar um orçamento personalizado.`
            );

            return `
                <article class="package-card">

                    <span class="package-category">
                        ${pkg.category}
                    </span>

                    <h2>${pkg.name}</h2>

                    <div class="package-pricing">

                        <div class="package-price">
                            SOB CONSULTA
                        </div>

                    </div>

                    <p class="package-description">
                        ${pkg.description}
                    </p>

                    <div class="package-divider"></div>

                    <a
                        href="https://wa.me/244958057984?text=${message}"
                        class="package-btn"
                        target="_blank"
                        rel="noopener noreferrer">

                        SOLICITAR ORÇAMENTO →

                    </a>

                </article>
            `;

        }).join("");

        packagesGrid.insertAdjacentHTML("beforeend", `
            <p class="package-note">
                <strong>OBS.:</strong> Cada solução é desenvolvida e orçamentada de acordo com as funcionalidades, complexidade e necessidades específicas do projecto.
            </p>
        `);

    }


    /* ==========================================
       OUTRAS CATEGORIAS
    ========================================== */

    else {

        packagesGrid.innerHTML = `
            <div class="package-empty">

                <h2>ESTAMOS A PREPARAR ESTA CATEGORIA</h2>

                <p>
                    Os pacotes e respectivos valores desta categoria
                    serão apresentados aqui após a sua definição.
                </p>

                <a href="index.html#servicos">
                    ← VOLTAR AOS SERVIÇOS
                </a>

            </div>
        `;

    }

});


/* ==========================================
   BE SMART — DIGITAL CODE COLUMNS
   TODAS AS SECÇÕES, EXCEPTO HERO
========================================== */

document.addEventListener("DOMContentLoaded", () => {


    /* ==========================================
       IDENTIFICAR AS SECÇÕES DO SITE
    ========================================== */

    const sections = Array.from(
        document.querySelectorAll("section")
    ).filter(section => {

        const isHero = section.matches(
            ".hero, .hero-section, #hero, [data-section='hero']"
        ) || section.closest(
            ".hero, .hero-section, #hero, [data-section='hero']"
        );

        return !isHero;

    });


    /* ==========================================
       CONTEÚDO DAS COLUNAS DE CÓDIGO
    ========================================== */

    const codeLines = [

        [
            "const system = initialize();",
            "function securityCheck() {",
            "network.status = active;",
            "verifyAccess(user);",
            "return digitalSolutions();",
            "system.integrity = verified;",
            "01001000 01000001 01000011"
        ],

        [
            "const data = encrypt(packet);",
            "execute.security.protocol();",
            "const signal = transmit(data);",
            "if (system.active) {",
            "  return true;",
            "connection.established();",
            "ACCESS GRANTED // 0x001F"
        ],

        [
            "function scanNetwork() {",
            "const server = connect();",
            "data.transmission = secure;",
            "while (connection) {",
            "  monitor.system();",
            "network.status = online;",
            "SECURITY PROTOCOL ACTIVE"
        ],

        [
            "const BE_SMART = {",
            "technology: true,",
            "creativity: true,",
            "strategy: true,",
            "digitalSolutions: true",
            "};",
            "initialize.infrastructure();"
        ],

        [
            "const protocol = authenticate();",
            "system.security = enabled;",
            "process.request();",
            "verify.connection();",
            "encrypt.digital.assets();",
            "return success;",
            "SYSTEM OPERATIONAL"
        ],

        [
            "function developSolution() {",
            "const vision = create();",
            "const value = generate();",
            "business.growth = true;",
            "digital.presence = active;",
            "execute.project();",
            "BE SMART // ANGOLA"
        ],

        [
            "01001000 01000001 01000011",
            "const network = connect();",
            "security.layer = active;",
            "scan.infrastructure();",
            "data.integrity = verified;",
            "transmission.secure();",
            "END OF TRANSMISSION"
        ]

    ];


    /* ==========================================
       APLICAR EFEITO A CADA SECÇÃO
    ========================================== */

    sections.forEach(section => {

        // Evitar duplicação do efeito
        if (section.querySelector(".cyber-code-layer")) return;

        section.style.position = "relative";
        section.style.isolation = "isolate";


        /* ==========================================
           CRIAR CAMADA CYBER
        ========================================== */

        const layer = document.createElement("div");

        layer.className = "cyber-code-layer";
        layer.setAttribute("aria-hidden", "true");


        /* ==========================================
           CRIAR COLUNAS ANIMADAS
        ========================================== */

        codeLines.forEach((lines, index) => {

            const column = document.createElement("span");

            column.className = "cyber-code-column";

            column.textContent = Array(5)
                .fill(lines.join("\n"))
                .join("\n");


            column.style.setProperty("--column", index);

            column.style.setProperty(
                "--duration",
                `${35 + index * 7}s`
            );

            column.style.setProperty(
                "--delay",
                `${-index * 6}s`
            );


            layer.appendChild(column);

        });


        /* ==========================================
           ADICIONAR CAMADA À SECÇÃO
        ========================================== */

        section.prepend(layer);

    });

});

/* ==========================================
   BE SMART — NAVEGAÇÃO DA EQUIPA
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const slides = document.querySelectorAll(".team-slide");
    const members = document.querySelectorAll(".team-member");

    const currentNumber = document.getElementById("teamCurrent");
    const previousButton = document.getElementById("teamPrev");
    const nextButton = document.getElementById("teamNext");

    if (!slides.length || !members.length ||
        !currentNumber || !previousButton || !nextButton) {
        return;
    }

    let currentIndex = 0;
    let isAnimating = false;

    function showMember(index) {

        if (isAnimating || index === currentIndex) return;

        isAnimating = true;

        slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === index);
            slide.setAttribute("aria-hidden", i !== index);
        });

        members.forEach((member, i) => {
            member.classList.toggle("active", i === index);
            member.setAttribute("aria-hidden", i !== index);
        });

        currentIndex = index;

        currentNumber.textContent =
            String(currentIndex + 1).padStart(2, "0");

        setTimeout(() => {
            isAnimating = false;
        }, 650);
    }

    previousButton.addEventListener("click", function () {
        const nextIndex =
            (currentIndex - 1 + slides.length) % slides.length;

        showMember(nextIndex);
    });

    nextButton.addEventListener("click", function () {
        const nextIndex =
            (currentIndex + 1) % slides.length;

        showMember(nextIndex);
    });

});
