const heroSection = document.getElementById('hero');
const particleCanvas = document.getElementById('particle-canvas');

if (heroSection && particleCanvas) {
  const ctx = particleCanvas.getContext('2d');
  let width = 0;
  let height = 0;
  let particles = [];
  let isVisible = true;

  const pointer = {
    x: null,
    y: null,
    radius: 165
  };

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    width = heroSection.clientWidth;
    height = heroSection.clientHeight;
    particleCanvas.width = width * dpr;
    particleCanvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    initParticles();
  }

  function initParticles() {
    const density = width < 768 ? 16000 : 12500;
    const count = Math.min(Math.floor((width * height) / density), 85);

    particles = Array.from({ length: count }, function () {
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 1.8 + 1.2
      };
    });
  }

  // Pause animation when user scrolls past hero (saves battery)
  const observer = new IntersectionObserver(function (entries) {
    isVisible = entries[0].isIntersecting;
  }, { threshold: 0.05 });
  observer.observe(heroSection);

  heroSection.addEventListener('mousemove', function (e) {
    const rect = heroSection.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
  });

  heroSection.addEventListener('mouseleave', function () {
    pointer.x = null;
    pointer.y = null;
  });

  heroSection.addEventListener('touchmove', function (e) {
    if (e.touches.length > 0) {
      const rect = heroSection.getBoundingClientRect();
      pointer.x = e.touches[0].clientX - rect.left;
      pointer.y = e.touches[0].clientY - rect.top;
    }
  }, { passive: true });

  heroSection.addEventListener('touchend', function () {
    pointer.x = null;
    pointer.y = null;
  });

  function animate() {
    if (isVisible) {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

      // Palette matched to your theme.css Coral, Sage & Butter
      const dotColor = isDark ? 'rgba(240, 169, 149, 0.7)' : 'rgba(200, 117, 85, 0.65)';
      const linkRgb = isDark ? '165, 181, 154' : '113, 133, 104';
      const cursorLinkRgb = isDark ? '242, 208, 142' : '200, 117, 85';

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        // Connect nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.hypot(dx, dy);

          if (dist < 130) {
            const alpha = (1 - dist / 130) * 0.28;
            ctx.beginPath();
            ctx.strokeStyle = 'rgba(' + linkRgb + ', ' + alpha + ')';
            ctx.lineWidth = 1;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }

        // Connect particles to cursor
        if (pointer.x !== null && pointer.y !== null) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);

          if (dist < pointer.radius) {
            const alpha = (1 - dist / pointer.radius) * 0.55;
            ctx.beginPath();
            ctx.strokeStyle = 'rgba(' + cursorLinkRgb + ', ' + alpha + ')';
            ctx.lineWidth = 1.2;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }
    }

    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', resize);
  resize();
  animate();
}
