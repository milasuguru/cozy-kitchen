const swiper = new Swiper('.swiper', {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: false,
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    breakpoints: {
        1024: {
            slidesPerView: 3,
            spaceBetween: 20,
        }
    }
});

document.querySelector('.gallery-btn--prev').addEventListener('click', () => swiper.slidePrev());
document.querySelector('.gallery-btn--next').addEventListener('click', () => swiper.slideNext());

document.querySelectorAll('.accordion__header').forEach(button => {
    button.addEventListener('click', () => {
        const item = button.parentElement;
        const icon = button.querySelector('.accordion__icon');

        item.classList.toggle('active');
        icon.textContent = item.classList.contains('active') ? '−' : '+';
    });
});

const form = document.getElementById('bookingForm');
const popup = document.getElementById('popup');
const closeBtn = document.getElementById('closePopup');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name    = form.querySelector('input[name="name"]').value.trim();
    const surname = form.querySelector('input[name="surname"]').value.trim();
    const email   = form.querySelector('input[name="email"]').value.trim();
    const phone   = form.querySelector('input[name="phone"]').value.trim();

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const phoneOk = phone.replace(/\D/g, '').length >= 10;

    if (!name || !surname || !emailOk || !phoneOk) {
        alert('Пожалуйста, заполните все поля корректно.');
        return;
    }

    popup.classList.add('active');
});

closeBtn.addEventListener('click', () => {
    popup.classList.remove('active');
    form.reset();
});

popup.addEventListener('click', (e) => {
    if (e.target === popup) {
        popup.classList.remove('active');
        form.reset();
    }
});