document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const back = document.querySelector('.arrow-left');
    const next = document.querySelector('.arrow-right');

    let currentslide = 0;
    let touchStartX = 0;
    let touchEndX = 0;

    const slider = document.querySelector('.slides');

    slider.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
    });

    slider.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].clientX;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > 40) {
            if (diff > 0) {
                changeslide(currentslide + 1);
            } else {
                changeslide(currentslide - 1);
            }
        }
    });
    function changeslide(index) {
        slides[currentslide].classList.remove('current');
        dots[currentslide].classList.remove('current');
        if (index >= slides.length) {
            currentslide = 0;
        } else if (index < 0) {
            currentslide = slides.length - 1;
        } else {
            currentslide = index;
        }
        slides[currentslide].classList.add('current');
        dots[currentslide].classList.add('current');
    }

    if (next) {
        next.addEventListener('click', () => changeslide(currentslide + 1));
    }
    if (back) {
        back.addEventListener('click', () => changeslide(currentslide - 1));
    }
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => changeslide(index));
    });
});
