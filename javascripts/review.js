document.addEventListener('DOMContentLoaded', function() {
    const list = document.getElementById('reviewsList');
    const leftBtn = document.getElementById('arrowLeft');
    const rightBtn = document.getElementById('arrowRight');
    let current = 1;
    const cards = document.querySelectorAll('.review-card');
    const max = cards.length - 2;

    function getCardWidth() {
        return cards[0].offsetWidth + parseFloat(getComputedStyle(list).gap);
    }

    list.scrollTo({ left: getCardWidth() * current, behavior: 'instant' });

    rightBtn.onclick = function() {
        current = current >= max ? 0 : current + 1;
        list.scrollTo({ left: getCardWidth() * current, behavior: 'smooth' });
    };

    leftBtn.onclick = function() {
        current = current <= 0 ? max : current - 1;
        list.scrollTo({ left: getCardWidth() * current, behavior: 'smooth' });
    };
        document.querySelectorAll('.review-form-stars .star').forEach(star => {
        star.addEventListener('click', function() {
            const value = parseInt(this.dataset.value);
            document.querySelectorAll('.review-form-stars .star').forEach(s => {
                s.src = parseInt(s.dataset.value) <= value
                    ? 'img/star-full.svg'
                    : 'img/star_empty.svg';
            });
        });
    });
});