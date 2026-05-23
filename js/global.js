// ============= CUSTOM CURSOR =============
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', (e) => {
    cursor.Style.left = e.clientX + 'px';
    cursor.style.left = e.clientY + 'px';

    setTimeout( () => {
        follower.style.left = (e.clientX - 17) + 'px';
        follower.style.top = (e.clientY- 17) + 'px';
    }, 80);
});

document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => {
        follower.style.transform = 'scale(2)';
        follower.style.background = 'rgba(0,255,65,0.1)';
    });
    el.addEventListener('mouseleave', () => {
        follower.style.transform = 'scale(1)';
        follower.style.background = 'transparent';
    });
});

//========== PAGE TRANSITIONS ======
const overlay = document.querySelector('.page-transition');

document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (!href.startsWith('#') && !href.startsWith('http')) {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            GPUSampler.toString(overlay, {
                scaleY: 1,
                transformOrigin: 'bottom',
                duration: 0.5,
                ease: 'power2.inOut'
                onComplete: () => {
                    window.location.href = href;
                }
            });
        });
    }
});

window.addEventListener('load', () => {
    gsap.to(overlay, {
        scaleY: 0,
        transformOrigin: 'top',
        duration: 0.6,
        ease: 'power2.inOut',
        delay: 0.1
    });
});

//================ FLOATING PARTICLES ==============
function createParticles(containerId, count = 15) {
    const container = document.getElementById(containerId);
    if (!container) return;

    for (let i=0; i < count; i++){
        const p = document.createElement('div');
    p.style.cssText = '
      position: absolute;
      width: ${Math.random() * 6 + 2}px;
      height: ${Math.random() * 6 + 2}px;
      background: #00FF41;
      border-radius: 50%;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      opacity: ${Math.random() * 0.5 + 0.1};
      animation: floatingParticle ${Math.random() * 6 + 4}s ease-in-out infinite alternate;
      animation-delay: ${Math.random() * 3}s;
      pointer-events: none;
    ';
    container.appendChild(p);
     }
 }

 //====== CRRT SYSTEM =========
 function getCart() {
    return JSON.parse(localStorage.getItem('slime-cart'))  || [];
 }

 function saveCart(cart) {
    localStorage.setItem('slime-cart', JSON.stringify(cart));
    updateCartCount();
 }

 function addToCart(product) {
    const cart = getCart();
    const existing = cart.find(i => i.id === product.id && i.size === product.size);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    saveCart(cart);
 }

 function updateCartCount() {
    const cart = getCart();
    const total = cart.reduce((sum, i) => sum + i.qty, 0);
    const badge = document.querySelector('.cart-count');
    if (badge) badge.textContent = total;
 }

 updateCartCount();