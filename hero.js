document.addEventListener('DOMContentLoaded', function() {
    // Initialize all hero section functionality
    initHeroSection();
});

function initHeroSection() {
    // Create particles
    createParticles();
    
    // Create interactive floating elements
    createInteractiveElements();
    
    // Initialize scroll animations
    initScrollAnimations();
    
    // Initialize smooth scrolling
    initSmoothScrolling();
    
    // Initialize mouse parallax effects
    initMouseParallax();
    
    // Initialize typing effect for title
    initTypingEffect();
}

function createParticles() {
    const particlesContainer = document.getElementById('particles-container');
    if (!particlesContainer) return;
    
    // Clear existing particles
    particlesContainer.innerHTML = '';
    
    // Create particles with different properties
    const particleCount = 80;
    
    for (let i = 0; i < particleCount; i++) {
        createParticle(particlesContainer, i);
    }
}

function createParticle(container, index) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    
    // Random properties for each particle
    const size = Math.random() * 6 + 2;
    const posX = Math.random() * 100;
    const delay = Math.random() * 20;
    const duration = Math.random() * 15 + 20;
    const opacity = Math.random() * 0.8 + 0.2;
    
    // Set particle styles
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${posX}%`;
    particle.style.animationDelay = `${delay}s`;
    particle.style.animationDuration = `${duration}s`;
    particle.style.opacity = opacity;
    
    // Add special effects based on particle type
    if (index % 4 === 0) {
        particle.style.animationName = 'floatParticleSpin';
        particle.style.borderRadius = '0';
        particle.style.transform = 'rotate(45deg)';
    }
    
    container.appendChild(particle);
    
    // Remove and recreate particle after animation completes
    setTimeout(() => {
        if (particle.parentNode === container) {
            particle.remove();
            createParticle(container, index);
        }
    }, (delay + duration) * 1000);
}

function createInteractiveElements() {
    const heroSection = document.querySelector('.hero');
    if (!heroSection) return;
    
    // Create additional interactive elements
    createTechIcons(heroSection);
    createConnectionLines(heroSection);
}

function createTechIcons(container) {
    const icons = [
        'fas fa-camera', 'fas fa-wifi', 'fas fa-shield-alt', 
        'fas fa-microchip', 'fas fa-satellite-dish', 'fas fa-network-wired',
        'fas fa-video', 'fas fa-broadcast-tower', 'fas fa-server'
    ];
    
    const colors = [
        '#4f46e5', '#0ea5e9', '#10b981', 
        '#f97316', '#ec4899', '#8b5cf6'
    ];
    
    // Create 12 tech icons
    for (let i = 0; i < 12; i++) {
        const icon = document.createElement('div');
        icon.className = 'tech-icon';
        
        const iconElement = document.createElement('i');
        iconElement.className = icons[Math.floor(Math.random() * icons.length)];
        
        // Random positioning
        const posX = Math.random() * 90 + 5;
        const posY = Math.random() * 90 + 5;
        const delay = Math.random() * 5;
        const duration = Math.random() * 10 + 15;
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        icon.style.left = `${posX}%`;
        icon.style.top = `${posY}%`;
        icon.style.animationDelay = `${delay}s`;
        icon.style.animationDuration = `${duration}s`;
        icon.style.color = color;
        icon.style.textShadow = `0 0 20px ${color}`;
        
        icon.appendChild(iconElement);
        container.appendChild(icon);
        
        // Add floating animation
        icon.style.animation = `techIconFloat ${duration}s ease-in-out infinite`;
    }
    
    // Add custom animation for tech icons
    if (!document.querySelector('#tech-icon-animations')) {
        const style = document.createElement('style');
        style.id = 'tech-icon-animations';
        style.textContent = `
            @keyframes techIconFloat {
                0%, 100% {
                    transform: translateY(0) rotate(0deg) scale(1);
                    opacity: 0.7;
                }
                25% {
                    transform: translateY(-20px) rotate(5deg) scale(1.1);
                    opacity: 1;
                }
                50% {
                    transform: translateY(10px) rotate(-5deg) scale(0.9);
                    opacity: 0.8;
                }
                75% {
                    transform: translateY(-10px) rotate(3deg) scale(1.05);
                    opacity: 0.9;
                }
            }
            
            .tech-icon {
                position: absolute;
                font-size: 1.2rem;
                opacity: 0;
                z-index: 5;
                animation-fill-mode: both;
                transition: all 0.3s ease;
            }
            
            .tech-icon:hover {
                transform: scale(1.5) !important;
                opacity: 1 !important;
                z-index: 20;
            }
            
            @keyframes floatParticleSpin {
                0% {
                    transform: translateY(100vh) rotate(0deg) scale(0);
                    opacity: 0;
                }
                10% {
                    opacity: 1;
                }
                90% {
                    opacity: 0.8;
                }
                100% {
                    transform: translateY(-100px) rotate(360deg) scale(1.5);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

function createConnectionLines(container) {
    // Create network connection lines between elements
    const linesCount = 8;
    
    for (let i = 0; i < linesCount; i++) {
        const line = document.createElement('div');
        line.className = 'connection-line';
        
        // Random line properties
        const width = Math.random() * 100 + 50;
        const angle = Math.random() * 360;
        const posX = Math.random() * 80 + 10;
        const posY = Math.random() * 80 + 10;
        const opacity = Math.random() * 0.3 + 0.1;
        const duration = Math.random() * 8 + 12;
        const delay = Math.random() * 5;
        
        line.style.width = `${width}px`;
        line.style.height = '1px';
        line.style.left = `${posX}%`;
        line.style.top = `${posY}%`;
        line.style.opacity = opacity;
        line.style.animationDuration = `${duration}s`;
        line.style.animationDelay = `${delay}s`;
        line.style.transform = `rotate(${angle}deg)`;
        line.style.background = `linear-gradient(90deg, transparent, #4f46e5, transparent)`;
        
        container.appendChild(line);
        
        // Add animation
        line.style.animation = `pulseLine ${duration}s ease-in-out infinite`;
    }
    
    // Add pulse animation for lines
    if (!document.querySelector('#line-animations')) {
        const style = document.createElement('style');
        style.id = 'line-animations';
        style.textContent = `
            @keyframes pulseLine {
                0%, 100% {
                    opacity: 0.1;
                }
                50% {
                    opacity: 0.4;
                }
            }
            
            .connection-line {
                position: absolute;
                z-index: 4;
            }
        `;
        document.head.appendChild(style);
    }
}

function initScrollAnimations() {
    // Create Intersection Observer for scroll-triggered animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add visible class to trigger animations
                entry.target.classList.add('visible');
                
                // Special handling for stats
                if (entry.target.classList.contains('stat-number')) {
                    animateCounter(entry.target);
                }
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const elementsToAnimate = document.querySelectorAll(
        '.hero-content, .hero-badge, .title-line, .title-highlight, .hero-text, .hero-buttons, .stat'
    );
    
    elementsToAnimate.forEach(el => {
        observer.observe(el);
    });
}

function animateCounter(element) {
    const target = parseInt(element.textContent);
    const isPercentage = element.textContent.includes('%');
    const duration = 2000; // 2 seconds
    const steps = 60;
    const stepValue = target / steps;
    let current = 0;
    
    const timer = setInterval(() => {
        current += stepValue;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        if (isPercentage) {
            element.textContent = Math.round(current) + '%';
        } else {
            element.textContent = Math.round(current) + '+';
        }
    }, duration / steps);
}

function initSmoothScrolling() {
    // Enhanced smooth scrolling with offset for fixed header
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = 80; // Adjust based on your header height
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Add focus for accessibility
                targetElement.setAttribute('tabindex', '-1');
                targetElement.focus();
            }
        });
    });
}

function initMouseParallax() {
    const heroSection = document.querySelector('.hero');
    const floatingShapes = document.querySelectorAll('.shape');
    const techIcons = document.querySelectorAll('.tech-icon');
    
    if (!heroSection || !window.matchMedia("(hover: hover)").matches) return;
    
    heroSection.addEventListener('mousemove', (e) => {
        const { clientX, clientY } = e;
        const { width, height, top, left } = heroSection.getBoundingClientRect();
        
        // Calculate mouse position as percentage (-0.5 to 0.5)
        const mouseX = (clientX - left - width / 2) / width;
        const mouseY = (clientY - top - height / 2) / height;
        
        // Move floating shapes with parallax effect
        floatingShapes.forEach((shape, index) => {
            const depth = (index + 1) * 0.1;
            const xMove = mouseX * depth * 100;
            const yMove = mouseY * depth * 100;
            
            shape.style.transform = `translateX(${xMove}px) translateY(${yMove}px)`;
        });
        
        // Move tech icons with stronger effect
        techIcons.forEach((icon, index) => {
            const depth = (index % 3 + 1) * 0.2;
            const xMove = mouseX * depth * 50;
            const yMove = mouseY * depth * 50;
            
            // Add slight rotation based on mouse position
            const rotation = mouseX * 10;
            
            icon.style.transform = `translateX(${xMove}px) translateY(${yMove}px) rotate(${rotation}deg)`;
        });
        
        // Subtle background gradient shift
        const gradientOverlay = document.querySelector('.gradient-overlay');
        if (gradientOverlay) {
            const bgX = 20 + mouseX * 10;
            const bgY = 80 + mouseY * 10;
            gradientOverlay.style.background = `
                radial-gradient(circle at ${bgX}% ${bgY}%, rgba(120, 119, 198, 0.1) 0%, transparent 50%),
                radial-gradient(circle at ${100 - bgX}% ${100 - bgY}%, rgba(255, 119, 198, 0.1) 0%, transparent 50%),
                radial-gradient(circle at ${bgY}% ${bgX}%, rgba(120, 219, 255, 0.15) 0%, transparent 50%)
            `;
        }
    });
    
    // Reset positions when mouse leaves
    heroSection.addEventListener('mouseleave', () => {
        floatingShapes.forEach(shape => {
            shape.style.transform = 'translateX(0px) translateY(0px)';
        });
        
        techIcons.forEach(icon => {
            icon.style.transform = 'translateX(0px) translateY(0px) rotate(0deg)';
        });
        
        // Reset background
        const gradientOverlay = document.querySelector('.gradient-overlay');
        if (gradientOverlay) {
            gradientOverlay.style.background = `
                radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 40% 40%, rgba(120, 219, 255, 0.15) 0%, transparent 50%)
            `;
        }
    });
}

function initTypingEffect() {
    const titleHighlight = document.querySelector('.title-highlight');
    if (!titleHighlight) return;
    
    const originalText = titleHighlight.textContent;
    const words = ['Tech Solutions', 'Security Systems', 'CCTV Networks', 'Mesh Solutions'];
    let currentWordIndex = 0;
    let isDeleting = false;
    let currentText = '';
    let typingSpeed = 100;
    
    function type() {
        const currentWord = words[currentWordIndex];
        
        if (isDeleting) {
            // Deleting text
            currentText = currentWord.substring(0, currentText.length - 1);
            typingSpeed = 50;
        } else {
            // Typing text
            currentText = currentWord.substring(0, currentText.length + 1);
            typingSpeed = 100;
        }
        
        titleHighlight.textContent = currentText;
        
        if (!isDeleting && currentText === currentWord) {
            // Pause at end of word
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && currentText === '') {
            // Move to next word
            isDeleting = false;
            currentWordIndex = (currentWordIndex + 1) % words.length;
            typingSpeed = 500;
        }
        
        setTimeout(type, typingSpeed);
    }
    
    // Start typing effect after initial animation
    setTimeout(type, 2000);
}

// Add resize handler for responsive adjustments
window.addEventListener('resize', function() {
    // Recreate particles on resize for better positioning
    createParticles();
});

// Add load event for final optimizations
window.addEventListener('load', function() {
    // Add loaded class for any final animations
    document.body.classList.add('loaded');
    
    // Initialize any lazy loading if needed
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        if (img.hasAttribute('data-src')) {
            img.src = img.getAttribute('data-src');
        }
    });
});

// Export functions for potential reuse
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initHeroSection,
        createParticles,
        initMouseParallax
    };
}