/* ═══════════════════════════════════════════════
   sipto.co — app.js
   · Hero canvas grid animation
   · Ticker bar
   · Simulated market data
   · Counter animation
   · Mobile nav
   ═══════════════════════════════════════════════ */

/* ─── HERO CANVAS ──────────────────────────────── */
(function initCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, dots = [];

  const DOT_COUNT  = 70;
  const DOT_RADIUS = 1.2;
  const CONNECT_DIST = 120;
  const SPEED = 0.25;

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  function makeDot() {
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - .5) * SPEED,
      vy: (Math.random() - .5) * SPEED,
    };
  }

  function init() {
    resize();
    dots = Array.from({ length: DOT_COUNT }, makeDot);
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    // Move
    for (const d of dots) {
      d.x += d.vx;  d.y += d.vy;
      if (d.x < 0 || d.x > W) d.vx *= -1;
      if (d.y < 0 || d.y > H) d.vy *= -1;
    }
    // Connect
    for (let i = 0; i < dots.length; i++) {
      for (let j = i + 1; j < dots.length; j++) {
        const dx = dots[i].x - dots[j].x;
        const dy = dots[i].y - dots[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CONNECT_DIST) {
          const alpha = (1 - dist / CONNECT_DIST) * 0.35;
          ctx.strokeStyle = `rgba(123,79,255,${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(dots[i].x, dots[i].y);
          ctx.lineTo(dots[j].x, dots[j].y);
          ctx.stroke();
        }
      }
    }
    // Dots
    for (const d of dots) {
      ctx.beginPath();
      ctx.arc(d.x, d.y, DOT_RADIUS, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(123,79,255,0.6)';
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }

  init();
  draw();
  window.addEventListener('resize', () => { resize(); });
})();


/* ─── MARKET DATA ──────────────────────────────── */
const MARKETS = [
  { sym: 'BTC', name: 'Bitcoin',  price: 91982,  change: +2.41, cap: '$1.81T', color: '#F7931A', emoji: '₿' },
  { sym: 'ETH', name: 'Ethereum', price: 3482,   change: +1.73, cap: '$418B',  color: '#627EEA', emoji: 'Ξ' },
  { sym: 'SOL', name: 'Solana',   price: 178.4,  change: +4.22, cap: '$82B',   color: '#9945FF', emoji: '◎' },
  { sym: 'BNB', name: 'BNB',      price: 614,    change: -0.87, cap: '$89B',   color: '#F0B90B', emoji: '◆' },
  { sym: 'XRP', name: 'XRP',      price: 0.5931, change: +0.54, cap: '$33B',   color: '#00AAE4', emoji: '✕' },
  { sym: 'ADA', name: 'Cardano',  price: 0.4521, change: -1.22, cap: '$16B',   color: '#0033AD', emoji: '₳' },
];

function formatPrice(p) {
  if (p >= 10000) return '$' + p.toLocaleString('en-US', { maximumFractionDigits: 0 });
  if (p >= 1)     return '$' + p.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return '$' + p.toFixed(4);
}

function buildMarketRows() {
  const container = document.getElementById('marketRows');
  if (!container) return;
  container.innerHTML = MARKETS.map(m => `
    <div class="market-row">
      <div class="mr-asset">
        <div class="mr-icon" style="background:${m.color}22;color:${m.color}">${m.emoji}</div>
        <div>
          <div class="mr-name">${m.name}</div>
          <div class="mr-sym">${m.sym}</div>
        </div>
      </div>
      <div class="mr-price" id="price-${m.sym}">${formatPrice(m.price)}</div>
      <div class="mr-change ${m.change >= 0 ? 'mr-up' : 'mr-dn'}" id="change-${m.sym}">
        ${m.change >= 0 ? '+' : ''}${m.change.toFixed(2)}%
      </div>
      <div class="mr-cap mt-col-hide">${m.cap}</div>
      <div>
        <a href="#get-started" class="btn btn-ghost" style="padding:.4rem .9rem;font-size:.8rem;">Trade</a>
      </div>
    </div>
  `).join('');
}

// Simulate live price movement
function jigglePrices() {
  MARKETS.forEach(m => {
    const delta = m.price * (Math.random() * 0.002 - 0.001);
    m.price = Math.max(m.price + delta, 0.0001);
    const priceEl  = document.getElementById('price-' + m.sym);
    const changeEl = document.getElementById('change-' + m.sym);
    if (priceEl)  priceEl.textContent = formatPrice(m.price);
    if (changeEl) {
      const tiny = (Math.random() * 0.04 - 0.02);
      m.change = parseFloat((m.change + tiny).toFixed(2));
      changeEl.textContent = (m.change >= 0 ? '+' : '') + m.change.toFixed(2) + '%';
      changeEl.className = 'mr-change ' + (m.change >= 0 ? 'mr-up' : 'mr-dn');
    }
  });
  // Update hero card BTC rate
  const btcMarket = MARKETS.find(m => m.sym === 'BTC');
  if (btcMarket) {
    const btcEl = document.getElementById('heroReceive');
    if (btcEl) {
      const btcAmount = (1000 / btcMarket.price).toFixed(5);
      btcEl.innerHTML = btcAmount + ' <span class="hc-unit">BTC</span>';
    }
    const rateEl = document.querySelector('.hc-rate');
    if (rateEl) {
      rateEl.innerHTML = `1 BTC ≈ $${Math.round(btcMarket.price).toLocaleString()} <span class="hc-live">● LIVE</span>`;
    }
  }
}

buildMarketRows();
setInterval(jigglePrices, 1800);


/* ─── TICKER BAR ───────────────────────────────── */
(function buildTicker() {
  const track = document.getElementById('tickerTrack');
  if (!track) return;
  const items = [
    ...MARKETS,
    { sym: 'DOGE', name: 'Dogecoin', price: 0.1521, change: +3.11 },
    { sym: 'MATIC', name: 'Polygon',  price: 0.8923, change: -0.44 },
    { sym: 'DOT',   name: 'Polkadot', price: 6.72,   change: +1.02 },
    { sym: 'AVAX',  name: 'Avalanche',price: 38.51,  change: +2.78 },
  ];
  // Duplicate for seamless loop
  const html = [...items, ...items].map(m => `
    <span class="ticker-item">
      <span class="ti-sym">${m.sym}</span>
      ${formatPrice(m.price)}
      <span class="${m.change >= 0 ? 'ti-up' : 'ti-dn'}">${m.change >= 0 ? '▲' : '▼'} ${Math.abs(m.change).toFixed(2)}%</span>
    </span>
  `).join('');
  track.innerHTML = html;
})();


/* ─── COUNTER ANIMATION ────────────────────────── */
(function counters() {
  const els = document.querySelectorAll('.stat-num[data-target]');
  if (!els.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      const el      = entry.target;
      const target  = parseFloat(el.dataset.target);
      const prefix  = el.dataset.prefix  || '';
      const suffix  = el.dataset.suffix  || '';
      const decimal = parseInt(el.dataset.decimal || '0');
      const dur     = 1600;
      const steps   = 60;
      const increment = target / steps;
      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) { current = target; clearInterval(timer); }
        const formatted = decimal > 0
          ? current.toFixed(decimal)
          : Math.round(current).toLocaleString('en-US');
        el.textContent = prefix + formatted + suffix;
      }, dur / steps);
    });
  }, { threshold: 0.5 });

  els.forEach(el => observer.observe(el));
})();


/* ─── MOBILE NAV ───────────────────────────────── */
(function mobileNav() {
  const toggle = document.getElementById('navToggle');
  const drawer = document.getElementById('mobileNav');
  if (!toggle || !drawer) return;

  toggle.addEventListener('click', () => {
    drawer.classList.toggle('open');
  });

  // Close on link click
  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => drawer.classList.remove('open'));
  });
})();


/* ─── SCROLL NAV HIGHLIGHT ─────────────────────── */
(function scrollSpy() {
  const links = document.querySelectorAll('.nav-links a[href^="#"]');
  const sections = Array.from(links).map(l => document.querySelector(l.getAttribute('href'))).filter(Boolean);

  window.addEventListener('scroll', () => {
    const scroll = window.scrollY + 100;
    sections.forEach((sec, i) => {
      if (scroll >= sec.offsetTop && scroll < sec.offsetTop + sec.offsetHeight) {
        links.forEach(l => l.style.color = '');
        links[i].style.color = '#F0F4FF';
      }
    });
  }, { passive: true });
})();
