class NebulaEffect {
    constructor() {
        // Clear any existing canvas
        const oldCanvas = document.getElementById('nebulaCanvas');
        if (oldCanvas) {
            oldCanvas.remove();
        }

        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.canvas.id = 'nebulaCanvas';
        document.body.insertBefore(this.canvas, document.body.firstChild);
        
        // Basic setup
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.particles = [];
        this.mousePos = { x: 0, y: 0 };
        this.isLightTheme = false;

        // Movement parameters
        this.isDragging = false;
        this.dragStart = { x: 0, y: 0 };
        this.lastMousePos = { x: 0, y: 0 };
        this.velocity = { x: 0, y: 0 };
        this.damping = 0.95;
        this.mouseSensitivity = 0.5;

        // Visual parameters
        this.scale = 0.6;
        this.particleCount = 40;
        this.baseOpacity = 0.8;
        this.blurAmount = '4px';
        this.glowStrength = 1.2;

        this.init();
        this.setupEventListeners();
        this.checkTheme();
    }

    init() {
        this.setupCanvas();
        this.createParticles();
        this.animate();
    }

    setupCanvas() {
        this.canvas.width = this.width;
        this.canvas.height = this.height;
        this.canvas.style.position = 'fixed';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.zIndex = '-1';
        this.canvas.style.opacity = this.baseOpacity;
        this.canvas.style.filter = `blur(${this.blurAmount}) contrast(1.1) brightness(1.1)`;
        this.canvas.style.pointerEvents = 'all';
        this.canvas.style.cursor = 'grab';
    }

    setupEventListeners() {
        // Single event listener for mouse down
        this.canvas.addEventListener('mousedown', (e) => {
            if (!this.isLightTheme) {
                this.isDragging = true;
                this.dragStart = { x: e.clientX, y: e.clientY };
                this.lastMousePos = { x: e.clientX, y: e.clientY };
                this.canvas.style.cursor = 'grabbing';
            }
        });

        // Single event listener for mouse move
        document.addEventListener('mousemove', (e) => {
            this.mousePos = { x: e.clientX, y: e.clientY };
            
            if (this.isDragging && !this.isLightTheme) {
                const dx = (e.clientX - this.lastMousePos.x) * this.mouseSensitivity;
                const dy = (e.clientY - this.lastMousePos.y) * this.mouseSensitivity;
                
                this.velocity.x += dx;
                this.velocity.y += dy;
                
                this.lastMousePos = { x: e.clientX, y: e.clientY };
            }
        });

        // Single event listener for mouse up
        document.addEventListener('mouseup', () => {
            this.isDragging = false;
            this.canvas.style.cursor = 'grab';
        });

        // Theme change observer
        const observer = new MutationObserver(() => this.checkTheme());
        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['data-theme']
        });

        // Window resize
        window.addEventListener('resize', () => {
            this.width = window.innerWidth;
            this.height = window.innerHeight;
            this.setupCanvas();
        });
    }

    // ... rest of existing code ...
}

// Initialize only once when document is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.nebulaEffect = new NebulaEffect();
});
