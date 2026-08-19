// src/canvas.js
// Lb.Palilight - Interactive Annotation Overlay & Canvas Engine

export class CanvasAnnotationEngine {
  constructor(canvasElement, containerElement) {
    this.canvas = canvasElement;
    this.ctx = canvasElement.getContext('2d');
    this.container = containerElement;

    // Tool State
    this.currentTool = 'none'; // 'none' | 'laser' | 'pencil' | 'pen' | 'highlighter' | 'ruler' | 'eraser'
    this.strokeColor = '#0EA5E9';
    this.lineWidth = 3;
    this.opacity = 1.0;
    
    // Drawing State
    this.isDrawing = false;
    this.lastX = 0;
    this.lastY = 0;
    this.paths = []; // เก็บประวัติเส้นวาด
    this.laserPaths = []; // สำหรับอนิเมชันเลเซอร์

    this.initCanvasSize();
    this.bindEvents();
    this.startLaserAnimationLoop();
  }

  initCanvasSize() {
    if (!this.canvas || !this.container) return;
    this.canvas.width = this.container.clientWidth;
    this.canvas.height = this.container.clientHeight;
    this.redraw();
  }

  setTool(toolName) {
    this.currentTool = toolName;
    if (toolName === 'none') {
      this.canvas.style.pointerEvents = 'none';
      this.canvas.style.cursor = 'default';
    } else {
      this.canvas.style.pointerEvents = 'auto';
      this.canvas.style.cursor = toolName === 'laser' ? 'cell' : 'crosshair';
    }

    // กำหนดค่าความโปร่งแสงเริ่มต้นอัตโนมัติตามประเภทเครื่องมือ
    if (toolName === 'highlighter') {
      this.opacity = 0.35;
      this.lineWidth = 18;
    } else if (toolName === 'pen' || toolName === 'pencil') {
      this.opacity = 1.0;
      this.lineWidth = toolName === 'pencil' ? 2 : 4;
    }
  }

  setColor(colorHex) {
    this.strokeColor = colorHex;
  }

  setLineWidth(width) {
    this.lineWidth = parseInt(width, 10);
  }

  setOpacity(opacityValue) {
    this.opacity = parseFloat(opacityValue);
  }

  bindEvents() {
    window.addEventListener('resize', () => this.initCanvasSize());

    // Pointer Events (รองรับทั้ง Mouse, Stylus, และ Touch Screen)
    this.canvas.addEventListener('pointerdown', (e) => {
      if (this.currentTool === 'none') return;
      this.canvas.setPointerCapture(e.pointerId);
      this.startDrawing(e);
    });

    this.canvas.addEventListener('pointermove', (e) => {
      if (this.isDrawing) {
        this.draw(e);
      }
    });

    this.canvas.addEventListener('pointerup', (e) => {
      if (this.isDrawing) {
        try { this.canvas.releasePointerCapture(e.pointerId); } catch (err) {}
        this.stopDrawing();
      }
    });

    this.canvas.addEventListener('pointercancel', () => this.stopDrawing());

    // Fallback Mouse Events
    this.canvas.addEventListener('mousedown', (e) => this.startDrawing(e));
    this.canvas.addEventListener('mousemove', (e) => this.draw(e));
    this.canvas.addEventListener('mouseup', () => this.stopDrawing());
    this.canvas.addEventListener('mouseleave', () => this.stopDrawing());

    // Touch Events Fallback for Mobile
    this.canvas.addEventListener('touchstart', (e) => {
      if (this.currentTool === 'none') return;
      e.preventDefault();
      const touch = e.touches[0];
      this.startDrawing(touch);
    }, { passive: false });

    this.canvas.addEventListener('touchmove', (e) => {
      if (!this.isDrawing || this.currentTool === 'none') return;
      e.preventDefault();
      const touch = e.touches[0];
      this.draw(touch);
    }, { passive: false });

    this.canvas.addEventListener('touchend', () => this.stopDrawing());
  }

  getPointerPos(e) {
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  }

  startDrawing(e) {
    if (this.currentTool === 'none') return;
    this.isDrawing = true;
    const pos = this.getPointerPos(e);
    this.lastX = pos.x;
    this.lastY = pos.y;

    if (this.currentTool === 'laser') {
      this.laserPaths.push({
        points: [{ x: pos.x, y: pos.y }],
        startTime: Date.now(),
        color: '#EF4444'
      });
    } else if (this.currentTool !== 'eraser') {
      this.currentPath = {
        tool: this.currentTool,
        color: this.strokeColor,
        width: this.lineWidth,
        opacity: this.opacity,
        points: [{ x: pos.x, y: pos.y }]
      };
      this.paths.push(this.currentPath);
    }
  }

  draw(e) {
    if (!this.isDrawing || this.currentTool === 'none') return;
    const pos = this.getPointerPos(e);

    if (this.currentTool === 'laser') {
      const currentLaser = this.laserPaths[this.laserPaths.length - 1];
      if (currentLaser) {
        currentLaser.points.push({ x: pos.x, y: pos.y });
      }
    } else if (this.currentTool === 'eraser') {
      this.eraseAt(pos.x, pos.y);
    } else if (this.currentTool === 'ruler') {
      // ไม้บรรทัดลากเส้นตรง
      if (this.currentPath) {
        this.currentPath.points = [{ x: this.lastX, y: this.lastY }, { x: pos.x, y: pos.y }];
      }
    } else {
      if (this.currentPath) {
        this.currentPath.points.push({ x: pos.x, y: pos.y });
      }
    }

    this.redraw();
  }

  stopDrawing() {
    this.isDrawing = false;
    this.currentPath = null;
  }

  eraseAt(x, y) {
    const eraseRadius = this.lineWidth * 2;
    this.paths = this.paths.filter(path => {
      return !path.points.some(pt => {
        const dx = pt.x - x;
        const dy = pt.y - y;
        return Math.sqrt(dx * dx + dy * dy) < eraseRadius;
      });
    });
  }

  clearCanvas() {
    this.paths = [];
    this.laserPaths = [];
    this.redraw();
  }

  redraw() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // Draw saved paths
    this.paths.forEach(path => {
      if (path.points.length < 2) return;
      this.ctx.save();
      this.ctx.beginPath();
      this.ctx.strokeStyle = path.color;
      this.ctx.lineWidth = path.width;
      this.ctx.globalAlpha = path.opacity;
      this.ctx.lineCap = 'round';
      this.ctx.lineJoin = 'round';

      this.ctx.moveTo(path.points[0].x, path.points[0].y);
      for (let i = 1; i < path.points.length; i++) {
        this.ctx.lineTo(path.points[i].x, path.points[i].y);
      }
      this.ctx.stroke();
      this.ctx.restore();
    });

    // Draw laser paths
    this.drawLaserPaths();
  }

  drawLaserPaths() {
    const now = Date.now();
    this.laserPaths = this.laserPaths.filter(laser => now - laser.startTime < 1500);

    this.laserPaths.forEach(laser => {
      const elapsed = now - laser.startTime;
      const opacity = Math.max(0, 1 - elapsed / 1500); // Fade out ใน 1.5 วินาที

      if (laser.points.length > 1) {
        this.ctx.save();
        this.ctx.beginPath();
        this.ctx.strokeStyle = laser.color;
        this.ctx.lineWidth = 6;
        this.ctx.globalAlpha = opacity;
        this.ctx.lineCap = 'round';
        this.ctx.shadowColor = '#EF4444';
        this.ctx.shadowBlur = 10;

        this.ctx.moveTo(laser.points[0].x, laser.points[0].y);
        for (let i = 1; i < laser.points.length; i++) {
          this.ctx.lineTo(laser.points[i].x, laser.points[i].y);
        }
        this.ctx.stroke();
        this.ctx.restore();
      }
    });
  }

  startLaserAnimationLoop() {
    const loop = () => {
      if (this.laserPaths.length > 0) {
        this.redraw();
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
}

/**
 * แปะ Sticky Note ลงบน Container หน้าหนังสือ
 */
export function createStickyNote(container, x = 100, y = 100, defaultText = "พิมพ์โน้ตส่วนตัว...") {
  const noteEl = document.createElement('div');
  noteEl.className = 'sticky-note-element glass-panel';
  noteEl.style.left = `${x}px`;
  noteEl.style.top = `${y}px`;

  noteEl.innerHTML = `
    <div class="flex items-center justify-between border-b border-amber-200/60 pb-1 mb-1 text-xs font-bold text-amber-900 cursor-move" id="sticky-header">
      <span>📌 โน้ตย่อ</span>
      <button class="text-amber-700 hover:text-red-600 font-bold" id="close-sticky-btn">✕</button>
    </div>
    <textarea class="w-full bg-transparent text-xs text-amber-950 focus:outline-none resize-none" rows="3">${defaultText}</textarea>
  `;

  container.appendChild(noteEl);

  // Dragging Sticky Note
  let isDragging = false;
  let offsetX = 0, offsetY = 0;
  const header = noteEl.querySelector('#sticky-header');

  header.addEventListener('mousedown', (e) => {
    isDragging = true;
    offsetX = e.clientX - noteEl.offsetLeft;
    offsetY = e.clientY - noteEl.offsetTop;
  });

  document.addEventListener('mousemove', (e) => {
    if (isDragging) {
      noteEl.style.left = `${e.clientX - offsetX}px`;
      noteEl.style.top = `${e.clientY - offsetY}px`;
    }
  });

  document.addEventListener('mouseup', () => isDragging = false);

  noteEl.querySelector('#close-sticky-btn').addEventListener('click', () => {
    noteEl.remove();
  });
}
