// Page Transitions Manager
class PageTransitionManager {
    constructor() {
        this.overlay = document.querySelector('.page-transition-overlay');
        this.isTransitioning = false;
        this.init();
    }
    
    init() {
        this.setupPageTransitions();
        this.setupScrollAnimations();
    }
    
    setupPageTransitions() {
        // Find all page transition links
        const transitionLinks = document.querySelectorAll('.page-transition');
        
        transitionLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetUrl = link.getAttribute('href');
                
                if (targetUrl && !this.isTransitioning) {
                    this.transitionToPage(targetUrl);
                }
            });
        });
        
        // Handle browser back/forward buttons
        window.addEventListener('popstate', (e) => {
            if (e.state && e.state.url) {
                this.transitionToPage(e.state.url, false);
            }
        });
    }
    
    transitionToPage(url, updateHistory = true) {
        if (this.isTransitioning) return;
        
        this.isTransitioning = true;
        
        // Show transition overlay
        this.overlay.style.visibility = 'visible';
        this.overlay.classList.add('active');
        
        // Animate overlay
        setTimeout(() => {
            this.overlay.classList.add('animate');
        }, 100);
        
        // Wait for animation to complete, then navigate
        setTimeout(() => {
            if (updateHistory) {
                // Update browser history
                window.history.pushState({ url: url }, '', url);
            }
            
            // Navigate to new page
            window.location.href = url;
        }, 800);
    }
    
    setupScrollAnimations() {
        // Intersection Observer for scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Add animation class
                    entry.target.classList.add('animate');
                    
                    // Add staggered delays for grid items
                    if (entry.target.classList.contains('agents-grid') || 
                        entry.target.classList.contains('problems-grid') ||
                        entry.target.classList.contains('about-features') ||
                        entry.target.classList.contains('contact-grid') ||
                        entry.target.classList.contains('why-choose-grid')) {
                        
                        const items = entry.target.querySelectorAll('.agent-card, .problem-card, .about-feature, .contact-card, .why-choose-item');
                        items.forEach((item, index) => {
                            setTimeout(() => {
                                item.classList.add('animate');
                            }, index * 100);
                        });
                    }
                }
            });
        }, observerOptions);
        
        // Observe elements for animation
        const animateElements = document.querySelectorAll(`
            .agents-grid, .problems-grid, .about-features, 
            .contact-grid, .why-choose-grid, .agent-card, 
            .problem-card, .about-feature, .contact-card, 
            .why-choose-item, .fade-in
        `);
        
        animateElements.forEach(el => {
            observer.observe(el);
        });
    }
    
    // Smooth scroll to element
    smoothScrollTo(elementId) {
        const element = document.getElementById(elementId);
        if (element) {
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
    
    // Add loading state to buttons
    addLoadingState(button) {
        const originalText = button.innerHTML;
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
        button.classList.add('loading');
        button.disabled = true;
        
        return () => {
            button.innerHTML = originalText;
            button.classList.remove('loading');
            button.disabled = false;
        };
    }
    
    // Page entry animation
    animatePageEntry() {
        const pageHeader = document.querySelector('.page-header');
        if (pageHeader) {
            pageHeader.style.opacity = '0';
            pageHeader.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                pageHeader.style.transition = 'all 0.8s ease-out';
                pageHeader.style.opacity = '1';
                pageHeader.style.transform = 'translateY(0)';
            }, 100);
        }
    }
}

// Initialize page transitions when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PageTransitionManager();
});

// Handle page visibility changes for smooth transitions
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
        // Page became visible, trigger animations
        const animateElements = document.querySelectorAll('.fade-in');
        animateElements.forEach(el => {
            if (el.getBoundingClientRect().top < window.innerHeight) {
                el.classList.add('visible');
            }
        });
    }
});

// Smooth scroll for anchor links
document.addEventListener('click', (e) => {
    if (e.target.matches('a[href^="#"]')) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
});

// Add scroll-triggered animations
window.addEventListener('scroll', () => {
    const fadeElements = document.querySelectorAll('.fade-in');
    
    fadeElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('visible');
        }
    });
});

// Add loading states to forms
document.addEventListener('submit', (e) => {
    if (e.target.matches('form')) {
        const submitButton = e.target.querySelector('button[type="submit"]');
        if (submitButton) {
            const transitionManager = new PageTransitionManager();
            const removeLoading = transitionManager.addLoadingState(submitButton);
            
            // Simulate form submission (replace with actual form handling)
            setTimeout(() => {
                removeLoading();
                // Show success message or redirect
            }, 2000);
        }
    }
});

// Export for use in other modules
window.PageTransitionManager = PageTransitionManager;
