
// DREAMSCAPE - Interactive Effects

// 1. Reveal elements when scrolling
const revealItems = document.querySelectorAll(
    '.about, .explore, .quote, .contact, .tile'
);

revealItems.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(35px)';
    item.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
});

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealItems.forEach(item => observer.observe(item));


// 2. Mouse movement glow effect
document.addEventListener('mousemove', event => {
    const x = (event.clientX / window.innerWidth) * 100;
    const y = (event.clientY / window.innerHeight) * 100;

    document.body.style.setProperty('--mouse-x', x + '%');
    document.body.style.setProperty('--mouse-y', y + '%');
});


// 3. Interactive button message
const exploreButton = document.querySelector('.main-btn');

if (exploreButton) {
    exploreButton.addEventListener('click', () => {
        document.body.classList.add('exploring');

        setTimeout(() => {
            document.body.classList.remove('exploring');
        }, 1000);
    });
}


// 4. Dynamic footer year
const footerYear = document.querySelector('footer small');

if (footerYear) {
    footerYear.textContent =
        '© ' + new Date().getFullYear() +
        ' DREAMSCAPE. All rights reserved.';
}


// 5. Console welcome message
console.log(
    '%c Welcome to DREAMSCAPE! ',
    'background: linear-gradient(90deg,#ff5e9c,#9561ff); color:white; font-size:18px; padding:12px; border-radius:8px;'
);
