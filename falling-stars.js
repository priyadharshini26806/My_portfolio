class GardenParticles {
    constructor() {
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.canvas.id = 'starsCanvas';
        document.body.insertBefore(this.canvas, document.body.firstChild);
        
        this.particles = [];
        this.leaves = [];
        this.isLightTheme = document.documentElement.getAttribute('data-theme') === 'light';
        this.numberOfStars = 50; // Increased number for more sparkles
        this.mousePos = { x: 0, y: 0 };
        this.angle = 45; // Fixed 45-degree angle for all stars
        this.pixieDust = [];
        this.lastMousePos = { x: 0, y: 0 };
        this.isMouseActive = true; // Add flag for mouse effect
        this.mouseSpeed = 0;
        this.mouseSpeedTarget = 0;
        this.lastMousePos = { x: 0, y: 0 };
        this.mousePos = { x: 0, y: 0 };
        this.particleHistory = [];
        this.maxParticleHistory = 5;
        this.mouseOffset = { x: 0, y: 0 };
        this.parallaxStrength = 0.02; // Controls how much particles move
        
        this.init();
        this.setupEventListeners();
    }

    init() {
        this.setupCanvas();
        this.createStars();
        this.animate();
    }

    setupCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.canvas.style.position = 'fixed';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.zIndex = '-2';
        this.canvas.style.background = 'radial-gradient(ellipse at bottom, #1B2735 0%, #090A0F 100%)';
    }

    createStars() {
        for (let i = 0; i < this.numberOfStars; i++) {
            this.particles.push(this.createParticle(
                Math.random() * this.canvas.width,
                Math.random() * this.canvas.height
            ));
        }
    }

    createParticle(x, y) {
        if (this.isLightTheme) {
            return {
                x,
                y,
                size: Math.random() * 3 + 1,
                speedX: Math.random() * 2 - 1,
                speedY: Math.random() * 2 - 1,
                color: this.getGardenColor(),
                rotation: Math.random() * 360,
                rotationSpeed: Math.random() * 2 - 1,
                opacity: Math.random() * 0.5 + 0.5
            };
        } else {
            return {
                x,
                y,
                baseX: x, // Original position
                baseY: y, // Original position
                size: Math.random() * 0.5 + 0.2, // Smaller size for sparkles
                twinkleSpeed: Math.random() * 0.03 + 0.01, // Speed of twinkling
                twinklePhase: Math.random() * Math.PI * 2, // Random start phase
                color: this.getStarColor(),
                alpha: Math.random() * 0.5 + 0.5,
                pulseSize: Math.random() * 0.3 + 0.1, // Size variation for pulsing
                moveSpeed: Math.random() * 0.2 + 0.1 // Random movement speed
            };
        }
    }

    getStarColor() {
        const colors = [
            'rgba(110, 0, 255, 1)',    // Brighter Purple
            'rgba(255, 0, 153, 1)',    // Brighter Pink
            'rgba(0, 255, 255, 1)',    // Brighter Cyan
            'rgba(255, 255, 255, 1)'   // Pure White
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    getGardenColor() {
        const colors = [
            'rgba(46, 125, 50, 0.7)',    // Forest green
            'rgba(76, 175, 80, 0.7)',    // Green
            'rgba(129, 199, 132, 0.7)',  // Light green
            'rgba(165, 214, 167, 0.7)'   // Pale green
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    setupEventListeners() {
        window.addEventListener('resize', () => this.setupCanvas());
        
        // Update to track mouse across entire document
        document.addEventListener('mousemove', (e) => {
            if (!this.isMouseActive) return;
            
            const currentPos = { x: e.clientX, y: e.clientY };
            const dx = currentPos.x - this.lastMousePos.x;
            const dy = currentPos.y - this.lastMousePos.y;
            
            // Calculate mouse speed and smooth it
            this.mouseSpeedTarget = Math.sqrt(dx * dx + dy * dy);
            this.mouseSpeed += (this.mouseSpeedTarget - this.mouseSpeed) * 0.1;

            // Update particle history for trail effect
            this.particleHistory.unshift({ x: currentPos.x, y: currentPos.y });
            if (this.particleHistory.length > this.maxParticleHistory) {
                this.particleHistory.pop();
            }

            // Create particles based on mouse speed
            if (this.mouseSpeed > 0.1) {
                const particleCount = Math.min(Math.floor(this.mouseSpeed / 2), 3);
                for (let i = 0; i < particleCount; i++) {
                    this.createPixieDust(
                        currentPos.x - (dx * (i / particleCount)),
                        currentPos.y - (dy * (i / particleCount))
                    );
                }
            }

            this.lastMousePos = currentPos;
        });

        // Add mousemove event for parallax effect
        document.addEventListener('mousemove', (e) => {
            const centerX = window.innerWidth / 2;
            const centerY = window.innerHeight / 2;
            
            // Calculate offset from center
            this.mouseOffset.x = (e.clientX - centerX) * this.parallaxStrength;
            this.mouseOffset.y = (e.clientY - centerY) * this.parallaxStrength;
        });

        // Add event listeners for sections
        document.querySelectorAll('section').forEach(section => {
            section.addEventListener('mouseenter', () => {
                this.isMouseActive = true;
            });
        });

        // Optional: Disable effect on certain elements
        document.querySelectorAll('a, button, input, textarea').forEach(element => {
            element.addEventListener('mouseenter', (e) => {
                e.stopPropagation();
                this.isMouseActive = false;
            });
            
            element.addEventListener('mouseleave', (e) => {
                e.stopPropagation();
                this.isMouseActive = true;
            });
        });
    }

    createPixieDust(x, y) {
        const baseAngle = Math.random() * Math.PI * 2;
        const particleCount = 3; // Reduced for cleaner look
        const speedMultiplier = Math.min(this.mouseSpeed / 10, 2);
        
        for (let i = 0; i < particleCount; i++) {
            const angle = baseAngle + (Math.random() - 0.5) * 0.5;
            const speed = (Math.random() * 1 + 0.5) * speedMultiplier;
            const size = Math.random() * 0.4 + 0.2; // Smaller particles
            
            this.pixieDust.push({
                x,
                y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                size,
                color: this.getStarColor(),
                life: 1.0,
                sparkleTimer: 0,
                sparkleInterval: Math.random() * 10 + 5, // Faster sparkle
                isSparkle: false,
                opacity: Math.random() * 0.3 + 0.7, // Higher base opacity
                initialSpeed: speed
            });
        }
    }

    drawPixieDust(particle) {
        this.ctx.save();
        
        // Update sparkle state with smooth transition
        particle.sparkleTimer++;
        if (particle.sparkleTimer > particle.sparkleInterval) {
            particle.isSparkle = !particle.isSparkle;
            particle.sparkleTimer = 0;
        }

        const fadeRatio = particle.sparkleTimer / particle.sparkleInterval;
        const sparkleOpacity = particle.isSparkle ? 
            Math.sin(fadeRatio * Math.PI) : 
            Math.cos(fadeRatio * Math.PI);

        // Draw main particle
        this.ctx.beginPath();
        this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        
        const alpha = particle.life * particle.opacity;
        this.ctx.fillStyle = particle.color.replace('1)', `${alpha})`);
        
        // Enhanced glow effect
        this.ctx.shadowColor = particle.color;
        this.ctx.shadowBlur = (particle.isSparkle ? 8 : 4) * sparkleOpacity;
        this.ctx.fill();

        // Draw connecting lines between particles for trail effect
        if (this.particleHistory.length > 1) {
            this.ctx.beginPath();
            this.ctx.moveTo(particle.x, particle.y);
            
            for (let i = 0; i < Math.min(3, this.particleHistory.length - 1); i++) {
                const point = this.particleHistory[i];
                this.ctx.lineTo(point.x, point.y);
            }
            
            this.ctx.strokeStyle = particle.color.replace('1)', `${alpha * 0.3})`);
            this.ctx.lineWidth = particle.size * 0.5;
            this.ctx.stroke();
        }

        this.ctx.restore();
    }

    updatePixieDust() {
        for (let i = this.pixieDust.length - 1; i >= 0; i--) {
            const particle = this.pixieDust[i];
            
            // Smooth deceleration
            const speedDecay = 0.97;
            particle.vx *= speedDecay;
            particle.vy *= speedDecay;
            
            // Add subtle gravity and drift
            particle.vy += 0.02;
            particle.vx += (Math.random() - 0.5) * 0.01;
            
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            // Smooth life reduction based on initial speed
            particle.life -= 0.01 + (particle.initialSpeed * 0.005);

            if (particle.life <= 0) {
                this.pixieDust.splice(i, 1);
            }
        }
    }

    drawStar(star) {
        if (this.isLightTheme) {
            this.drawParticle(star);
        } else {
            this.ctx.save();
            
            // Update twinkle effect
            star.twinklePhase += star.twinkleSpeed;
            const twinkle = Math.sin(star.twinklePhase) * 0.5 + 0.5;
            const currentSize = star.size + (star.pulseSize * twinkle);
            const currentAlpha = star.alpha * (0.5 + twinkle * 0.5);

            // Draw sparkle
            this.ctx.beginPath();
            this.ctx.translate(star.x, star.y);
            
            // Draw sparkle cross
            for (let i = 0; i < 2; i++) {
                this.ctx.rotate(Math.PI / 4);
                this.ctx.beginPath();
                this.ctx.moveTo(-currentSize * 2, 0);
                this.ctx.lineTo(currentSize * 2, 0);
                this.ctx.strokeStyle = star.color.replace('1)', `${currentAlpha * 0.5})`);
                this.ctx.lineWidth = currentSize * 0.5;
                this.ctx.lineCap = 'round';
                this.ctx.stroke();
            }

            // Add center glow
            const gradient = this.ctx.createRadialGradient(0, 0, 0, 0, 0, currentSize * 2);
            gradient.addColorStop(0, star.color.replace('1)', `${currentAlpha})`));
            gradient.addColorStop(1, star.color.replace('1)', '0)'));

            this.ctx.beginPath();
            this.ctx.arc(0, 0, currentSize, 0, Math.PI * 2);
            this.ctx.fillStyle = gradient;
            
            // Add glow effect
            this.ctx.shadowColor = star.color;
            this.ctx.shadowBlur = currentSize * 2;
            this.ctx.fill();

            this.ctx.restore();
        }
    }

    updateStar(star) {
        if (this.isLightTheme) {
            this.updateParticle(star);
        } else {
            // Update twinkle effect
            star.twinklePhase += star.twinkleSpeed;

            // Add gentle floating motion
            const time = Date.now() * 0.001;
            const floatX = Math.sin(time * star.moveSpeed + star.baseX) * 1;
            const floatY = Math.cos(time * star.moveSpeed + star.baseY) * 1;

            // Apply parallax effect based on mouse position
            star.x = star.baseX + floatX + (this.mouseOffset.x * (star.size * 2));
            star.y = star.baseY + floatY + (this.mouseOffset.y * (star.size * 2));

            // Wrap around edges with smooth transition
            if (star.x < -50) star.baseX = this.canvas.width + 50;
            if (star.x > this.canvas.width + 50) star.baseX = -50;
            if (star.y < -50) star.baseY = this.canvas.height + 50;
            if (star.y > this.canvas.height + 50) star.baseY = -50;

            // Update base position slowly
            star.baseX += (Math.random() - 0.5) * 0.1;
            star.baseY += (Math.random() - 0.5) * 0.1;
        }
    }

    drawParticle(particle) {
        if (this.isLightTheme) {
            this.ctx.save();
            this.ctx.translate(particle.x, particle.y);
            this.ctx.rotate(particle.rotation * Math.PI / 180);
            this.ctx.fillStyle = particle.color;
            this.ctx.globalAlpha = particle.opacity;
            
            // Draw leaf shape
            this.ctx.beginPath();
            this.ctx.moveTo(0, -particle.size);
            this.ctx.bezierCurveTo(
                particle.size, -particle.size,
                particle.size, particle.size,
                0, particle.size
            );
            this.ctx.bezierCurveTo(
                -particle.size, particle.size,
                -particle.size, -particle.size,
                0, -particle.size
            );
            this.ctx.fill();
            this.ctx.restore();
        } else {
            // ...existing star drawing code...
        }
    }

    updateParticle(particle) {
        if (this.isLightTheme) {
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            particle.rotation += particle.rotationSpeed;
            
            // Gentle floating motion
            particle.x += Math.sin(Date.now() * 0.001) * 0.5;
            particle.y += Math.cos(Date.now() * 0.001) * 0.5;
            
            // Reset position when out of bounds
            if (particle.x < -50) particle.x = this.canvas.width + 50;
            if (particle.x > this.canvas.width + 50) particle.x = -50;
            if (particle.y < -50) particle.y = this.canvas.height + 50;
            if (particle.y > this.canvas.height + 50) particle.y = -50;
        } else {
            // ...existing star update code...
        }
    }

    animate() {
        this.ctx.fillStyle = 'rgba(9, 10, 15, 0.3)'; // Adjusted for better sparkle visibility
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw background sparkles
        this.particles.forEach(star => {
            this.updateStar(star);
            this.drawStar(star);
        });

        // Draw pixie dust mouse effect
        this.updatePixieDust();
        this.pixieDust.forEach(particle => {
            this.drawPixieDust(particle);
        });

        requestAnimationFrame(() => this.animate());
    }
}

// Initialize the effect
const particles = new GardenParticles();
