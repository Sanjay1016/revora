/**
 * Revora - Dynamic Snowfall & Interactions
 */

// ===== Realistic Snowflakes - Crystalline SVG shapes =====
const snowflakeSVGs = [
    '<svg viewBox="0 0 100 100" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round"><line x1="50" y1="5" x2="50" y2="25"/><line x1="50" y1="75" x2="50" y2="95"/><line x1="20" y1="25" x2="35" y2="35"/><line x1="65" y1="65" x2="80" y2="75"/><line x1="20" y1="75" x2="35" y2="65"/><line x1="65" y1="35" x2="80" y2="25"/><line x1="5" y1="50" x2="25" y2="50"/><line x1="75" y1="50" x2="95" y2="50"/><line x1="25" y1="20" x2="35" y2="35"/><line x1="65" y1="80" x2="75" y2="65"/><line x1="25" y1="80" x2="35" y2="65"/><line x1="65" y1="20" x2="75" y2="35"/></svg>',
    '<svg viewBox="0 0 100 100" fill="none" stroke="white" stroke-width="1.2" stroke-linecap="round"><line x1="50" y1="8" x2="50" y2="28"/><line x1="50" y1="72" x2="50" y2="92"/><line x1="28" y1="28" x2="40" y2="40"/><line x1="60" y1="60" x2="72" y2="72"/><line x1="28" y1="72" x2="40" y2="60"/><line x1="60" y1="28" x2="72" y2="40"/><line x1="8" y1="50" x2="28" y2="50"/><line x1="72" y1="50" x2="92" y2="50"/><line x1="22" y1="22" x2="28" y2="28"/><line x1="72" y1="72" x2="78" y2="78"/><line x1="22" y1="78" x2="28" y2="72"/><line x1="72" y1="22" x2="78" y2="28"/><circle cx="50" cy="50" r="3" fill="white"/></svg>',
    '<svg viewBox="0 0 100 100" fill="none" stroke="white" stroke-width="1" stroke-linecap="round"><line x1="50" y1="2" x2="50" y2="22"/><line x1="50" y1="78" x2="50" y2="98"/><line x1="25" y1="25" x2="38" y2="38"/><line x1="62" y1="62" x2="75" y2="75"/><line x1="25" y1="75" x2="38" y2="62"/><line x1="62" y1="25" x2="75" y2="38"/><line x1="2" y1="50" x2="22" y2="50"/><line x1="78" y1="50" x2="98" y2="50"/><line x1="30" y1="15" x2="38" y2="25"/><line x1="62" y1="75" x2="70" y2="85"/><line x1="30" y1="85" x2="38" y2="75"/><line x1="62" y1="15" x2="70" y2="25"/><line x1="15" y1="30" x2="25" y2="38"/><line x1="75" y1="62" x2="85" y2="70"/><line x1="15" y1="70" x2="25" y2="62"/><line x1="75" y1="30" x2="85" y2="38"/></svg>',
    '<svg viewBox="0 0 100 100" fill="none" stroke="white" stroke-width="1.3" stroke-linecap="round"><path d="M50 5 L50 25 M50 75 L50 95 M25 25 L38 38 M62 62 L75 75 M25 75 L38 62 M62 25 L75 38 M5 50 L25 50 M75 50 L95 50 M18 18 L28 28 M72 72 L82 82 M18 82 L28 72 M72 18 L82 28"/><circle cx="50" cy="50" r="4" fill="rgba(255,255,255,0.9)"/></svg>',
    '<svg viewBox="0 0 100 100" fill="none" stroke="white" stroke-width="1.8" stroke-linecap="round"><line x1="50" y1="0" x2="50" y2="20"/><line x1="50" y1="80" x2="50" y2="100"/><line x1="15" y1="15" x2="30" y2="30"/><line x1="70" y1="70" x2="85" y2="85"/><line x1="15" y1="85" x2="30" y2="70"/><line x1="70" y1="15" x2="85" y2="30"/><line x1="0" y1="50" x2="20" y2="50"/><line x1="80" y1="50" x2="100" y2="50"/><line x1="25" y1="10" x2="35" y2="22"/><line x1="65" y1="78" x2="75" y2="90"/><line x1="25" y1="90" x2="35" y2="78"/><line x1="65" y1="10" x2="75" y2="22"/><line x1="10" y1="25" x2="22" y2="35"/><line x1="78" y1="65" x2="90" y2="75"/><line x1="10" y1="75" x2="22" y2="65"/><line x1="78" y1="25" x2="90" y2="35"/></svg>'
];

function initSnowfall() {
    const container = document.getElementById('snowfall');
    if (!container) return;

    const style = document.createElement('style');
    style.textContent = `
        .snowflake { pointer-events: none; will-change: transform; position: absolute; overflow: visible; }
        .snowflake svg { display: block; filter: drop-shadow(0 0 3px rgba(255,255,255,0.6)); }
        @keyframes snow-fall-1 { 0% { transform: translateY(-30px) translateX(0) rotate(0deg); opacity: 0.9; } 100% { transform: translateY(100vh) translateX(35px) rotate(360deg); opacity: 0.95; } }
        @keyframes snow-fall-2 { 0% { transform: translateY(-30px) translateX(0) rotate(0deg); opacity: 0.75; } 100% { transform: translateY(100vh) translateX(-45px) rotate(-360deg); opacity: 0.9; } }
        @keyframes snow-fall-3 { 0% { transform: translateY(-30px) translateX(0) rotate(0deg); opacity: 0.88; } 100% { transform: translateY(100vh) translateX(55px) rotate(200deg); opacity: 0.92; } }
        @keyframes snow-fall-4 { 0% { transform: translateY(-30px) translateX(0) rotate(0deg); opacity: 0.8; } 100% { transform: translateY(100vh) translateX(-25px) rotate(-200deg); opacity: 0.93; } }
        @keyframes snow-fall-5 { 0% { transform: translateY(-30px) translateX(0) rotate(0deg); opacity: 0.85; } 100% { transform: translateY(100vh) translateX(40px) rotate(280deg); opacity: 0.9; } }
    `;
    document.head.appendChild(style);

    const animations = ['snow-fall-1', 'snow-fall-2', 'snow-fall-3', 'snow-fall-4', 'snow-fall-5'];
    const count = 70;

    for (let i = 0; i < count; i++) {
        const flake = document.createElement('div');
        const size = Math.random() * 16 + 10;
        const svg = snowflakeSVGs[Math.floor(Math.random() * snowflakeSVGs.length)];
        const anim = animations[Math.floor(Math.random() * animations.length)];
        const duration = Math.random() * 5 + 6;
        const delay = Math.random() * 12;

        flake.className = 'snowflake';
        flake.style.cssText = `width:${size}px;height:${size}px;left:${Math.random()*100}vw;top:-40px;animation:${anim} ${duration}s linear infinite;animation-delay:${delay}s`;
        flake.innerHTML = svg;
        const svgEl = flake.querySelector('svg');
        if (svgEl) { svgEl.setAttribute('width','100%'); svgEl.setAttribute('height','100%'); }
        container.appendChild(flake);
    }
}

// ===== Mobile Navigation =====
function initMobileNav() {
    const toggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (!toggle || !navLinks) return;

    toggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        toggle.classList.toggle('active');
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            toggle.classList.remove('active');
        });
    });
}

// ===== Smooth header on scroll =====
function initHeaderScroll() {
    const header = document.querySelector('.header');
    if (!header) return;

    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 100) {
            header.style.background = 'rgba(10, 10, 10, 0.98)';
        } else {
            header.style.background = 'rgba(10, 10, 10, 0.95)';
        }
        lastScroll = currentScroll;
    });
}

// ===== Initialize on DOM ready =====
document.addEventListener('DOMContentLoaded', () => {
    initSnowfall();
    initMobileNav();
    initHeaderScroll();
});
