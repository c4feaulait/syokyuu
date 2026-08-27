window.addEventListener('DOMContentLoaded', () => {
    const hamburgerButton = document.querySelector('.hamburger');
    const hamburgerMenu = document.querySelector('.hamburger-menu');

    hamburgerButton.addEventListener('click', ()=> {
        hamburgerButton.classList.toggle('is-open');
        hamburgerMenu?.classList.toggle('is-open');
    })
})