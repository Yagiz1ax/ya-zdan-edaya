// --- ELEMENT SEÇİCİLER ---
const introScreen = document.getElementById('introScreen');
const startBtn = document.getElementById('startBtn');
const universe = document.getElementById('universe');
const envelope = document.getElementById('envelope');
const sealHeart = document.getElementById('sealHeart');
const letterBtn = document.getElementById('letterBtn');
const envelopeScene = document.getElementById('envelopeScene');
const galleryContainer = document.getElementById('galleryContainer');
const overlay = document.getElementById('overlay');
const polaroids = document.querySelectorAll('.polaroid');

// --- CANVAS ARKA PLAN ANIMASYONU ---
const canvas = document.getElementById('heartCanvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height + canvas.height;
        this.size = Math.random() * 15 + 5;
        this.speedY = Math.random() * 1.5 + 0.5;
        this.speedX = Math.sin(Math.random() * 2) * 0.5;
        this.opacity = Math.random() * 0.5 + 0.2;
        this.type = Math.random() > 0.4 ? 'heart' : 'sparkle';
    }
    update() {
        this.y -= this.speedY;
        this.x += this.speedX;
        if (this.y < -20) {
            this.y = canvas.height + 20;
            this.x = Math.random() * canvas.width;
        }
    }
    draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        if (this.type === 'heart') {
            ctx.fillStyle = '#ff4d6d';
            ctx.beginPath();
            let topY = this.y - this.size / 2;
            ctx.moveTo(this.x, topY + this.size / 4);
            ctx.bezierCurveTo(this.x + this.size / 2, topY, this.x + this.size, topY + this.size / 3, this.x, this.y + this.size / 1.2);
            ctx.bezierCurveTo(this.x - this.size, topY + this.size / 3, this.x - this.size / 2, topY, this.x, topY + this.size / 4);
            ctx.fill();
        } else {
            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size / 4, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }
}

function initParticles() {
    particles = [];
    for (let i = 0; i < 60; i++) { particles.push(new Particle()); }
}
function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animateParticles);
}
initParticles();
animateParticles();

// --- UYGULAMA AKIŞ KONTROLLERİ ---

// 1. Giriş Butonu Tıklama
startBtn.addEventListener('click', () => {
    introScreen.classList.add('hide');
    universe.classList.add('show');
});

// 2. Mühür Kalbe Tıklayıp Zarfı Açma
sealHeart.addEventListener('click', () => {
    envelope.classList.add('open');
});

// 3. Mektup Sayfalarını İlerletme
let currentPageNum = 1;
const totalPagesNum = 3;

letterBtn.addEventListener('click', () => {
    if (currentPageNum < totalPagesNum) {
        document.getElementById(`p${currentPageNum}`).classList.remove('active');
        currentPageNum++;
        document.getElementById(`p${currentPageNum}`).classList.add('active');
        
        if (currentPageNum === totalPagesNum) {
            letterBtn.innerHTML = "Bize Ait Dünyayı Aç ✨";
            letterBtn.style.background = "linear-gradient(135deg, #c9184a 0%, #ff124f 100%)";
        }
    } else {
        // Mektup Bitti: Zarfı uçur, galeriyi aç
        envelopeScene.classList.add('fade-out');
        setTimeout(() => {
            envelopeScene.style.display = 'none';
            galleryContainer.classList.add('active');
        }, 1000);
    }
});

// 4. Polaroid Fotoğraflara Tıklayınca Sinematik Zoom Yapma
polaroids.forEach(card => {
    card.addEventListener('click', (e) => {
        e.stopPropagation();
        if (card.classList.contains('zoom-active')) {
            closeZoom();
        } else {
            closeZoom(); // Önce açık kalmış olanı temizle
            card.classList.add('zoom-active');
            overlay.classList.add('active');
        }
    });
});

// Boşluğa tıklayınca fotoğrafı küçültme
overlay.addEventListener('click', closeZoom);

function closeZoom() {
    polaroids.forEach(c => c.classList.remove('zoom-active'));
    overlay.classList.remove('active');
}