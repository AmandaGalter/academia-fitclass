/**
 * =============================================
 * FIT CLASS - ACADEMIA WEBSITE JAVASCRIPT
 * =============================================
 */

// Aguarda o carregamento completo do DOM
document.addEventListener('DOMContentLoaded', function() {
    
    // =============================================
    // INICIALIZAÇÃO
    // =============================================
    console.log('FIT CLASS Website carregado com sucesso!');
    
    // =============================================
    // NAVEGAÇÃO SUAVE
    // =============================================
    
    // Smooth scroll para links de navegação
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Considera altura da navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Fecha o menu mobile se estiver aberto
                const navbarToggler = document.querySelector('.navbar-collapse');
                if (navbarToggler.classList.contains('show')) {
                    const bsCollapse = new bootstrap.Collapse(navbarToggler);
                    bsCollapse.hide();
                }
            }
        });
    });
    
    // =============================================
    // CAROUSEL CONFIGURAÇÕES
    // =============================================
    
    // Configurações avançadas do carousel
    const carousel = document.querySelector('#academiaCarousel');
    if (carousel) {
        const carouselInstance = new bootstrap.Carousel(carousel, {
            interval: 5000, // 5 segundos
            ride: 'carousel',
            wrap: true,
            keyboard: true
        });
        
        // Event listeners para o carousel
        carousel.addEventListener('slide.bs.carousel', function(event) {
            console.log(`Mudando para slide ${event.to}`);
        });
    }
    
    // =============================================
    // BOTÕES DE AÇÃO
    // =============================================
    
    // Botão "Começar Agora"
    const btnComecarAgora = document.querySelector('.btn-yellow');
    if (btnComecarAgora) {
        btnComecarAgora.addEventListener('click', function() {
            // Scroll para seção de planos
            const servicosSection = document.querySelector('#services');
            if (servicosSection) {
                servicosSection.scrollIntoView({ behavior: 'smooth' });
            }
            
            // Adiciona efeito visual
            this.classList.add('pulse');
            setTimeout(() => {
                this.classList.remove('pulse');
            }, 600);
        });
    }
    
    // Botões de planos
    const planButtons = document.querySelectorAll('.card-custom .btn-yellow');
    planButtons.forEach(button => {
        button.addEventListener('click', function() {
            const planoNome = this.closest('.card-custom').querySelector('.card-title').textContent;
            alert(`Você selecionou o ${planoNome}! Em breve você será redirecionado para o formulário de matrícula.`);
        });
    });
    
    // =============================================
    // GRUPO DE BOTÕES - AÇÕES RÁPIDAS
    // =============================================
    
    // Botão Ligar
    const btnLigar = document.querySelector('.btn-group .btn-yellow');
    if (btnLigar) {
        btnLigar.addEventListener('click', function() {
            window.location.href = 'tel:+5511999999999';
        });
    }
    
    // Botão WhatsApp
    const btnWhatsApp = document.querySelector('.btn-group .btn-outline-yellow');
    if (btnWhatsApp && btnWhatsApp.textContent.includes('WhatsApp')) {
        btnWhatsApp.addEventListener('click', function() {
            window.open('https://wa.me/5511999999999?text=Olá! Gostaria de saber mais sobre a FIT CLASS.', '_blank');
        });
    }
    
    // Botão Localização
    const btnLocalizacao = document.querySelectorAll('.btn-group .btn-outline-yellow')[1];
    if (btnLocalizacao) {
        btnLocalizacao.addEventListener('click', function() {
            window.open('https://maps.google.com/?q=Rua+do+Fitness,+123+Centro', '_blank');
        });
    }
    
    // Botões do grupo vertical
    const btnAgendar = document.querySelector('.btn-group-vertical .btn-outline-yellow');
    if (btnAgendar) {
        btnAgendar.addEventListener('click', function() {
            alert('Redirecionando para agendamento de aula experimental...');
        });
    }
    
    // =============================================
    // BOTÕES DE REDES SOCIAIS
    // =============================================
    
    const socialButtons = document.querySelectorAll('.d-flex .btn-outline-yellow');
    socialButtons.forEach(button => {
        button.addEventListener('click', function() {
            const icon = this.querySelector('i');
            let socialNetwork = '';
            let url = '';
            
            if (icon.classList.contains('fa-instagram')) {
                socialNetwork = 'Instagram';
                url = 'https://instagram.com/fitclass';
            } else if (icon.classList.contains('fa-facebook')) {
                socialNetwork = 'Facebook';
                url = 'https://facebook.com/fitclass';
            } else if (icon.classList.contains('fa-youtube')) {
                socialNetwork = 'YouTube';
                url = 'https://youtube.com/fitclass';
            } else if (icon.classList.contains('fa-tiktok')) {
                socialNetwork = 'TikTok';
                url = 'https://tiktok.com/@fitclass';
            }
            
            if (url) {
                window.open(url, '_blank');
            }
        });
    });
    
    // =============================================
    // DROPDOWN MODALIDADES
    // =============================================
    
    const dropdownItems = document.querySelectorAll('.dropdown-item');
    dropdownItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const modalidade = this.textContent;
            
            if (modalidade !== 'Todas as modalidades') {
                alert(`Você selecionou: ${modalidade}. Em breve mais informações sobre esta modalidade!`);
            } else {
                // Scroll para seção sobre
                const aboutSection = document.querySelector('#about');
                if (aboutSection) {
                    aboutSection.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
    
    // =============================================
    // ANIMAÇÕES E EFEITOS VISUAIS
    // =============================================
    
    // Efeito de fade-in para elementos quando aparecem na tela
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Observa elementos para animação
    const elementsToAnimate = document.querySelectorAll('.card-custom, .feature-icon, .section-title');
    elementsToAnimate.forEach(el => {
        observer.observe(el);
    });
    
    // =============================================
    // VALIDAÇÃO DE FORMULÁRIOS (FUTURO)
    // =============================================
    
    // Função para validar email
    function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Função para validar telefone brasileiro
    function validatePhone(phone) {
        const phoneRegex = /^(\+55)?\s?(\(?[1-9]\d\)?)?\s?9?\d{4}-?\d{4}$/;
        return phoneRegex.test(phone);
    }
    
    // =============================================
    // UTILITÁRIOS
    // =============================================
    
    // Função para formatar preços
    function formatPrice(value) {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(value);
    }
    
    // Função para scroll to top (pode ser usada futuramente)
    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
    
    // =============================================
    // NAVBAR COMPORTAMENTO
    // =============================================
    
    // Muda a transparência da navbar no scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // =============================================
    // PERFORMANCE E OTIMIZAÇÃO
    // =============================================
    
    // Lazy loading para imagens (caso adicionadas no futuro)
    const lazyImages = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => {
        imageObserver.observe(img);
    });
    
    // =============================================
    // DEBUG E DESENVOLVIMENTO
    // =============================================
    
    // Log de eventos importantes (apenas em desenvolvimento)
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        console.log('Modo de desenvolvimento ativo');
        
        // Log de cliques em botões
        document.addEventListener('click', function(e) {
            if (e.target.classList.contains('btn')) {
                console.log('Botão clicado:', e.target.textContent.trim());
            }
        });
    }
    
});

// =============================================
// CSS ADICIONAL VIA JAVASCRIPT
// =============================================

// Adiciona estilos CSS dinâmicos
const style = document.createElement('style');
style.textContent = `
    .fade-in {
        animation: fadeIn 0.8s ease-in;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    .pulse {
        animation: pulse 0.6s ease-in-out;
    }
    
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
    
    .navbar.scrolled {
        background-color: rgba(26, 26, 26, 0.95) !important;
        backdrop-filter: blur(10px);
    }
    
    .lazy {
        opacity: 0;
        transition: opacity 0.3s;
    }
`;
document.head.appendChild(style);