// PARTICLES.JS CONFIG
particlesJS('particles-js', {
    particles: {
        number: {
            value: 80,
            density: {
                enable: true,
                value_area: 800
            }
        },
        color: {
            value: '#0a7c7c'
        },
        shape: {
            type: 'circle'
        },
        opacity: {
            value: 0.5,
            random: true,
            anim: {
                enable: true,
                speed: 1,
                opacity_min: 0.1,
                sync: false
            }
        },
        size: {
            value: 3,
            random: true,
            anim: {
                enable: true,
                speed: 2,
                size_min: 0.1,
                sync: false
            }
        },
        line_linked: {
            enable: true,
            distance: 150,
            color: '#0a7c7c',
            opacity: 0.2,
            width: 1
        },
        move: {
            enable: true,
            speed: 1,
            direction: 'none',
            random: true,
            straight: false,
            out_mode: 'out',
            bounce: false
        }
    },
    interactivity: {
        detect_on: 'canvas',
        events: {
            onhover: {
                enable: true,
                mode: 'grab'
            },
            onclick: {
                enable: true,
                mode: 'push'
            },
            resize: true
        },
        modes: {
            grab: {
                distance: 140,
                line_linked: {
                    opacity: 0.5
                }
            },
            push: {
                particles_nb: 4
            }
        }
    },
    retina_detect: true
});

// ANIMAÇÃO DOS NÚMEROS
function animateNumbers() {
    const stats = document.querySelectorAll('.stat-number');
    
    stats.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        let current = 0;
        const increment = target / 50; // 50 frames
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            stat.textContent = Math.floor(current);
        }, 30);
    });
}

// ANIMAÇÃO DOS COUNTERS CIRCULARES
function animateCounters() {
    const counters = document.querySelectorAll('.counter-circle');
    
    counters.forEach(counter => {
        const value = parseInt(counter.getAttribute('data-value'));
        const span = counter.querySelector('span');
        const percentage = (value / 100) * 360;
        
        counter.style.background = `conic-gradient(var(--primary) ${percentage}deg, var(--primary-light) ${percentage}deg)`;
        
        let current = 0;
        const timer = setInterval(() => {
            current++;
            if (current > value) {
                current = value;
                clearInterval(timer);
            }
            span.textContent = current + '%';
        }, 20);
    });
}

// REVEAL ON SCROLL
function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');
    
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('active');
        }
    });
}

// SCROLL TO TOP BUTTON
function toggleScrollTop() {
    const scrollTop = document.querySelector('.scroll-top');
    
    if (window.scrollY > 500) {
        scrollTop.classList.add('visible');
    } else {
        scrollTop.classList.remove('visible');
    }
}

// MOBILE MENU
function setupMobileMenu() {
    const menuBtn = document.querySelector('.menu-mobile');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        });
    }
}

// FORM SUBMIT
function setupForm() {
    const form = document.querySelector('.cta-form');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = form.querySelector('input[type="email"]').value;
            
            // Simulação de envio
            const btn = form.querySelector('button');
            const originalText = btn.innerHTML;
            btn.innerHTML = 'Enviado! <i class="fas fa-check"></i>';
            btn.disabled = true;
            
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.disabled = false;
                form.reset();
            }, 3000);
            
            console.log('Email cadastrado:', email);
        });
    }
}

// INICIALIZAÇÃO
document.addEventListener('DOMContentLoaded', () => {
    animateNumbers();
    animateCounters();
    setupMobileMenu();
    setupForm();
    
    // Scroll reveal
    window.addEventListener('scroll', () => {
        revealOnScroll();
        toggleScrollTop();
    });
    
    revealOnScroll();
});

// PARALLAX EFFECT
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    const scrolled = window.scrollY;
    
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        hero.style.opacity = 1 - scrolled * 0.002;
    }
});

// HOVER 3D EFFECT NOS CARDS
document.querySelectorAll('.solution-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    });
});