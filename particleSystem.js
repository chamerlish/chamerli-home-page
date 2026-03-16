
// === CANVAS SETUP ===
const canvas = document.getElementById('particleCanvas');
const ctx    = canvas.getContext('2d');
let width  = canvas.width  = window.innerWidth;
let height = canvas.height = window.innerHeight;
window.addEventListener('resize', () => {
	width  = canvas.width  = window.innerWidth;
	height = canvas.height = window.innerHeight;
});

// === PARTICLE CLASS ===
class Particle {
	constructor(spriteFn, fallMode, stackAtBottom, modeIndex) {
		this.spriteFn     = spriteFn;
		this.fallMode     = fallMode;
		this.stackAtBottom= stackAtBottom;
		this.modeIndex    = modeIndex;
		this.footerY      = height - 50;
		this.reset();
	}

	reset() {
		this.x      = Math.random() * width;
		this.y      = Math.random() * -height;
		this.size   = 20 + Math.random() * 20;
		this.speedY = 0.5 + Math.random() * 1.5;
		this.driftA = Math.random() * 1.5 + 0.5;
		this.driftθ = Math.random() * Math.PI * 2;
		this.rot    = Math.random() * 360;
		this.rotSpd = (Math.random() - 0.5) * 2;
		this.sprite = this.spriteFn();
		this.landed = false;
		this.opacity= 1;
		this.timer  = 0;
	}

	update() {
	// if this emitter’s mode ≠ current, do nothing
	if (window.currentMode !== this.modeIndex) return;

	if (this.landed) {
		this.timer++;
		if (this.timer > 180) { // ~3s
		this.opacity -= 0.02;
		if (this.opacity <= 0) this.reset();
		}
		return;
	}

	// falling
	this.y += this.speedY;
	if (this.fallMode === 'drift') {
		this.x += Math.sin(this.driftθ) * this.driftA;
		this.driftθ += 0.01;
	}
	this.rot += this.rotSpd;

	// stacking
	if (this.stackAtBottom && this.y + this.size/2 >= this.footerY) {
		this.y = this.footerY - this.size/2;
		this.landed = true;
	}
	// straight-fall wrap
	else if (!this.stackAtBottom && this.y > height + this.size) {
		this.reset();
		this.y = -this.size;
	}
	}

	draw() {
		if (window.currentMode !== this.modeIndex) return;
			ctx.save();
			ctx.globalAlpha = this.opacity;
			ctx.translate(this.x, this.y);
			ctx.rotate(this.rot * Math.PI / 180);
			ctx.drawImage(this.sprite, -this.size/2, -this.size/2, this.size, this.size);
			ctx.restore();
	}
}

// === EMITTER MANAGEMENT ===
const emitters = [];

/**
 * @param {Object} opts
 * @param {() => HTMLImageElement} opts.sprite
 * @param {'drift'|'straight'} opts.fallMode
 * @param {boolean} opts.stackAtBottom
 * @param {number} opts.modeIndex   // 0–3
 * @param {number} [opts.count=100]
 */
function startParticleEffect({ sprite, fallMode, stackAtBottom, modeIndex, count = 100 }) {
	const particles = [];
	for (let i = 0; i < count; i++) {
	particles.push(new Particle(sprite, fallMode, stackAtBottom, modeIndex));
	}
	emitters.push({ particles, modeIndex });
	console.log(`Emitter for mode ${modeIndex} started with ${count} particles`);
}

// === MAIN ANIMATION LOOP ===
function animate() {
	ctx.clearRect(0, 0, width, height);
	for (const { particles } of emitters) {
	for (const p of particles) {
		p.update();
		p.draw();
	}
	}
	requestAnimationFrame(animate);
}
animate();


window.currentMode = 0; // default
const leafImg   = new Image(), flowerImg = new Image();
leafImg.src     = 'https://i.imgur.com/1N9RgZB.png';
flowerImg.src   = 'https://i.imgur.com/EdW1ddJ.png';
Promise.all([leafImg, flowerImg].map(i => new Promise(r => i.onload = r)))
	.then(() => {
	// mode 0: drifting leaves that stack
	startParticleEffect({
		sprite: () => leafImg,
		fallMode: 'drift',
		stackAtBottom: true,
		modeIndex: 0,
		count: 60
	});
	// mode 2: straight-falling flowers (no stack)
	startParticleEffect({
		sprite: () => flowerImg,
		fallMode: 'straight',
		stackAtBottom: false,
		modeIndex: 2,
		count: 40
	});
	});

// Whenever you change window.currentMode, only that emitter will be active:
document.getElementById('modeSwitcher').addEventListener('click', () => {
	window.currentMode = (window.currentMode + 1) % 4;
	console.log('Switched to mode', window.currentMode);
});