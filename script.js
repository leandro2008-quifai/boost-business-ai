// Script para a landing page da Boost Business IA

// Função para rastrear conversões no Google Analytics
function trackConversion(action, category = 'CTA Click') {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'conversion', {
            'event_category': category,
            'event_label': action,
            'value': 1
        });
    }
    
    // Log para debug
    console.log('Conversão rastreada:', action);
    
    // Incrementar contador local de conversões
    let conversionCount = localStorage.getItem('boostBusinessConversionCount') || 123;
    conversionCount++;
    localStorage.setItem('boostBusinessConversionCount', conversionCount);
}

// Função para abrir WhatsApp com mensagem personalizada
function openWhatsApp(message = 'Olá! Gostaria de saber mais sobre os serviços da Boost Business IA') {
    const phoneNumber = '258869254538';
    const encodedMessage = encodeURIComponent(message);
    
    // Rastrear abertura do WhatsApp
    trackConversion(`WhatsApp: ${message.substring(0, 30)}...`, 'WhatsApp Click');
    
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
}

document.addEventListener('DOMContentLoaded', function() {
    // Animação suave para links internos
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    
    internalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Rastrear cliques em links internos
                trackConversion(`Scroll para ${targetId}`, 'Navigation');
            }
        });
    });
    
    // Rastrear cliques em todos os botões do WhatsApp
    const whatsappButtons = document.querySelectorAll('[href*="wa.me"]');
    whatsappButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const buttonText = this.textContent.trim() || 'WhatsApp Button';
            trackConversion(buttonText, 'WhatsApp Click');
        });
    });
    
    // Efeito de destaque nos cards de serviço ao passar o mouse
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.3)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = 'none';
        });
        
        // Rastrear visualização de serviços
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const serviceName = entry.target.querySelector('h3').textContent;
                    trackConversion(`Visualizou ${serviceName}`, 'Service View');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(card);
    });
    
    // Rastrear tempo na página
    let pageStartTime = Date.now();
    window.addEventListener('beforeunload', function() {
        const timeSpent = Math.round((Date.now() - pageStartTime) / 1000);
        if (timeSpent > 5) {
            trackConversion(`Tempo na página: ${timeSpent}s`, 'Engagement');
        }
    });
    
    // Rastrear scroll depth
    let scrollDepth = {
        25: false,
        50: false,
        75: false,
        100: false
    };
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        
        Object.keys(scrollDepth).forEach(depth => {
            if (scrollPercent >= parseInt(depth) && !scrollDepth[depth]) {
                scrollDepth[depth] = true;
                trackConversion(`Scroll ${depth}%`, 'Engagement');
            }
        });
    });
    
    // Adicionar classe de carregamento para animações
    setTimeout(() => {
        document.body.classList.add('loaded');
        trackConversion('Página Carregada', 'Page View');
    }, 100);
});

// Adicionar evento de teclado para facilitar a navegação
document.addEventListener('keydown', function(e) {
    // Tecla 'C' para focar no primeiro CTA
    if (e.key === 'c' || e.key === 'C') {
        const firstCTA = document.querySelector('.btn-primary');
        if (firstCTA) {
            firstCTA.focus();
            trackConversion('Atalho Teclado - C', 'Interaction');
        }
    }
});
