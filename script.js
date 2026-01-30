document.addEventListener("DOMContentLoaded", () => {
    // 1. Diamond Sparkle Canvas
    const canvas = document.getElementById('diamondCanvas');
    const ctx = canvas.getContext('2d');
    let particles = [];

    const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };

    class Sparkle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.speedY = Math.random() * 0.5 - 0.25;
            this.opacity = Math.random();
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.opacity < 1) this.opacity += 0.01;
        }
        draw() {
            ctx.fillStyle = `rgba(212, 175, 55, ${this.opacity})`; // Gold Sparkles
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    const init = () => {
        for(let i=0; i<50; i++) particles.push(new Sparkle());
    };

    const animate = () => {
        ctx.clearRect(0,0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resize);
    resize(); init(); animate();

    // 2. Reveal on Scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('show');
        });
    }, { threshold: 0.1 });
    document.querySelectorAll('section').forEach(s => observer.observe(s));

    // 3. Music Control
    const music = document.getElementById('bg-music');
    const btn = document.getElementById('music-toggle');
    btn.addEventListener('click', () => {
        if (music.paused) {
            music.play();
            document.getElementById('music-status').innerText = 'NOW_PLAYING: Campfire';
        } else {
            music.pause();
            document.getElementById('music-status').innerText = 'PAUSED';
        }
    });
});