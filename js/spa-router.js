/* ==========================================================================
   Roteador SPA Básico
   ========================================================================== */

// Aguarda o DOM carregar para iniciar o roteador
document.addEventListener('DOMContentLoaded', () => {
    // 1. Renderiza a página inicial (ou a página no hash)
    handleRouteChange();

    // 2. Ouve por mudanças no hash (cliques nos links)
    window.addEventListener('hashchange', handleRouteChange);
});

/**
 * Lida com a mudança de rota (hash)
 */
function handleRouteChange() {
    // Pega o hash da URL (ex: "#projetos") ou define "#inicio" como padrão
    const hash = window.location.hash || '#inicio';
    
    // Remove o "#" para obter o nome da página (ex: "projetos")
    const pageName = hash.substring(1);

    // Renderiza a página correspondente
    renderPage(pageName);
    
    // Atualiza o link ativo no menu
    updateActiveNavLink(hash);
}

/**
 * Renderiza o template da página no <main>
 */
function renderPage(pageName) {
    const mainContent = document.getElementById('page-content');
    
    // Encontra o template correspondente ou usa o 'inicio' como padrão
    const template = pageTemplates[pageName] || pageTemplates.inicio;
    
    // Injeta o HTML do template no <main>
    mainContent.innerHTML = template;

    // IMPORTANTE: Após injetar o HTML, os scripts de formulário
    // (máscaras, validação) precisam ser reinicializados.
    if (pageName === 'cadastro') {
        // Chama a função de 'form-logic.js'
        initializeFormLogic();
    }
}

/**
 * Atualiza qual link está com a classe 'active' no menu
 */
function updateActiveNavLink(hash) {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        
        // Compara o href do link (ex: /#projetos) com o hash atual
        if (link.getAttribute('href') === hash) {
            link.classList.add('active');
        }
    });
}