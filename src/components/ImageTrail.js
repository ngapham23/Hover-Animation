import gsap from 'gsap';
import { BlingEffect } from '../utils/Bling.js';


export class GlimmerTrail {
  constructor(options = {}) {
    this.container = options.container || document.body;
    this.images = options.images || [];
    this.threshold = options.threshold || 120; // Distance to move before spawning
    this.maxItems = options.maxItems || 15;
    
    this.bling = new BlingEffect();
    
    this.mouse = { x: 0, y: 0 };

    this.lastPos = { x: 0, y: 0 };
    this.distance = 0;
    this.currentIndex = 0;
    this.items = [];
    
    this.init();
  }

  init() {
    this.createCursor();
    this.bindEvents();
    this.tick();
  }

  createCursor() {
    this.cursor = document.createElement('div');
    this.cursor.className = 'custom-cursor';
    document.body.appendChild(this.cursor);
    
    this.cursorSetter = {
      x: gsap.quickSetter(this.cursor, "x", "px"),
      y: gsap.quickSetter(this.cursor, "y", "px")
    };
  }

  bindEvents() {
    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
      
      const dx = this.mouse.x - this.lastPos.x;
      const dy = this.mouse.y - this.lastPos.y;
      this.distance += Math.sqrt(dx * dx + dy * dy);
      
      if (this.distance > this.threshold) {
        this.spawn(this.mouse.x, this.mouse.y);
        this.distance = 0;
        this.lastPos.x = this.mouse.x;
        this.lastPos.y = this.mouse.y;
      }
    });
  }

  spawn(x, y) {
    const item = document.createElement('div');
    item.className = 'trail-item';
    
    // Pick next image
    const imgUrl = this.images[this.currentIndex];
    item.style.backgroundImage = `url(${imgUrl})`;
    
    this.container.appendChild(item);
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
    
    const dx = x - this.lastPos.x;
    const dy = y - this.lastPos.y;
    const angle = Math.atan2(dy, dx) * (180 / Math.PI);
    const rotation = angle + 90; // Align with direction of movement
    const scale = gsap.utils.random(0.8, 1.2);
    
    // Animation
    gsap.set(item, {
      x: x - 140,
      y: y - 200,
      scale: 0.5,
      opacity: 0,
      rotation: rotation
    });

    const tl = gsap.timeline({
      onComplete: () => {
        item.remove();
      }
    });

    tl.to(item, {
      opacity: 1,
      scale: scale,
      duration: 0.4,
      ease: "power2.out"
    })
    .to(item, {
      y: "+=150", // Drift down
      opacity: 0,
      scale: 0.8,
      duration: 1.2,
      delay: 0.2, // Hold slightly
      ease: "power2.inOut"
    });

    // Bling Sparkles
    this.bling.spawn(x, y);
  }


  tick() {
    gsap.ticker.add(() => {
        this.cursorSetter.x(this.mouse.x - 10);
        this.cursorSetter.y(this.mouse.y - 10);
    });
  }
}
