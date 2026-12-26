'use strict';

(() => {
  const hero = document.querySelector('.hero');
  const layer = hero?.querySelector('.hero-network');
  if (!hero || !layer) return;

  const ns = 'http://www.w3.org/2000/svg';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const phone = window.matchMedia('(max-width: 600px)');
  const svgNode = (tag, attributes = {}) => {
    const node = document.createElementNS(ns, tag);
    for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
    return node;
  };

  // Reuse the original network's geometry and appearance; keep the static CSS
  // background if the source asset cannot be loaded or parsed.
  async function initialize() {
    const response = await fetch(new URL('assets/network-field.svg', document.baseURI));
    if (!response.ok) return;
    const source = new DOMParser().parseFromString(await response.text(), 'image/svg+xml');
    if (source.querySelector('parsererror')) return;
    const viewBox = source.documentElement.getAttribute('viewBox')?.trim().split(/\s+/).map(Number);
    if (!viewBox || viewBox.length !== 4 || !viewBox.every(Number.isFinite)) return;
    const [, , sourceWidth, sourceHeight] = viewBox;
    if (sourceWidth <= 0 || sourceHeight <= 0) return;

    const sourceNodes = [...source.querySelectorAll('circle')].map(circle => ({
      x: Number(circle.getAttribute('cx')),
      y: Number(circle.getAttribute('cy')),
      radius: Number(circle.getAttribute('r')),
      opacity: Number(circle.getAttribute('opacity') || 1)
    }));
    if (!sourceNodes.length || !sourceNodes.every(point => Object.values(point).every(Number.isFinite))) return;
    const key = (x, y) => `${x.toFixed(1)},${y.toFixed(1)}`;
    const nodeByPosition = new Map(sourceNodes.map((point, index) => [key(point.x, point.y), index]));
    const sourceEdges = [];
    for (const path of source.querySelectorAll('path')) {
      const match = path.getAttribute('d')?.match(/^M([\d.-]+)\s+([\d.-]+)L([\d.-]+)\s+([\d.-]+)$/);
      if (!match) continue;
      const [x1, y1, x2, y2] = match.slice(1).map(Number);
      if (![x1, y1, x2, y2].every(Number.isFinite)) continue;
      const from = nodeByPosition.get(key(x1, y1));
      const to = nodeByPosition.get(key(x2, y2));
      if (from !== undefined && to !== undefined) sourceEdges.push([from, to]);
    }
    if (!sourceEdges.length) return;

    const svg = svgNode('svg', {'aria-hidden': 'true', focusable: 'false', preserveAspectRatio: 'none'});
    svg.classList.add('hero-network-svg');
    const links = svgNode('path', {
      fill: 'none', stroke: '#a1b7d4', 'stroke-width': '1',
      'stroke-opacity': '.28', 'data-network-links': ''
    });
    const dots = svgNode('g', {fill: '#d9e6f5'});
    svg.append(links, dots);

    const minX = Math.min(...sourceNodes.map(point => point.x));
    const maxX = Math.max(...sourceNodes.map(point => point.x));
    let points = [];
    let edges = [];
    let dimensions = '';
    let elapsed = 0;
    let frame = 0;
    let previousTime = null;
    let previousPaint = -Infinity;
    let inView = true;

    const randomOffset = amplitude => {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.sqrt(Math.random()) * amplitude;
      return {x: Math.cos(angle) * radius, y: Math.sin(angle) * radius};
    };
    const randomDuration = () => (phone.matches ? 22 : 18) + Math.random() * 14;
    const canAnimate = () => !reducedMotion.matches && !document.hidden && inView;

    function paint(time) {
      const still = reducedMotion.matches;
      for (const point of points) {
        if (still) {
          point.x = point.baseX;
          point.y = point.baseY;
        } else {
          while (time - point.started >= point.duration) {
            point.started += point.duration;
            point.from = point.to;
            point.to = randomOffset(point.amplitude);
            point.duration = randomDuration();
          }
          const progress = Math.max(0, Math.min(1, (time - point.started) / point.duration));
          const smooth = progress * progress * progress * (progress * (progress * 6 - 15) + 10);
          point.x = point.baseX + point.from.x + (point.to.x - point.from.x) * smooth;
          point.y = point.baseY + point.from.y + (point.to.y - point.from.y) * smooth;
        }
        point.circle.setAttribute('cx', point.x.toFixed(2));
        point.circle.setAttribute('cy', point.y.toFixed(2));
      }
      // One path update keeps the links attached without hundreds of DOM writes.
      links.setAttribute('d', edges.map(([from, to]) => {
        const a = points[from];
        const b = points[to];
        return `M${a.x.toFixed(2)} ${a.y.toFixed(2)}L${b.x.toFixed(2)} ${b.y.toFixed(2)}`;
      }).join(''));
    }

    function tick(timestamp) {
      frame = 0;
      if (!canAnimate()) {
        synchronize();
        return;
      }
      if (previousTime !== null) elapsed += Math.min((timestamp - previousTime) / 1000, .1);
      previousTime = timestamp;
      const interval = 1000 / (phone.matches ? 15 : 30);
      if (timestamp - previousPaint >= interval) {
        paint(elapsed);
        previousPaint = timestamp;
      }
      frame = requestAnimationFrame(tick);
    }

    function synchronize() {
      const running = canAnimate();
      layer.dataset.networkMode = reducedMotion.matches ? 'static' : running ? 'animated' : 'paused';
      if (running && !frame) {
        previousTime = null;
        previousPaint = -Infinity;
        frame = requestAnimationFrame(tick);
      } else if (!running) {
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        previousTime = null;
        if (reducedMotion.matches) paint(elapsed);
      }
    }

    function rebuild() {
      const width = layer.clientWidth;
      const height = layer.clientHeight;
      const artHeight = parseFloat(getComputedStyle(hero).getPropertyValue('--hero-art-height')) || 200;
      const nextDimensions = `${width}/${height}/${artHeight}/${phone.matches}`;
      if (!width || !height || nextDimensions === dimensions) return;
      dimensions = nextDimensions;
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      elapsed = 0;
      previousTime = null;
      points = [];
      edges = [];
      dots.replaceChildren();
      svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
      const scale = artHeight * 1.9 / sourceHeight;
      links.setAttribute('stroke-width', scale.toFixed(2));
      const tileWidth = sourceWidth * scale;
      const top = (height - sourceHeight * scale) / 2;
      const margin = 32;
      for (const offset of [-1.8 * artHeight, .6 * artHeight]) {
        for (let tile = -2; tile <= Math.ceil(width / tileWidth) + 1; tile++) {
          const left = offset + tile * tileWidth;
          if (left + maxX * scale < -margin || left + minX * scale > width + margin) continue;
          const startIndex = points.length;
          for (const original of sourceNodes) {
            const circle = svgNode('circle', {
              r: (original.radius * scale).toFixed(2),
              opacity: original.opacity,
              'data-network-node': points.length
            });
            const amplitude = (phone.matches ? 9 : 14) * (.8 + Math.random() * .4);
            const duration = randomDuration();
            points.push({
              baseX: left + original.x * scale,
              baseY: top + original.y * scale,
              amplitude, duration, started: Math.random() * 1.5,
              from: {x: 0, y: 0}, to: randomOffset(amplitude), circle
            });
            dots.append(circle);
          }
          edges.push(...sourceEdges.map(([from, to]) => [startIndex + from, startIndex + to]));
        }
      }
      if (!points.length || !edges.length) return;
      links.dataset.firstFrom = edges[0][0];
      links.dataset.firstTo = edges[0][1];
      paint(0);
      if (!svg.isConnected) layer.replaceChildren(svg);
      layer.classList.add('hero-network-dynamic');
      synchronize();
    }

    reducedMotion.addEventListener('change', () => {
      if (!reducedMotion.matches) {
        for (const point of points) {
          point.from = {x: 0, y: 0};
          point.to = randomOffset(point.amplitude);
          point.started = elapsed + Math.random() * 1.5;
          point.duration = randomDuration();
        }
      }
      synchronize();
    });
    phone.addEventListener('change', rebuild);
    document.addEventListener('visibilitychange', synchronize);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries => {
        inView = entries[0].isIntersecting;
        synchronize();
      }).observe(hero);
    }
    if ('ResizeObserver' in window) {
      new ResizeObserver(rebuild).observe(hero);
    } else {
      window.addEventListener('resize', rebuild, {passive: true});
    }
    rebuild();
  }

  initialize().catch(() => {
    // Leave the original static SVG background available if enhancement fails.
  });
})();
