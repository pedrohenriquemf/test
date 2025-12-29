// Scroll Reveal Animation para o Totem
class TotemReveal {
    constructor() {
        this.totemParts = document.querySelectorAll('[data-scroll-reveal]');
        this.init();
    }

    init() {
        // Configurar observer para animação de scroll
        this.setupScrollObserver();

        // Adicionar animações suaves para cards
        this.setupFeatureCards();

        // Adicionar efeito de parallax suave
        this.setupParallax();

        // Iniciar verificação de scroll
        window.addEventListener('scroll', () => this.handleScroll());

        // Verificar estado inicial
        this.handleScroll();
    }

    setupScrollObserver() {
        const options = {
            root: null,
            threshold: 0.2,
            rootMargin: '0px'
        };

        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                }
            });
        }, options);

        this.totemParts.forEach(part => {
            this.observer.observe(part);
        });
    }

    handleScroll() {
        const scrollPercent = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);

        // Revelar partes do totem baseado no scroll
        this.totemParts.forEach((part, index) => {
            const rect = part.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            // Calcular quando revelar cada parte
            if (rect.top < windowHeight * 0.75) {
                setTimeout(() => {
                    part.classList.add('revealed');
                }, index * 100); // Delay progressivo
            }
        });

        // Efeito de header ao scrollar
        this.handleHeaderScroll();
    }

    handleHeaderScroll() {
        const header = document.querySelector('.header');
        if (window.scrollY > 50) {
            header.style.background = 'rgba(30, 58, 138, 0.98)';
            header.style.boxShadow = '0 6px 12px rgba(0, 0, 0, 0.2)';
        } else {
            header.style.background = 'rgba(30, 58, 138, 0.95)';
            header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        }
    }

    setupFeatureCards() {
        const featureCards = document.querySelectorAll('.feature-card');

        const cardObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 100);
                }
            });
        }, {
            threshold: 0.1
        });

        featureCards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'all 0.6s ease';
            cardObserver.observe(card);
        });
    }

    setupParallax() {
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            const hero = document.querySelector('.hero');

            if (hero) {
                const heroContent = hero.querySelector('.hero-content');
                if (heroContent && scrolled < window.innerHeight) {
                    heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
                    heroContent.style.opacity = 1 - (scrolled / window.innerHeight);
                }
            }
        });
    }
}

// Smooth scroll para links de navegação
class SmoothScroll {
    constructor() {
        this.init();
    }

    init() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = anchor.getAttribute('href');

                if (targetId === '#') return;

                const target = document.querySelector(targetId);
                if (target) {
                    const headerOffset = 80;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.scrollY - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

// Animação do botão CTA
class CTAButton {
    constructor() {
        this.button = document.querySelector('.cta-button');
        this.init();
    }

    init() {
        if (this.button) {
            this.button.addEventListener('click', () => {
                this.handleClick();
            });

            // Efeito de hover animado
            this.button.addEventListener('mouseenter', () => {
                this.button.style.transform = 'translateY(-3px) scale(1.05)';
            });

            this.button.addEventListener('mouseleave', () => {
                this.button.style.transform = 'translateY(0) scale(1)';
            });
        }
    }

    handleClick() {
        // Animação de click
        this.button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.button.style.transform = 'scale(1)';
        }, 150);

        // Aqui você pode adicionar funcionalidade de modal ou formulário
        alert('Obrigado pelo interesse! Em breve entraremos em contato.');
    }
}

// Contador de estatísticas (pode ser usado para adicionar números animados)
class AnimatedCounter {
    constructor(element, target, duration = 2000) {
        this.element = element;
        this.target = target;
        this.duration = duration;
        this.current = 0;
    }

    animate() {
        const increment = this.target / (this.duration / 16);
        const timer = setInterval(() => {
            this.current += increment;
            if (this.current >= this.target) {
                this.current = this.target;
                clearInterval(timer);
            }
            this.element.textContent = Math.floor(this.current);
        }, 16);
    }
}

// Easter egg: Efeito especial ao passar mouse várias vezes no logo
class EasterEgg {
    constructor() {
        this.logo = document.querySelector('.logo');
        this.clicks = 0;
        this.init();
    }

    init() {
        if (this.logo) {
            this.logo.addEventListener('click', () => {
                this.clicks++;
                if (this.clicks >= 5) {
                    this.activateEasterEgg();
                    this.clicks = 0;
                }
            });
        }
    }

    activateEasterEgg() {
        // Efeito especial de confete ou animação
        document.body.style.animation = 'rainbow 2s linear';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 2000);
    }
}

// Performance Monitor (opcional - para desenvolvimento)
class PerformanceMonitor {
    constructor() {
        this.fps = 0;
        this.lastTime = performance.now();
    }

    measure() {
        const currentTime = performance.now();
        this.fps = 1000 / (currentTime - this.lastTime);
        this.lastTime = currentTime;

        if (this.fps < 30) {
            console.warn('Low FPS detected:', this.fps);
        }
    }
}

// Inicializar todas as funcionalidades quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    // Inicializar reveal do totem
    new TotemReveal();

    // Inicializar smooth scroll
    new SmoothScroll();

    // Inicializar botão CTA
    new CTAButton();

    // Inicializar easter egg
    new EasterEgg();

    // Log de inicialização
    console.log('%c🔒 FONMART - Sistema Inicializado', 'color: #1E3A8A; font-size: 16px; font-weight: bold;');
    console.log('%c🚀 Segurança Inteligente Ativada', 'color: #F97316; font-size: 14px;');
});

// Adicionar loading state
window.addEventListener('load', () => {
    document.body.classList.add('loaded');

    // Animação de entrada suave
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.opacity = '1';
        heroContent.style.transform = 'translateY(0)';
    }
});

// Prevenir FOUC (Flash of Unstyled Content)
document.documentElement.style.visibility = 'visible';

// Exportar classes para uso global (se necessário)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        TotemReveal,
        SmoothScroll,
        CTAButton,
        AnimatedCounter
    };
}
