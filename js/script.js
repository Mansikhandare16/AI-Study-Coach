// Smooth scroll for header links
const links = document.querySelectorAll('header ul li a');

links.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetSection = document.querySelector(link.getAttribute('href'));
        if(targetSection){
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Input focus glow
const input = document.querySelector('main section input');

input.addEventListener('focus', () => {
    input.style.backgroundColor = '#3A3975';
    input.style.color = '#FFD700';
});

input.addEventListener('blur', () => {
    input.style.backgroundColor = '#29275C';
    input.style.color = '#E0E0FF';
});

// Background image floating effect
const bgImg = document.querySelector('main section img');
window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    bgImg.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${y}px, 0)`;
});
