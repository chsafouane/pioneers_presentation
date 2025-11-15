const sections = ['hook', 'architecture', 'technology', 'demo', 'impact'];
let currentSection = 0;

function scrollToSection(index) {
    if (index >= 0 && index < sections.length) {
        currentSection = index;
        const section = document.getElementById(sections[index]);
        section.scrollIntoView({ behavior: 'smooth' });

        sections.forEach((sectionId, i) => {
            const el = document.getElementById(sectionId);
            if (i === index) {
                el.classList.add('active');
            } else {
                el.classList.remove('active');
            }
        });
    }
}

function nextSection() {
    if (currentSection < sections.length - 1) {
        scrollToSection(currentSection + 1);
    }
}

function previousSection() {
    if (currentSection > 0) {
        scrollToSection(currentSection - 1);
    }
}

document.addEventListener('keydown', (event) => {
    switch(event.key) {
        case ' ':
        case 'ArrowDown':
        case 'ArrowRight':
        case 'PageDown':
            event.preventDefault();
            nextSection();
            break;
        case 'ArrowUp':
        case 'ArrowLeft':
        case 'PageUp':
            event.preventDefault();
            previousSection();
            break;
        case 'Home':
            event.preventDefault();
            scrollToSection(0);
            break;
        case 'End':
            event.preventDefault();
            scrollToSection(sections.length - 1);
            break;
    }
});

let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', (event) => {
    touchStartY = event.changedTouches[0].screenY;
});

document.addEventListener('touchend', (event) => {
    touchEndY = event.changedTouches[0].screenY;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartY - touchEndY;

    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            nextSection();
        } else {
            previousSection();
        }
    }
}

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const sectionId = entry.target.id;
            currentSection = sections.indexOf(sectionId);
            entry.target.classList.add('active');
        }
    });
}, {
    threshold: 0.5
});

sections.forEach(sectionId => {
    const section = document.getElementById(sectionId);
    if (section) {
        observer.observe(section);
    }
});

window.addEventListener('load', () => {
    scrollToSection(0);
});

document.addEventListener('DOMContentLoaded', () => {
    const fadeInElements = document.querySelectorAll('.fade-in');
    const agentPhases = document.querySelectorAll('.agent-phase');
    const evidenceCards = document.querySelectorAll('.evidence-card');

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const fadeInObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
            }
        });
    }, observerOptions);

    fadeInElements.forEach(el => fadeInObserver.observe(el));
    agentPhases.forEach(el => fadeInObserver.observe(el));
    evidenceCards.forEach(el => fadeInObserver.observe(el));
});

let lastScrollTime = 0;
const scrollDelay = 1000;

window.addEventListener('wheel', (event) => {
    const now = Date.now();

    if (now - lastScrollTime < scrollDelay) {
        event.preventDefault();
        return;
    }

    const delta = Math.sign(event.deltaY);

    if (Math.abs(event.deltaY) > 10) {
        event.preventDefault();
        lastScrollTime = now;

        if (delta > 0) {
            nextSection();
        } else {
            previousSection();
        }
    }
}, { passive: false });
