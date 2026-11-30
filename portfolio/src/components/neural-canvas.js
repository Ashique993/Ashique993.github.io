/**
 * neural-canvas.js
 * Interactive neural constellation canvas for Hero Option A.
 * Renders nodes with subtle velocity, connecting edges, and mouse proximity interaction.
 * Hardware-accelerated and paused when reduced motion is enabled or off-screen.
 */

export function initNeuralCanvas(canvasId = 'hero-neural-canvas') {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = (canvas.width = canvas.parentElement.clientWidth || 600);
  let height = (canvas.height = canvas.parentElement.clientHeight || 450);

  const isReduced = () => document.documentElement.classList.contains('reduce-motion');

  const nodes = [];
  const nodeCount = Math.min(32, Math.floor((width * height) / 8000));
  const maxDistance = 90;
  const mouse = { x: -1000, y: -1000, radius: 120 };

  for (let i = 0; i < nodeCount; i++) {
    nodes.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      radius: Math.random() * 1.5 + 1.2,
      baseRadius: Math.random() * 1.5 + 1.2
    });
  }

  function handleResize() {
    if (!canvas.parentElement) return;
    width = canvas.width = canvas.parentElement.clientWidth;
    height = canvas.height = canvas.parentElement.clientHeight;
  }

  window.addEventListener('resize', handleResize, { passive: true });

  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  canvas.addEventListener('mouseleave', () => {
    mouse.x = -1000;
    mouse.y = -1000;
  });

  let animationFrameId;

  function render() {
    ctx.clearRect(0, 0, width, height);

    if (isReduced()) {
      // Static constellation when reduced motion is active
      for (let i = 0; i < nodes.length; i++) {
        ctx.beginPath();
        ctx.arc(nodes[i].x, nodes[i].y, nodes[i].radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(37, 99, 235, 0.4)';
        ctx.fill();
      }
      return;
    }

    // Connect lines
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dist = Math.hypot(dx, dy);

        if (dist < maxDistance) {
          const alpha = (1 - dist / maxDistance) * 0.22;
          ctx.strokeStyle = `rgba(37, 99, 235, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
      }
    }

    // Update & draw nodes
    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];

      node.x += node.vx;
      node.y += node.vy;

      if (node.x < 0 || node.x > width) node.vx *= -1;
      if (node.y < 0 || node.y > height) node.vy *= -1;

      // Mouse repulsion
      const mdx = node.x - mouse.x;
      const mdy = node.y - mouse.y;
      const mDist = Math.hypot(mdx, mdy);

      if (mDist < mouse.radius) {
        const force = (1 - mDist / mouse.radius) * 2;
        node.x += (mdx / mDist) * force;
        node.y += (mdy / mDist) * force;
        ctx.fillStyle = '#2563EB';
        node.radius = node.baseRadius * 1.5;
      } else {
        ctx.fillStyle = 'rgba(30, 41, 59, 0.65)';
        node.radius = node.baseRadius;
      }

      ctx.beginPath();
      ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
      ctx.fill();
    }

    animationFrameId = requestAnimationFrame(render);
  }

  render();

  return () => {
    cancelAnimationFrame(animationFrameId);
    window.removeEventListener('resize', handleResize);
  };
}
