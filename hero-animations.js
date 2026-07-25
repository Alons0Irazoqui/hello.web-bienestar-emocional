(function () {
  const canvas = document.getElementById("hero-canvas");
  const titleAccent = document.querySelector("[data-typewriter]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (titleAccent && !reduceMotion) {
    const text = titleAccent.dataset.typewriter || titleAccent.textContent || "";
    titleAccent.textContent = "";

    let index = 0;
    const type = () => {
      titleAccent.textContent = text.slice(0, index);
      index += 1;

      if (index <= text.length) {
        window.setTimeout(type, index < 4 ? 120 : 74);
      } else {
        titleAccent.classList.add("typing-complete");
      }
    };

    window.setTimeout(type, 900);
  }

  if (!canvas || reduceMotion) return;

  const ctx = canvas.getContext("2d");
  const colors = ["#8B6DB3", "#F4A6C6", "#8FC9A4", "#C9B8E8"];
  let particles = [];
  let width = 0;
  let height = 0;
  let pixelRatio = 1;
  let mouseX = 0;
  let mouseY = 0;

  const resize = () => {
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * pixelRatio;
    canvas.height = height * pixelRatio;
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    const count = Math.max(38, Math.min(92, Math.round(width / 18)));
    particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.8 + 1,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      alpha: Math.random() * 0.34 + 0.14,
      color: colors[i % colors.length]
    }));
  };

  const drawHeart = (x, y, size, color, alpha) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size / 18, size / 18);
    ctx.beginPath();
    ctx.moveTo(0, 6);
    ctx.bezierCurveTo(-14, -4, -7, -14, 0, -7);
    ctx.bezierCurveTo(7, -14, 14, -4, 0, 6);
    ctx.fillStyle = color;
    ctx.globalAlpha = alpha * 0.55;
    ctx.fill();
    ctx.restore();
  };

  const animate = () => {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      const dx = p.x - mouseX;
      const dy = p.y - mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 130) {
        p.x += dx * 0.004;
        p.y += dy * 0.004;
      }

      p.x += p.vx;
      p.y += p.vy;

      if (p.x < -20) p.x = width + 20;
      if (p.x > width + 20) p.x = -20;
      if (p.y < -20) p.y = height + 20;
      if (p.y > height + 20) p.y = -20;

      if (i % 9 === 0) {
        drawHeart(p.x, p.y, p.r * 6, p.color, p.alpha);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
      }

      for (let j = i + 1; j < particles.length; j += 1) {
        const q = particles[j];
        const lx = p.x - q.x;
        const ly = p.y - q.y;
        const len = Math.sqrt(lx * lx + ly * ly);

        if (len < 96) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = "#8B6DB3";
          ctx.globalAlpha = (1 - len / 96) * 0.08;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    ctx.globalAlpha = 1;
    requestAnimationFrame(animate);
  };

  window.addEventListener("pointermove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
  }, { passive: true });

  window.addEventListener("resize", resize);
  resize();
  animate();
})();
