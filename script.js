gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({ 
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) 
});

function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
requestAnimationFrame(raf);

function addToCart(product) {
    const oldToast = document.querySelector('.custom-toast');
    if (oldToast) oldToast.remove();

    const toast = document.createElement('div');
    toast.className = 'custom-toast';
    toast.innerHTML = `🛒 <b>${product}</b> ditambahkan ke koleksi!`;
    toast.style = `
        position: fixed; bottom: 30px; left: 50%; 
        transform: translateX(-50%); background: #1a1a1a; 
        color: white; padding: 14px 30px; border-radius: 50px; 
        z-index: 10000; border: 1px solid #e3000b;
        box-shadow: 0 10px 40px rgba(0,0,0,0.6); 
        font-family: 'Outfit', sans-serif; font-size: 0.9rem;
    `;
    document.body.appendChild(toast);
    
    gsap.fromTo(toast, 
        { y: 50, opacity: 0, x: "-50%" }, 
        { y: 0, opacity: 1, duration: 0.5, ease: "back.out(1.7)" }
    );
    
    setTimeout(() => {
        gsap.to(toast, { opacity: 0, y: -20, duration: 0.4, onComplete: () => toast.remove() });
    }, 3000);
}

let loaded = 0;
let pInterval = setInterval(() => {
    loaded += Math.floor(Math.random() * 15) + 5;
    if (loaded >= 100) {
        loaded = 100;
        clearInterval(pInterval);
        setTimeout(() => {
            gsap.to("#preloader", { 
                opacity: 0, duration: 0.8, 
                onComplete: () => {
                    document.getElementById("preloader").style.display = "none";
                    initAnimations();
                    ScrollTrigger.refresh();
                }
            });
        }, 500);
    }
    document.getElementById("progress").innerText = `${loaded}%`;
    document.getElementById("loader-bar").style.width = `${loaded}%`;
}, 120);

function initAnimations() {
    if(document.querySelector('.product-grid')) {
        gsap.fromTo(".product-card", 
            { y: 80, opacity: 0 },
            { 
                y: 0, opacity: 1, stagger: 0.15, duration: 1, 
                ease: "power4.out",
                scrollTrigger: { trigger: ".product-grid", start: "top 85%" }
            }
        );
    }

    if(document.querySelector('.comment-bubble')) {
        gsap.fromTo(".comment-bubble", 
            { y: 40, opacity: 0 },
            { 
                y: 0, opacity: 1, stagger: 0.2, duration: 0.8,
                ease: "power3.out",
                scrollTrigger: { trigger: "#testimoni", start: "top 85%" }
            }
        );
    }
}

document.addEventListener('mousemove', e => {
    document.querySelectorAll('.product-card').forEach(card => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    });
});

window.addEventListener('resize', () => { ScrollTrigger.refresh(); });