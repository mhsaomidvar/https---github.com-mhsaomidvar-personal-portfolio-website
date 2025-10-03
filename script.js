const follower = document.getElementById('cursor-follower');

// Mouse takipçisi
window.addEventListener('mousemove', (event) => {
    const x = event.clientX;
    const y = event.clientY;
    follower.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
});

// İlk yüklenme animasyonu
window.addEventListener('DOMContentLoaded', () => {
    const loadElements = document.querySelectorAll('.animate-on-load');
    loadElements.forEach(el => el.classList.add('visible'));
});

// Scroll animasyonu için Intersection Observer
const observerOptions = {
    threshold: 0.1 // elementin %10'u görünür olduğunda tetiklenir
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add('visible');
            //observer.unobserve(entry.target); // bir kez görünür olunca artık gözlemlemez
        }else{
            entry.target.classList.remove('visible')
        }
    });
}, observerOptions);

// Tüm scroll animasyonu elementlerini gözlemle
const scrollElements = document.querySelectorAll('.animate-on-scroll');
scrollElements.forEach(el => observer.observe(el));




