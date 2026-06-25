document.addEventListener('DOMContentLoaded', () => {
    const overlay = document.getElementById('popup-window');
    const open = document.getElementById('popup-open');
    const close = document.querySelector('.popup-close');

    open.addEventListener('click', () => {
        overlay.classList.add('select');
    });

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) overlay.classList.remove('select');
    });

    if (close) {
        close.addEventListener('click', () => {
            overlay.classList.remove('select');
        });
    }

});