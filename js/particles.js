/* ==========================================================================
   HERO INTERACTIVE NODE SYSTEM (PARTICLES)
   Author: Matheus Oliveira da Silva
   ========================================================================== */

class NodeSystem {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    
    this.ctx = this.canvas.getContext('2d');
    this.nodes = [];
    this.numberOfNodes = 40;
    this.mouse = { x: null, y: null, radius: 150 };

    this.init();
    this.animate();

    window.addEventListener('resize', () => this.resize());
    window.addEventListener('mousemove', (e) => this.mousemove(e));
    window.addEventListener('mouseleave', () => this.mouseleave());
  }

  init() {
    this.resize();
    this.createNodes();
  }

  resize() {
    const parent = this.canvas.parentElement;
    this.canvas.width = parent.clientWidth;
    this.canvas.height = parent.clientHeight;
  }

  createNodes() {
    this.nodes = [];
    for (let i = 0; i < this.numberOfNodes; i++) {
      const radius = Math.random() * 2 + 1;
      const x = Math.random() * (this.canvas.width - radius * 2) + radius;
      const y = Math.random() * (this.canvas.height - radius * 2) + radius;
      const vx = (Math.random() - 0.5) * 0.8;
      const vy = (Math.random() - 0.5) * 0.8;
      // Curated neon colors
      const color = Math.random() > 0.5 ? '#06b6d4' : '#a855f7'; 
      
      this.nodes.push({ x, y, radius, vx, vy, color, originalRadius: radius });
    }
  }

  mousemove(e) {
    const rect = this.canvas.getBoundingClientRect();
    this.mouse.x = e.clientX - rect.left;
    this.mouse.y = e.clientY - rect.top;
  }

  mouseleave() {
    this.mouse.x = null;
    this.mouse.y = null;
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // Update and draw nodes
    for (let i = 0; i < this.nodes.length; i++) {
      const node = this.nodes[i];
      node.x += node.vx;
      node.y += node.vy;

      // Bounce on edges
      if (node.x + node.radius > this.canvas.width || node.x - node.radius < 0) node.vx = -node.vx;
      if (node.y + node.radius > this.canvas.height || node.y - node.radius < 0) node.vy = -node.vy;

      // Mouse interactive push/pull
      if (this.mouse.x !== null && this.mouse.y !== null) {
        const dx = node.x - this.mouse.x;
        const dy = node.y - this.mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < this.mouse.radius) {
          const force = (this.mouse.radius - dist) / this.mouse.radius;
          const angle = Math.atan2(dy, dx);
          
          node.x += Math.cos(angle) * force * 2;
          node.y += Math.sin(angle) * force * 2;
        }
      }

      // Draw node
      this.ctx.beginPath();
      this.ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = node.color;
      this.ctx.shadowBlur = 8;
      this.ctx.shadowColor = node.color;
      this.ctx.fill();
      this.ctx.shadowBlur = 0; // reset
    }

    // Connect nodes (Data Structures look)
    for (let i = 0; i < this.nodes.length; i++) {
      for (let j = i + 1; j < this.nodes.length; j++) {
        const dx = this.nodes[i].x - this.nodes[j].x;
        const dy = this.nodes[i].y - this.nodes[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 120) {
          const alpha = (120 - dist) / 120 * 0.15;
          this.ctx.beginPath();
          this.ctx.moveTo(this.nodes[i].x, this.nodes[i].y);
          this.ctx.lineTo(this.nodes[j].x, this.nodes[j].y);
          // Draw connecting gradient line
          this.ctx.strokeStyle = `rgba(6, 182, 212, ${alpha})`;
          this.ctx.lineWidth = 0.8;
          this.ctx.stroke();
        }
      }
    }

    requestAnimationFrame(() => this.animate());
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new NodeSystem('hero-canvas');
});
