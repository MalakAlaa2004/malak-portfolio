/* ==========================================================================
   EXPLAINABLE COMPUTER VISION & ATTENTION INSPECTOR (CANVAS)
   Renders simulated SIFT keypoints, GradCAM heatmaps, and Cross-Attention maps
   ========================================================================== */

(function () {
  const canvas = document.getElementById('vision-demo-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const overlayLabel = document.getElementById('vision-overlay-label');
  const modeBtns = document.querySelectorAll('.vision-mode-selector .mode-btn');

  let currentMode = 'rgb';
  const width = canvas.width;
  const height = canvas.height;

  // Pre-generate pseudo-SIFT keypoints
  const siftKeypoints = [];
  for (let i = 0; i < 35; i++) {
    siftKeypoints.push({
      x: 100 + Math.random() * (width - 200),
      y: 70 + Math.random() * (height - 140),
      radius: 6 + Math.random() * 12,
      angle: Math.random() * Math.PI * 2
    });
  }

  function drawOriginalArtifact() {
    ctx.clearRect(0, 0, width, height);

    // Draw background texture gradient
    let grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#1e293b');
    grad.addColorStop(1, '#0f172a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Draw simulated artifact shape (Egyptian Scarab / Museum Relic / Waste Object)
    ctx.save();
    ctx.translate(width / 2, height / 2);

    // Main body
    ctx.beginPath();
    ctx.ellipse(0, 0, 110, 80, Math.PI / 6, 0, Math.PI * 2);
    ctx.fillStyle = '#334155';
    ctx.strokeStyle = '#00f2fe';
    ctx.lineWidth = 2;
    ctx.fill();
    ctx.stroke();

    // Texture engravings
    ctx.beginPath();
    ctx.arc(-20, -10, 30, 0, Math.PI);
    ctx.arc(30, 20, 25, Math.PI, Math.PI * 2);
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.restore();
  }

  function drawSIFTKeypoints() {
    drawOriginalArtifact();
    siftKeypoints.forEach(kp => {
      // Draw keypoint circle
      ctx.beginPath();
      ctx.arc(kp.x, kp.y, kp.radius, 0, Math.PI * 2);
      ctx.strokeStyle = '#facc15'; // SIFT yellow
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Draw orientation line
      ctx.beginPath();
      ctx.moveTo(kp.x, kp.y);
      ctx.lineTo(kp.x + Math.cos(kp.angle) * kp.radius, kp.y + Math.sin(kp.angle) * kp.radius);
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Keypoint center
      ctx.beginPath();
      ctx.arc(kp.x, kp.y, 2, 0, Math.PI * 2);
      ctx.fillStyle = '#facc15';
      ctx.fill();
    });
  }

  function drawGradCAMHeatmap() {
    drawOriginalArtifact();

    // Draw Radial Heatmaps over key focus regions
    const hotSpots = [
      { x: width / 2 - 10, y: height / 2 - 10, r: 90, color: 'rgba(239, 68, 68, 0.65)' }, // Red center focus
      { x: width / 2 + 50, y: height / 2 + 20, r: 60, color: 'rgba(249, 115, 22, 0.55)' }, // Orange secondary
      { x: width / 2 - 60, y: height / 2 - 30, r: 50, color: 'rgba(234, 179, 8, 0.45)' }   // Yellow fringe
    ];

    hotSpots.forEach(hs => {
      let grad = ctx.createRadialGradient(hs.x, hs.y, 5, hs.x, hs.y, hs.r);
      grad.addColorStop(0, hs.color);
      grad.addColorStop(0.5, 'rgba(59, 130, 246, 0.3)');
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(hs.x, hs.y, hs.r, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function drawCrossAttentionMask() {
    drawSIFTKeypoints();
    drawGradCAMHeatmap();

    // Draw Attention Fusion Lines connecting keypoints to attention centroid
    const centroid = { x: width / 2 - 10, y: height / 2 - 10 };
    siftKeypoints.slice(0, 15).forEach(kp => {
      ctx.beginPath();
      ctx.moveTo(kp.x, kp.y);
      ctx.lineTo(centroid.x, centroid.y);
      ctx.strokeStyle = 'rgba(0, 242, 254, 0.4)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.setLineDash([]);
    });
  }

  function updateMode(mode) {
    currentMode = mode;
    modeBtns.forEach(btn => {
      if (btn.dataset.mode === mode) btn.classList.add('active');
      else btn.classList.remove('active');
    });

    switch (mode) {
      case 'rgb':
        drawOriginalArtifact();
        if (overlayLabel) overlayLabel.textContent = 'Mode: Original RGB Artifact View';
        break;
      case 'sift':
        drawSIFTKeypoints();
        if (overlayLabel) overlayLabel.textContent = 'Mode: SIFT Scale-Invariant Keypoints';
        break;
      case 'gradcam':
        drawGradCAMHeatmap();
        if (overlayLabel) overlayLabel.textContent = 'Mode: GradCAM Explainable Heatmap Overlay';
        break;
      case 'cross':
        drawCrossAttentionMask();
        if (overlayLabel) overlayLabel.textContent = 'Mode: Cross-Attention Fusion Map (SIFT + CNN)';
        break;
    }
  }

  modeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      updateMode(btn.dataset.mode);
    });
  });

  // Initial draw
  updateMode('rgb');
})();
