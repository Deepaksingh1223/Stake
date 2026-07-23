 
    (function () {
            const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* Navbar scroll */
    const navbar = document.getElementById('navbar');
            window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 40);
            }, {passive: true });

    /* Mobile menu */
    const mobileMenu = document.getElementById('mobileMenu');
            document.getElementById('navToggle').addEventListener('click', () => mobileMenu.classList.add('open'));
            document.getElementById('navClose').addEventListener('click', () => mobileMenu.classList.remove('open'));
            document.querySelectorAll('.mm-link').forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));

    /* Wallet demo */
    function setupWallet(toggleBtn, panel, labelEl, dotEl) {
        let connected = false;
    if (toggleBtn && panel) {
        toggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (connected) return;
            panel.classList.toggle('open');
        });
                    document.addEventListener('click', () => panel.classList.remove('open'));
                    panel.querySelectorAll('.wallet-option').forEach(opt => {
        opt.addEventListener('click', () => {
            connected = true;
            const fakeAddr = '0x' + Math.random().toString(16).slice(2, 6) + '…' + Math.random().toString(16).slice(2, 6);
            if (labelEl) labelEl.textContent = fakeAddr;
            if (dotEl) dotEl.style.display = 'block';
            panel.classList.remove('open');
        });
                    });
                }
            }
    setupWallet(document.getElementById('walletToggle'), document.getElementById('walletPanel'), document.getElementById('walletLabel'), document.getElementById('walletDot'));
    document.getElementById('mmWalletBtn').addEventListener('click', function () {
        this.textContent = 'Demo mode — connect from desktop';
            });

    /* Scroll reveal */
    const revealEls = document.querySelectorAll('[data-reveal]');
    if ('IntersectionObserver' in window) {
                const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                io.unobserve(entry.target);
            }
        });
                }, {threshold: .15 });
                revealEls.forEach(el => io.observe(el));
            } else {
        revealEls.forEach(el => el.classList.add('in-view'));
            }

    /* Counters */
    const counters = document.querySelectorAll('.stat-num');
            const counterIO = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseFloat(el.getAttribute('data-count'));
                const suffix = el.getAttribute('data-suffix') || (target >= 1000 ? '+' : '');
                const duration = 1600;
                const start = performance.now();

                function tick(now) {
                    const p = Math.min((now - start) / duration, 1);
                    const eased = 1 - Math.pow(1 - p, 3);
                    const val = Math.floor(eased * target);
                    el.textContent = val.toLocaleString() + (p >= 1 ? suffix : '');
                    if (p < 1) requestAnimationFrame(tick);
                }
                requestAnimationFrame(tick);
                counterIO.unobserve(el);
            }
        });
            }, {threshold: .4 });
            counters.forEach(c => counterIO.observe(c));

    /* Cursor glow */
    const glow = document.getElementById('cursorGlow');
    if (!reduceMotion && window.matchMedia('(pointer:fine)').matches) {
        window.addEventListener('mousemove', (e) => {
            glow.style.left = e.clientX + 'px';
            glow.style.top = e.clientY + 'px';
        });
            } else {
        glow.style.display = 'none';
            }

    /* Magnetic buttons */
    if (!reduceMotion && window.matchMedia('(pointer:fine)').matches) {
        document.querySelectorAll('.btn').forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const r = btn.getBoundingClientRect();
                const x = (e.clientX - r.left - r.width / 2) * .25;
                const y = (e.clientY - r.top - r.height / 2) * .4;
                btn.style.transform = `translate(${x}px, ${y}px)`;
            });
            btn.addEventListener('mouseleave', () => btn.style.transform = '');
        });
            }

            /* Card tilt glow */
            document.querySelectorAll('.eco-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const r = card.getBoundingClientRect();
            card.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
            card.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
        });
            });

            /* FAQ accordion */
            document.querySelectorAll('.faq-item').forEach(item => {
                const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    q.setAttribute('aria-expanded', 'false');
                q.addEventListener('click', () => {
                    const isOpen = item.classList.contains('open');
                    document.querySelectorAll('.faq-item.open').forEach(openItem => {
                        if (openItem !== item) {
        openItem.classList.remove('open');
    openItem.querySelector('.faq-a').style.maxHeight = null;
    openItem.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
                        }
                    });
    item.classList.toggle('open', !isOpen);
    a.style.maxHeight = !isOpen ? a.scrollHeight + 'px' : null;
    q.setAttribute('aria-expanded', String(!isOpen));
                });
            });

    /* Trading dashboard */
    const assetData = {
        crypto: {pair: 'BTC / USDT', price: '$67,240.50', delta: '+2.34%', up: true, points: [40, 55, 48, 62, 58, 74, 68, 80, 76, 90, 86, 96] },
    forex: {pair: 'EUR / USD', price: '1.0842', delta: '+0.18%', up: true, points: [60, 58, 63, 59, 65, 62, 68, 64, 70, 67, 72, 70] },
    stocks: {pair: 'AAPL', price: '$221.14', delta: '-0.62%', up: false, points: [70, 68, 72, 66, 64, 67, 60, 63, 58, 55, 57, 52] },
    commodities: {pair: 'XAU / USD', price: '$2,384.20', delta: '+0.91%', up: true, points: [50, 52, 49, 55, 58, 54, 60, 63, 61, 66, 64, 69] },
    prediction: {pair: 'Outcome Odds', price: '62%', delta: '+4pts', up: true, points: [45, 44, 47, 50, 48, 53, 52, 58, 55, 60, 58, 62] }
            };
    const bookBase = [
    {side: 'ask', price: '67,251.20', size: '0.842' },
    {side: 'ask', price: '67,248.10', size: '1.204' },
    {side: 'ask', price: '67,244.60', size: '0.510' },
    {side: 'bid', price: '67,238.90', size: '0.975' },
    {side: 'bid', price: '67,235.40', size: '1.480' },
    {side: 'bid', price: '67,231.00', size: '0.663' }
    ];

    function pointsToPath(points, w, h) {
                const step = w / (points.length - 1);
    const max = Math.max(...points),
    min = Math.min(...points);
                const norm = points.map(p => h - ((p - min) / (max - min || 1)) * (h * 0.8) - h * 0.1);
    let line = `M0,${norm[0]}`;
                norm.forEach((y, i) => {
                    if (i > 0) line += ` L${i * step},${y}`;
                });
    let area = line + ` L${w},${h} L0,${h} Z`;
    return {line, area};
            }

    function renderBook() {
                const el = document.getElementById('bookRows');
                el.innerHTML = bookBase.map(r =>
    `<div class="book-row ${r.side}"><span>${r.price}</span><span>${r.size}</span></div>`
    ).join('');
            }
    renderBook();

    function renderTab(key) {
                const d = assetData[key];
    document.getElementById('dashPair').textContent = d.pair;
    document.getElementById('dashPrice').textContent = d.price;
    const deltaEl = document.getElementById('dashDelta');
    deltaEl.textContent = d.delta;
    deltaEl.className = 'delta ' + (d.up ? 'up' : 'down');
    const {line, area} = pointsToPath(d.points, 600, 220);
    document.getElementById('chartLine').setAttribute('d', line);
    document.getElementById('chartArea').setAttribute('d', area);
            }
    renderTab('crypto');

            document.querySelectorAll('.dash-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.dash-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderTab(tab.getAttribute('data-tab'));
        });
            });

    const buyBtn = document.getElementById('buyToggle');
    const sellBtn = document.getElementById('sellToggle');
            buyBtn.addEventListener('click', () => {
        buyBtn.classList.add('active');
    sellBtn.classList.remove('active');
            });
            sellBtn.addEventListener('click', () => {
        sellBtn.classList.add('active');
    buyBtn.classList.remove('active');
            });
            document.getElementById('dashCta').addEventListener('click', () => {
        document.getElementById('dashCta').textContent = 'Full dashboard — coming soon';
            });

    /* Newsletter */
    document.getElementById('newsletterForm').addEventListener('submit', function (e) {
        e.preventDefault();
    document.getElementById('newsletterMsg').textContent = 'Thanks — you\'re on the list.';
    this.reset();
            });

    /* Hero canvas */
    const canvas = document.getElementById('hero-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let w, h, dpr;

    function resize() {
                const hero = document.getElementById('hero');
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = hero.clientWidth;
    h = hero.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.max(28, Math.min(60, Math.floor(w / 28)));
    particles = Array.from({length: count }, () => ({
        x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - .5) * .25,
    vy: (Math.random() - .5) * .25,
    r: Math.random() * 1.6 + 1
                }));
            }

    function drawFrame() {
        ctx.clearRect(0, 0, w, h);
                particles.forEach(p => {
        p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0 || p.x > w) p.vx *= -1;
    if (p.y < 0 || p.y > h) p.vy *= -1;
                });
    for (let i = 0; i < particles.length; i++) {
                    for (let j = i + 1; j < particles.length; j++) {
                        const a = particles[i],
    b = particles[j];
    const dx = a.x - b.x,
    dy = a.y - b.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 150) {
        ctx.strokeStyle = `rgba(46,139,255,${(1 - dist / 150) * .35})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
                        }
                    }
                }
                particles.forEach(p => {
        ctx.beginPath();
    ctx.fillStyle = 'rgba(216,179,95,.55)';
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
                });
            }

    let rafId;

    function loop() {
        drawFrame();
    rafId = requestAnimationFrame(loop);
            }

    function startCanvas() {
        resize();
    if (reduceMotion) {
        drawFrame();
    return;
                }
    loop();
            }
            document.addEventListener('visibilitychange', () => {
                if (document.hidden) {
        cancelAnimationFrame(rafId);
                } else if (!reduceMotion) {
        loop();
                }
            });
    window.addEventListener('resize', resize);
    startCanvas();
        })(); 