import './assets/styles/main.css';
import { GlimmerTrail } from './components/ImageTrail.js';

const app = {
  init() {
    this.initTrail();
    this.initTitles();
  },

  initTrail() {
    // Array of premium images (public/images/...)
    const images = [
      '/images/abstract.png',
      '/images/nature.png',
      '/images/city.png'
    ];

    new GlimmerTrail({
      container: document.querySelector('#trail-container'),
      images: images,
      threshold: 80, // Lower is denser trail
    });
  },

  initTitles() {
    const title = document.querySelector('.hero-title');
    if (title) {
        const chars = title.textContent.split('');
        title.innerHTML = chars.map(char => `<span class="char">${char === ' ' ? '&nbsp;' : char}</span>`).join('');
        
        gsap.from('.char', {
            y: 50,
            opacity: 0,
            stagger: 0.1,
            ease: "power4.out",
            duration: 1.5,
            delay: 0.2
        });
        
        gsap.to('.char', {
            y: -10,
            duration: 2,
            repeat: -1,
            yoyo: true,
            stagger: 0.05,
            ease: "sine.inOut"
        });
    }
  }
};

document.addEventListener('DOMContentLoaded', () => app.init());
