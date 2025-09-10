// Simple Hover Expansion System
console.log('Script loading...');

document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded');
    
    const field = document.getElementById('gravitationalField');
    if (!field) {
        console.log('Field not found');
        return;
    }
    
    console.log('Field found, initializing...');
    
    const tiles = document.querySelectorAll('.gravitational-tile');
    const clickIndicator = document.querySelector('.click-indicator');
    console.log('Found', tiles.length, 'tiles');
    
    // Functions to show/hide click indicator
    function hideClickIndicator() {
        if (clickIndicator) {
            clickIndicator.style.opacity = '0';
            clickIndicator.style.visibility = 'hidden';
        }
    }
    
    function showClickIndicator() {
        if (clickIndicator) {
            clickIndicator.style.opacity = '1';
            clickIndicator.style.visibility = 'visible';
        }
    }
    
    // Set up each tile
    tiles.forEach((tile, index) => {
        console.log('Setting up tile', index);
        
        // Make sure tile is visible and clickable
        tile.style.cursor = 'pointer';
        tile.style.pointerEvents = 'auto';
        tile.style.position = 'relative';
        tile.style.zIndex = '10';
        tile.style.transition = 'transform 0.25s ease-out, scale 0.25s ease-out';
        
        // Add click to expand/close
        tile.addEventListener('click', function() {
            console.log('Tile clicked:', index);
            
            // Close all tiles first
            tiles.forEach(t => {
                t.classList.remove('expanded');
                t.setAttribute('aria-expanded', 'false');
            });
            
            // If this tile wasn't expanded, expand it
            if (!tile.classList.contains('expanded')) {
                tile.classList.add('expanded');
                tile.setAttribute('aria-expanded', 'true');
                hideClickIndicator();
                console.log('Tile expanded by click');
            } else {
                showClickIndicator();
                console.log('Tile closed by click');
            }
        });
        
        // Add close button functionality
        const closeButton = tile.querySelector('.close-button');
        if (closeButton) {
            closeButton.addEventListener('click', function(e) {
                e.stopPropagation(); // Prevent tile click
                tile.classList.remove('expanded');
                tile.setAttribute('aria-expanded', 'false');
                showClickIndicator();
                console.log('Tile closed by close button');
            });
        }
    });
    
    // Create stars
    const starfield = document.getElementById('starfield');
    if (starfield) {
        console.log('Creating stars...');
        for (let i = 0; i < 50; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            star.style.position = 'absolute';
            star.style.width = '2px';
            star.style.height = '2px';
            star.style.background = '#E6E8F2';
            star.style.borderRadius = '50%';
            star.style.left = Math.random() * 100 + '%';
            star.style.top = Math.random() * 100 + '%';
            star.style.opacity = '0.3';
            star.style.animation = `starFloat ${15 + Math.random() * 10}s linear infinite`;
            star.style.animationDelay = Math.random() * 20 + 's';
            starfield.appendChild(star);
        }
        console.log('Stars created');
    }
    
    // Add click outside to close
    document.addEventListener('click', function(e) {
        const isTile = e.target.closest('.gravitational-tile');
        if (!isTile) {
            tiles.forEach(tile => {
                tile.classList.remove('expanded');
                tile.setAttribute('aria-expanded', 'false');
            });
            showClickIndicator();
            console.log('All tiles closed by clicking outside');
        }
    });
    
    console.log('Setup complete');
});

console.log('Script loaded');