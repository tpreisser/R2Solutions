# R² Solutions Website

A modern, AI-themed website for R² Solutions featuring advanced animations, the classic Galaga arcade game, and a futuristic design that emphasizes AI and automation capabilities.

## Features

### 🎮 **Galaga Game Integration**
- Classic arcade game embedded in the "Why Us" page using the [CSS Galaga implementation](https://github.com/technogeek00/css-galaga?tab=readme-ov-file)
- AI-themed enhancements and modern styling
- Score tracking and high score persistence
- Responsive controls (keyboard and mouse)

### 🚀 **AI-First Design**
- Subtle floating stars background with smooth animations
- Sophisticated logo animations with AI First and R² Solutions logos
- Liquid glass hover effects and advanced transitions
- Futuristic gradient backgrounds and sophisticated animations
- Interactive hover effects with complex cubic-bezier curves

### 📱 **Modern Web Technologies**
- Responsive design for all devices
- Smooth page transitions
- Scroll-triggered animations
- Mobile-friendly navigation
- CSS Grid and Flexbox layouts

### 🎨 **Visual Enhancements**
- Custom color scheme with CSS variables
- Sophisticated animations using cubic-bezier(0.68, -0.55, 0.265, 1.55)
- Liquid glass hover effects and advanced card animations
- Subtle floating stars and particle systems
- Professional typography with Inter font
- Snappy page transitions with complex transforms

## Pages

1. **Home** - Hero section with AI First and R² Solutions logos, company content from [r2solutions.ai](https://r2solutions.ai)
2. **What We Do** - Detailed service offerings
3. **Why Us** - Company information from [r2solutions.ai/why-us](https://r2solutions.ai/why-us) + Galaga game
4. **Our Work** - AI agents showcase and case studies
5. **Contact** - Contact form and information

## AI Agents Featured

- **Piper** - Accounts Payable Specialist
- **Cai** - Financial Close & Insights Analyst
- **Lex** - Contract & Deal Analyst
- **Tess** - Talent Scout
- **Axel** - Executive Assistant & Scheduler
- **Gio** - Growth Marketer
- **Rico** - Risk Officer & Compliance

## Setup Instructions

### Prerequisites
- Python 3.x (for local development server)
- Modern web browser

### Local Development
1. Clone or download the project files
2. Navigate to the project directory
3. Start a local server:
   ```bash
   python3 -m http.server 8000
   ```
4. Open your browser and go to `http://localhost:8000`

### File Structure
```
R2 Website/
├── index.html          # Home page
├── what-we-do.html     # Services page
├── why-us.html         # About + Galaga game
├── contact.html        # Contact page
├── styles.css          # Main stylesheet
├── transitions.css     # Animation styles
├── main.js            # Main JavaScript
├── galaga.js          # Galaga game logic
├── logo.png           # Company logo
└── README.md          # This file
```

## Game Controls

- **Movement**: Arrow keys (← →) or mouse
- **Shoot**: Spacebar
- **Pause**: ESC key
- **Objective**: Destroy all enemies to advance levels

## Customization

### Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #8b5cf6;
    --accent-color: #06b6d4;
    /* ... more variables */
}
```

### Animations
- Neural network effects in `main.js`
- Page transitions in `transitions.js`
- Game logic in `galaga.js`

## Browser Compatibility

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## Performance Notes

- Optimized animations using CSS transforms
- Efficient game loop with requestAnimationFrame
- Lazy loading of animations via Intersection Observer
- Minimal DOM manipulation for smooth performance

## Future Enhancements

- [ ] Add more AI agent details
- [ ] Implement contact form functionality
- [ ] Add blog/news section
- [ ] Enhanced mobile game controls
- [ ] Analytics integration
- [ ] SEO optimization

## License

© 2025 R² Solutions - All Rights Reserved

---

Built with modern web technologies and a focus on AI-first design principles.
