// Main JavaScript file for R² Solutions website

document.addEventListener('DOMContentLoaded', function() {
    // Initialize mobile navigation
    initMobileNav();
    
    // Initialize floating stars background
    initFloatingStars();
    
    // Initialize navbar scroll effects
    initNavbarScroll();
    
    // Initialize Galaga game if on the why-us page
    if (document.getElementById('galagaCanvas')) {
        initGalagaGame();
    }
    
    // Initialize scroll animations
    initScrollAnimations();
});

// Mobile Navigation Toggle
function initMobileNav() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

// Initialize Galaga Game
function initGalagaGame() {
    const canvas = document.getElementById('galagaCanvas');
    const gameOverlay = document.getElementById('gameOverlay');
    const startButton = document.getElementById('startGame');
    const scoreElement = document.getElementById('gameScore');
    const levelElement = document.getElementById('gameLevel');
    const livesElement = document.getElementById('gameLives');
    
    if (!canvas || !gameOverlay || !startButton) {
        console.error('Galaga game elements not found');
        return;
    }
    
    // Create game instance
    const game = new GalagaGame(canvas);
    
    // Start game button
    startButton.addEventListener('click', function() {
        gameOverlay.style.display = 'none';
        game.startGame();
    });
    
    // Update UI elements
    function updateGameUI() {
        if (scoreElement) scoreElement.textContent = game.score;
        if (levelElement) levelElement.textContent = game.level;
        if (livesElement) livesElement.textContent = game.lives;
    }
    
    // Game loop for UI updates
    setInterval(updateGameUI, 100);
    
    // Handle game over
    game.onGameOver = function() {
        setTimeout(() => {
            gameOverlay.style.display = 'flex';
            game.resetGame();
        }, 2000);
    };
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.fade-in, .slide-in, .scale-in, .principle');
    animateElements.forEach(el => observer.observe(el));
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Parallax effect for hero section
function initParallax() {
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        });
    }
}

// Initialize floating stars on all pages
initFloatingStars();
initLiquidGlassScroll();
initNavbarScroll();

// Initialize parallax if on home page
if (document.querySelector('.hero')) {
    initParallax();
    initParticleSystem();
}

// Initialize Floating Stars Background
function initFloatingStars() {
    const floatingStars = document.getElementById('floatingStars');
    if (!floatingStars) return;
    
    const starCount = 60;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        // Position stars across the full page height, not just viewport
        star.style.top = (Math.random() * 200 + 100) + '%';
        // Assign random animation type and timing
        const animationTypes = ['starFloat', 'starFloat2', 'starFloat3'];
        const randomAnimation = animationTypes[Math.floor(Math.random() * animationTypes.length)];
        star.style.animation = `${randomAnimation} ${Math.random() * 5 + 8}s linear infinite`;
        star.style.animationDelay = Math.random() * 3 + 's';
        floatingStars.appendChild(star);
    }
}



// Initialize Liquid Glass Scroll Effect
function initLiquidGlassScroll() {
    const liquidGlassElements = document.querySelectorAll('.liquid-glass-scroll');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const rect = entry.boundingClientRect;
                const windowHeight = window.innerHeight;
                
                // Check if element is coming up from bottom liquid pool
                if (rect.top > windowHeight - 200) {
                    // Add entering class for liquid glass effect
                    entry.target.classList.add('entering');
                    
                    // Create progressive clarity effect as content emerges
                    const progress = Math.max(0, Math.min(1, (windowHeight - rect.top) / 200));
                    entry.target.style.filter = `blur(${25 - (progress * 25)}px) saturate(${1.5 - (progress * 0.5)}) contrast(${1.2 - (progress * 0.2)})`;
                    entry.target.style.transform = `scale(${1.05 - (progress * 0.05)}) translateY(${20 - (progress * 20)}px)`;
                    
                    // Remove entering class and add visible after full emergence
                    if (progress >= 1) {
                        setTimeout(() => {
                            entry.target.classList.remove('entering');
                            entry.target.classList.add('visible');
                        }, 300);
                    }
                }
            }
        });
    }, {
        threshold: 0.01,
        rootMargin: '0px 0px -200px 0px'
    });
    
    liquidGlassElements.forEach(el => observer.observe(el));
}

// Initialize Navbar Scroll Effect
function initNavbarScroll() {
    console.log('initNavbarScroll function called!'); // DEBUG
    const navbar = document.querySelector('.navbar');
    if (!navbar) {
        console.log('No navbar found!'); // DEBUG
        return;
    }
    console.log('Navbar found:', navbar); // DEBUG
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        console.log('Scroll position:', scrolled); // DEBUG
        
        if (scrolled > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Liquid glass effect when header goes over content
        const headerHeight = navbar.offsetHeight;
        const scrollThreshold = headerHeight + 20; // Lower threshold for earlier activation
        console.log('Header height:', headerHeight, 'Scroll threshold:', scrollThreshold); // DEBUG
        
        if (scrolled > scrollThreshold) {
            navbar.classList.add('liquid-glass');
            document.body.classList.add('header-liquid-glass');
            console.log('Liquid glass effect activated - Classes added!'); // Debug log
            console.log('Navbar classes:', navbar.className); // DEBUG
            console.log('Body classes:', document.body.className); // DEBUG
        } else {
            navbar.classList.remove('liquid-glass');
            document.body.classList.remove('header-liquid-glass');
            console.log('Liquid glass effect deactivated - Classes removed!'); // Debug log
        }
    });
}

// Initialize Particle System
function initParticleSystem() {
    const particlesContainer = document.getElementById('particlesContainer');
    if (!particlesContainer) return;
    
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 8 + 's';
        particle.style.animationDuration = (Math.random() * 4 + 6) + 's';
        particlesContainer.appendChild(particle);
    }
}

// REMOVED: All JavaScript distortion effects - content only gets natural backdrop-filter distortion

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing...'); // DEBUG
    initFloatingStars();
    // REMOVED: initLiquidGlassScroll(); - was causing global blurring
    initNavbarScroll();
    initScrollAnimations();
    initParticleSystem();
    // REMOVED: initLiquidGlassEffect(); - was adding unwanted effects to content
    console.log('All functions initialized!'); // DEBUG
});
