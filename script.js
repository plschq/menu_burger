document.querySelectorAll('div.menu-burger-container').forEach(element => {
    element.addEventListener('click', function() {
        element.classList.toggle('opened');
    });
});
