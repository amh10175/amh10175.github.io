window.onload = () => {
    const toggleNavBtn = document.getElementById('toggle-nav-btn');

    if (!toggleNavBtn) {
        return;
    }

    toggleNavBtn.innerHTML = '&#9776;';

    toggleNavBtn.addEventListener('click', () => {
        document.body.classList.toggle('nav-open');
        toggleNavBtn.innerHTML = document.body.classList.contains('nav-open')
            ? '&#x2715'
            : '&#9776;';
        toggleNavBtn.setAttribute(
            'aria-expanded',
            document.body.classList.contains('nav-open') ? 'true' : 'false'
        );
    });
};
