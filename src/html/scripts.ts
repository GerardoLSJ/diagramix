export function buildJs(): string {
  return `
(function() {
  var state = { panX: 0, panY: 0, zoom: 1 };
  var dragging = false, startX = 0, startY = 0, startPanX = 0, startPanY = 0;
  var wrap = document.getElementById('canvasWrap');
  var canvas = document.getElementById('canvas');
  var zoomLabel = document.getElementById('zoomLabel');
  var pills = document.querySelectorAll('.nav-pills button');
  var sections = document.querySelectorAll('.section');
  var minimapVp = document.querySelector('.minimap-viewport');
  var minimap = document.querySelector('.minimap');

  function applyTransform() {
    canvas.style.transform = 'translate(' + state.panX + 'px,' + state.panY + 'px) scale(' + state.zoom + ')';
    zoomLabel.textContent = Math.round(state.zoom * 100) + '%';
    updateMinimap();
  }

  function updateMinimap() {
    if (!minimap || !minimapVp || sections.length === 0) return;
    var mw = minimap.offsetWidth, mh = minimap.offsetHeight;
    var bounds = { x: 0, y: 0, w: 2600, h: 6000 };
    sections.forEach(function(s) {
      var r = s.offsetLeft + s.offsetWidth;
      var b = s.offsetTop + s.offsetHeight;
      if (r > bounds.w) bounds.w = r;
      if (b > bounds.h) bounds.h = b;
    });
    bounds.w += 100; bounds.h += 100;
    var scaleX = mw / bounds.w, scaleY = mh / bounds.h;
    var scale = Math.min(scaleX, scaleY);

    var vpW = wrap.offsetWidth / state.zoom;
    var vpH = wrap.offsetHeight / state.zoom;
    var vpX = -state.panX / state.zoom;
    var vpY = -state.panY / state.zoom;

    minimapVp.style.left = (vpX * scale) + 'px';
    minimapVp.style.top = (vpY * scale) + 'px';
    minimapVp.style.width = (vpW * scale) + 'px';
    minimapVp.style.height = (vpH * scale) + 'px';

    var dots = document.querySelectorAll('.minimap-dot');
    dots.forEach(function(dot, i) {
      if (i < sections.length) {
        var s = sections[i];
        dot.style.left = (s.offsetLeft * scale) + 'px';
        dot.style.top = (s.offsetTop * scale) + 'px';
        dot.style.width = (s.offsetWidth * scale) + 'px';
        dot.style.height = Math.max(4, s.offsetHeight * scale) + 'px';
      }
    });
  }

  // Pan
  wrap.addEventListener('mousedown', function(e) {
    if (e.button !== 0) return;
    dragging = true;
    startX = e.clientX; startY = e.clientY;
    startPanX = state.panX; startPanY = state.panY;
    wrap.classList.add('dragging');
  });
  window.addEventListener('mousemove', function(e) {
    if (!dragging) return;
    state.panX = startPanX + (e.clientX - startX);
    state.panY = startPanY + (e.clientY - startY);
    applyTransform();
  });
  window.addEventListener('mouseup', function() {
    dragging = false;
    wrap.classList.remove('dragging');
  });

  // Zoom
  wrap.addEventListener('wheel', function(e) {
    e.preventDefault();
    var rect = wrap.getBoundingClientRect();
    var mx = e.clientX - rect.left;
    var my = e.clientY - rect.top;
    var delta = e.deltaY > 0 ? 0.9 : 1.1;
    var newZoom = Math.min(3, Math.max(0.1, state.zoom * delta));
    var ratio = newZoom / state.zoom;
    state.panX = mx - ratio * (mx - state.panX);
    state.panY = my - ratio * (my - state.panY);
    state.zoom = newZoom;
    applyTransform();
  }, { passive: false });

  // Nav pills
  pills.forEach(function(pill, i) {
    pill.addEventListener('click', function() {
      jumpTo(i);
    });
  });

  function jumpTo(index) {
    if (index >= sections.length) return;
    var s = sections[index];
    var cx = wrap.offsetWidth / 2;
    var cy = wrap.offsetHeight / 2;
    state.panX = cx - (s.offsetLeft + s.offsetWidth / 2) * state.zoom;
    state.panY = cy - (s.offsetTop + 100) * state.zoom;
    pills.forEach(function(p) { p.classList.remove('active'); });
    if (pills[index]) pills[index].classList.add('active');
    applyTransform();
  }

  // Keyboard
  window.addEventListener('keydown', function(e) {
    if (e.key === '+' || e.key === '=') { state.zoom = Math.min(3, state.zoom * 1.15); applyTransform(); }
    if (e.key === '-') { state.zoom = Math.max(0.1, state.zoom * 0.85); applyTransform(); }
    if (e.key === '0') { state.panX = 0; state.panY = 0; state.zoom = 1; applyTransform(); }
    var n = parseInt(e.key);
    if (n >= 1 && n <= 9) jumpTo(n - 1);
  });

  // Zoom buttons
  document.querySelectorAll('[data-action]').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var action = btn.getAttribute('data-action');
      if (action === 'zoom-in') { state.zoom = Math.min(3, state.zoom * 1.2); applyTransform(); }
      if (action === 'zoom-out') { state.zoom = Math.max(0.1, state.zoom * 0.8); applyTransform(); }
      if (action === 'zoom-reset') { state.panX = 0; state.panY = 0; state.zoom = 1; applyTransform(); }
    });
  });

  applyTransform();
})();
`.trim();
}
