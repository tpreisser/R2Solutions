// Our Work Page - Vertical Path Case Studies JavaScript

// State Machine
const state = {
    activeCase: 'eotc',
    activeNode: 1,
    bgMode: 'chaos'
};

// Case study data with exact content from user specifications
const caseStudies = {
    eotc: {
        challenge: {
            long: "Disorganized PDFs and scattered documents had left the customer database unusable. Fields were inconsistent, duplicates rampant, and no one trusted the data. Marketing to existing customers was completely blocked because leadership knew the risk of targeting the wrong people.",
            short: "Customer data was chaotic, unreliable, and blocking all marketing efforts."
        },
        steps: [
            {
                icon: "🤖",
                title: "AI Extraction & Parsing",
                description: "Used AI to read PDFs and pull out names, IDs, amounts, line items, and dates with high accuracy."
            },
            {
                icon: "🧹",
                title: "Data Scrub & Deduplication",
                description: "Removed duplicates, normalized formats, and corrected errors."
            },
            {
                icon: "🗂️",
                title: "Structured CRM Mapping",
                description: "Mapped every verified field into the CRM's schema with validation."
            },
            {
                icon: "🎯",
                title: "Segmentability Enablement",
                description: "Flagged customer cohorts and prepared the database for precise campaign targeting."
            }
        ],
        results: {
            metrics: [
                "Usable and fielded customer datalake",
                "Enabled Marketing Campaigns for Existing Customer Base"
            ],
            quote: ""
        }
    },
    tdt: {
        challenge: {
            long: "Cost-to-Serve analysis lived in multiple Excel spreadsheets across different entities. Updates were slow, inconsistent, and prone to error. Leadership had no way to see real-time profitability by customer or service, making it impossible to focus on the right areas for growth.",
            short: "Excel-based cost tracking was slow, inconsistent, and blocked profitability insights."
        },
        steps: [
            {
                icon: "🏗️",
                title: "Data Audit & Architecture",
                description: "Defined a 4-layer CTS architecture: Source → Standardize → Model → Serve."
            },
            {
                icon: "📊",
                title: "Entity & Service Standardization",
                description: "Unified naming, cost components, and units across entities."
            },
            {
                icon: "📈",
                title: "Power BI CTS Prototype",
                description: "Interactive cost views with drilldowns by service and customer."
            },
            {
                icon: "🔄",
                title: "ERP→BI Automation Roadmap",
                description: "Designed a refresh pipeline to keep BI accurate without manual exports."
            }
        ],
        results: {
            metrics: [
                "Standardized cost reporting across all entities.",
                "Profitability insights available in seconds instead of hours."
            ],
            quote: "A clean clear dashboard showing exactly where every dollar is coming and going."
        }
    },
    chvac: {
        challenge: {
            long: "Leadership paused all existing-customer marketing after discovering major inaccuracies in the customer database. Without trusted segmentation or funnel tracking, any campaign risked sending irrelevant offers to the wrong households. The call center's booking performance was a black box.",
            short: "Marketing was shut down due to untrusted data and no visibility into the call funnel."
        },
        steps: [
            {
                icon: "🔧",
                title: "Data Rescue & Cleansing",
                description: "Cleaned/merged records across CRM, marketing, and call logs; verified history."
            },
            {
                icon: "🧠",
                title: "AI-Driven Segmentation",
                description: "Ranked high-ROI cohorts using recency, frequency, value, and service type."
            },
            {
                icon: "🎨",
                title: "Hyper-Personalized Campaigns",
                description: "Automated campaigns aligned to equipment age, seasonality, and needs."
            },
            {
                icon: "📞",
                title: "Call Funnel Mapping & KPIs",
                description: "Tracked contact→booking→completion; dashboards for agent and stage performance."
            }
        ],
        results: {
            metrics: [
                "Marketing confidence restored; targeted campaigns restarted.",
                "Millions in recoverable revenue cohorts identified and prioritized."
            ],
            quote: "Cassidy went from the inability to market to their existing customer base to a revolutionized AI powered hyper personalized marketing engine"
        }
    }
};

// Global observers
let sceneObserver = null;
let resultsObserver = null;

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Initialize floating stars background
    initFloatingStars();
    
    initCaseStudyNavigation();
    initRolodexNavigation();
    setupRolodexCards();
    initTouchScrolling();
    initScrollObservers();
    initScrollTimeline();
    loadCaseStudy('eotc');
    
    // Recalculate alignment on resize
    window.addEventListener('resize', function() {
        loadCaseStudy(state.activeCase); // Reload to update mobile/desktop content
    });
});

// Setup rolodex card positioning
function setupRolodexCards() {
    const cards = document.querySelectorAll('.card[data-case]');
    
    // Direct assignment - no complex logic
    if (cards[0]) cards[0].className = 'card active'; // EOTC
    if (cards[1]) cards[1].className = 'card next';   // TDT  
    if (cards[2]) cards[2].className = 'card prev';   // Cassidy
}

// Initialize rolodex card interactions

// Initialize case study navigation
function initCaseStudyNavigation() {
    const miniPicker = document.querySelector('.mini-picker');
    const prevBtn = document.querySelector('.nav.prev');
    const nextBtn = document.querySelector('.nav.next');
    
    // Mini picker buttons (only if mini-picker exists)
    if (miniPicker) {
        miniPicker.addEventListener('click', function(e) {
            if (e.target.matches('button[role="tab"]')) {
                const caseId = e.target.getAttribute('data-case');
                switchCase(caseId);
            }
        });
    }
    
    // Previous/Next buttons (only if they exist)
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            const cases = Object.keys(caseStudies);
            const currentIndex = cases.indexOf(state.activeCase);
            const prevIndex = currentIndex > 0 ? currentIndex - 1 : cases.length - 1;
            const prevCase = cases[prevIndex];
            switchCase(prevCase);
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            const cases = Object.keys(caseStudies);
            const currentIndex = cases.indexOf(state.activeCase);
            const nextIndex = currentIndex < cases.length - 1 ? currentIndex + 1 : 0;
            const nextCase = cases[nextIndex];
            switchCase(nextCase);
        });
    }
}

// Initialize rolodex card interactions
function initRolodexNavigation() {
    const cards = document.querySelectorAll('.card[data-case]');
    
    cards.forEach(card => {
        card.addEventListener('click', function() {
            const caseId = this.getAttribute('data-case');
            if (!this.classList.contains('active')) {
                switchCase(caseId);
                // Removed scrollToJourney() - no automatic scroll down
            }
        });
    });
}


// Update rolodex card positions
function updateRolodexPosition(activeCaseId) {
    const cards = document.querySelectorAll('.card[data-case]');
    
    // Simple direct assignment based on case
    if (activeCaseId === 'eotc') {
        if (cards[0]) cards[0].className = 'card active';
        if (cards[1]) cards[1].className = 'card next';
        if (cards[2]) cards[2].className = 'card prev';
    } else if (activeCaseId === 'tdt') {
        if (cards[0]) cards[0].className = 'card prev';
        if (cards[1]) cards[1].className = 'card active';
        if (cards[2]) cards[2].className = 'card next';
    } else if (activeCaseId === 'chvac') {
        if (cards[0]) cards[0].className = 'card next';
        if (cards[1]) cards[1].className = 'card prev';
        if (cards[2]) cards[2].className = 'card active';
    }
}

// Switch case study
function switchCase(caseId) {
    state.activeCase = caseId;
    state.activeNode = 1;
    state.bgMode = 'chaos';
    
    loadCaseStudy(caseId);
    updateActiveTab(caseId);
    updateRolodexPosition(caseId);
    resetJourney();
    updatePathVisuals();
    reconnectObservers();
    // Removed scrollToJourney() - no automatic scroll down
}

// Load case study data
function loadCaseStudy(caseId) {
    const caseData = caseStudies[caseId];
    if (!caseData) return;
    
    // Update challenge section
    const challengeCopy = document.querySelector('#challenge-section .copy');
    if (challengeCopy) {
        const isMobile = window.innerWidth <= 768;
        challengeCopy.textContent = isMobile ? caseData.challenge.short : caseData.challenge.long;
    }
    
    // Update steps section
    const stepsGrid = document.querySelector('#stepsGrid');
    if (stepsGrid) {
        stepsGrid.innerHTML = '';
        caseData.steps.forEach(step => {
            const stepCard = document.createElement('div');
            stepCard.className = 'step-card';
            stepCard.innerHTML = `
                <div class="step-icon">${step.icon}</div>
                <div class="step-content">
                    <div class="step-title">${step.title}</div>
                    <div class="step-description">${step.description}</div>
                </div>
            `;
            stepsGrid.appendChild(stepCard);
        });
    }
    
    // Update results section
    const metricsList = document.querySelector('#metricsList');
    if (metricsList) {
        metricsList.innerHTML = '';
        caseData.results.metrics.forEach(metric => {
            const metricItem = document.createElement('div');
            metricItem.className = 'metric-item';
            metricItem.innerHTML = `
                <div class="metric-value">${metric.split(' ')[0]}</div>
                <div class="metric-label">${metric.split(' ').slice(1).join(' ')}</div>
            `;
            metricsList.appendChild(metricItem);
        });
    }
    
    // Update quote - hide if empty
    const clientQuote = document.querySelector('#clientQuote');
    if (clientQuote) {
        if (caseData.results.quote && caseData.results.quote.trim() !== '') {
            clientQuote.textContent = caseData.results.quote;
            clientQuote.style.display = 'block';
        } else {
            clientQuote.style.display = 'none';
        }
    }
}

// Reset journey animations
function resetJourney() {
    // Remove is-visible from all reveal elements
    const revealElements = document.querySelectorAll('.reveal, .reveal-stagger');
    revealElements.forEach(element => {
        element.classList.remove('is-visible');
    });
}


// Update path visuals based on state (legacy - now handled by scroll timeline)
function updatePathVisuals() {
    // Timeline is now handled by scroll-driven system
    // This function is kept for compatibility but does nothing
}

// Initialize scroll observers
function initScrollObservers() {
    reconnectObservers();
}

// Reconnect observers
function reconnectObservers() {
    // Disconnect existing observers
    if (sceneObserver) {
        sceneObserver.disconnect();
    }
    if (resultsObserver) {
        resultsObserver.disconnect();
    }
    
    // Create scene observer (IntersectionObserver A)
    sceneObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.id;
                let sceneNumber = 1;
                
                // Map section IDs to scene numbers
                if (sectionId === 'cs-hero') {
                    sceneNumber = 1;
                    state.bgMode = 'chaos';
                } else if (sectionId === 'cs-rolodex') {
                    sceneNumber = 2;
                    state.bgMode = 'chaos';
                } else if (sectionId === 'challenge-section') {
                    sceneNumber = 3;
                    state.bgMode = 'chaos';
                } else if (sectionId === 'steps-section') {
                    sceneNumber = 4;
                    state.bgMode = 'transition';
                } else if (sectionId === 'results-section') {
                    sceneNumber = 5;
                    state.bgMode = 'clarity';
                }
                
                // Update state
                state.activeNode = sceneNumber;
                
                // Update visuals
                updatePathVisuals();
                
                // Reveal content for this scene only
                const revealElements = entry.target.querySelectorAll('.reveal, .reveal-stagger');
                revealElements.forEach(element => {
                    element.classList.add('is-visible');
                });
            }
        });
    }, {
        threshold: 0.5
    });
    
    // Create results observer (IntersectionObserver B)
    resultsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                state.bgMode = 'clarity';
                state.activeNode = 3;
                updatePathVisuals();
            }
        });
    }, {
        threshold: 0.5
    });
    
    // Observe all sections (hero, rolodex, and case sections)
    const allSections = document.querySelectorAll('#cs-hero, #cs-rolodex, .case-section');
    allSections.forEach(section => {
        sceneObserver.observe(section);
    });
    
    // Observe Results section for CLARITY mode
    const resultsSection = document.querySelector('#results-section');
    if (resultsSection) {
        resultsObserver.observe(resultsSection);
    }
}

// Scroll to journey section
function scrollToJourney() {
    const journeySection = document.querySelector('#cs-journey');
    if (journeySection) {
        journeySection.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Update active tab
function updateActiveTab(caseId) {
    const tabs = document.querySelectorAll('.mini-picker button[role="tab"]');
    tabs.forEach(tab => {
        tab.setAttribute('aria-selected', tab.getAttribute('data-case') === caseId);
    });
}



// Initialize Scroll-Driven Timeline
function initScrollTimeline() {
    console.log('initScrollTimeline called');
    const timelineContainer = document.getElementById('timeline-svg');
    if (!timelineContainer) {
        console.error('Timeline container not found');
        return;
    }
    
    console.log('Timeline container found, loading SVG...');
    
    // Load and inject SVG
    fetch('vertical-timeline.svg')
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.text();
        })
        .then(svgText => {
            console.log('SVG loaded successfully');
            timelineContainer.innerHTML = svgText;
            
            // Get the progress clip rect
            const progressClip = document.querySelector('#progressClip rect');
            if (!progressClip) {
                console.error('Progress clip rect not found');
                return;
            }
            
            console.log('Progress clip found:', progressClip);
            
            // Define sections and their positions
            const sections = [
                { element: document.querySelector('#cs-hero'), progress: 0 },
                { element: document.querySelector('#cs-rolodex'), progress: 0.25 },
                { element: document.querySelector('#challenge-section'), progress: 0.5 },
                { element: document.querySelector('#steps-section'), progress: 0.75 },
                { element: document.querySelector('#results-section'), progress: 1.0 }
            ].filter(section => section.element);
            
            // Rail height (from your SVG: 1360px total height)
            const railHeight = 1360;
            
            // Node positions in your SVG (cy values from the SVG)
            const nodePositions = [300, 560, 820, 1080, 1340]; // From your SVG
            const railStart = 120; // From your SVG
            
            // Update timeline progress based on current section
            function updateTimeline() {
                // Find which section is currently in view
                let currentSectionIndex = 0;
                
                sections.forEach((section, index) => {
                    if (section.element) {
                        const rect = section.element.getBoundingClientRect();
                        const isInView = rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2;
                        if (isInView) {
                            currentSectionIndex = index;
                        }
                    }
                });
                
                // Calculate target height to reach the current node
                let targetHeight = 0;
                if (currentSectionIndex < nodePositions.length) {
                    // Fill to the center of the current node (add node radius)
                    const nodeCenter = nodePositions[currentSectionIndex] - railStart;
                    const nodeRadius = 26; // From your SVG
                    targetHeight = nodeCenter + nodeRadius;
                } else {
                    // If beyond last node, fill to the end
                    targetHeight = railHeight;
                }
                
                // Smooth animation to target height
                const currentHeight = parseFloat(progressClip.getAttribute('height')) || 0;
                const heightDiff = targetHeight - currentHeight;
                
                if (Math.abs(heightDiff) > 1) {
                    // Animate smoothly to target
                    const newHeight = currentHeight + (heightDiff * 0.1); // Smooth interpolation
                    progressClip.setAttribute('height', newHeight);
                    
                    // Continue animating if not close enough
                    requestAnimationFrame(updateTimeline);
                } else {
                    // Snap to exact target
                    progressClip.setAttribute('height', targetHeight);
                }
                
                console.log(`Section ${currentSectionIndex + 1}/${sections.length}, Target: ${targetHeight}px, Current: ${currentHeight.toFixed(1)}px`);
            }
            
            // Use requestAnimationFrame for smooth updates
            let ticking = false;
            function requestTick() {
                if (!ticking) {
                    requestAnimationFrame(() => {
                        updateTimeline();
                        ticking = false;
                    });
                    ticking = true;
                }
            }
            
            // Passive scroll listener
            window.addEventListener('scroll', requestTick, { passive: true });
            
            // Also listen for scroll snap events
            window.addEventListener('scrollend', updateTimeline, { passive: true });
            
            // Initial update
            updateTimeline();
            
            // Update on resize
            window.addEventListener('resize', updateTimeline, { passive: true });
        })
        .catch(error => {
            console.error('Failed to load timeline SVG:', error);
            // Fallback: create a simple timeline
            timelineContainer.innerHTML = `
                <svg viewBox="0 0 12 500" xmlns="http://www.w3.org/2000/svg">
                    <line x1="6" y1="120" x2="6" y2="450" stroke="rgba(255,255,255,0.14)" stroke-width="4"/>
                    <circle cx="6" cy="120" r="12" fill="transparent" stroke="rgba(255,255,255,0.14)" stroke-width="3"/>
                    <circle cx="6" cy="200" r="12" fill="transparent" stroke="rgba(255,255,255,0.14)" stroke-width="3"/>
                    <circle cx="6" cy="280" r="12" fill="transparent" stroke="rgba(255,255,255,0.14)" stroke-width="3"/>
                    <circle cx="6" cy="360" r="12" fill="transparent" stroke="rgba(255,255,255,0.14)" stroke-width="3"/>
                    <circle cx="6" cy="440" r="12" fill="transparent" stroke="rgba(255,255,255,0.14)" stroke-width="3"/>
                </svg>
            `;
        });
}

// Initialize Floating Stars Background
function initFloatingStars() {
    const floatingStars = document.getElementById('floatingStars');
    if (!floatingStars) return;
    
    // Create 50 floating stars
    for (let i = 0; i < 50; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        // Position stars across the full page width and height
        star.style.left = Math.random() * 100 + '%';
        star.style.top = (Math.random() * 200 + 100) + '%';
        // Assign random animation type and timing
        const animationTypes = ['starFloat', 'starFloat2', 'starFloat3'];
        const randomAnimation = animationTypes[Math.floor(Math.random() * animationTypes.length)];
        star.style.animation = `${randomAnimation} ${Math.random() * 5 + 8}s linear infinite`;
        star.style.animationDelay = Math.random() * 3 + 's';
        floatingStars.appendChild(star);
    }
}

// Touch scrolling for rolodex cards - minimal addition
function initTouchScrolling() {
    const cardsContainer = document.querySelector('.cards');
    if (!cardsContainer) return;
    
    let isScrolling = false;
    let startX = 0;
    let scrollLeft = 0;
    
    // Mouse events for desktop
    cardsContainer.addEventListener('mousedown', (e) => {
        isScrolling = true;
        startX = e.pageX - cardsContainer.offsetLeft;
        scrollLeft = cardsContainer.scrollLeft;
        cardsContainer.style.cursor = 'grabbing';
    });
    
    cardsContainer.addEventListener('mouseleave', () => {
        isScrolling = false;
        cardsContainer.style.cursor = 'grab';
    });
    
    cardsContainer.addEventListener('mouseup', () => {
        isScrolling = false;
        cardsContainer.style.cursor = 'grab';
    });
    
    cardsContainer.addEventListener('mousemove', (e) => {
        if (!isScrolling) return;
        e.preventDefault();
        const x = e.pageX - cardsContainer.offsetLeft;
        const walk = (x - startX) * 2;
        cardsContainer.scrollLeft = scrollLeft - walk;
    });
    
    // Touch events for mobile
    cardsContainer.addEventListener('touchstart', (e) => {
        isScrolling = true;
        startX = e.touches[0].pageX - cardsContainer.offsetLeft;
        scrollLeft = cardsContainer.scrollLeft;
    });
    
    cardsContainer.addEventListener('touchend', () => {
        isScrolling = false;
    });
    
    cardsContainer.addEventListener('touchmove', (e) => {
        if (!isScrolling) return;
        e.preventDefault();
        const x = e.touches[0].pageX - cardsContainer.offsetLeft;
        const walk = (x - startX) * 2;
        cardsContainer.scrollLeft = scrollLeft - walk;
    });
    
    // Set initial cursor style
    cardsContainer.style.cursor = 'grab';
    cardsContainer.style.overflowX = 'auto';
    cardsContainer.style.scrollBehavior = 'smooth';
}


