/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById('nav-menu'),
    navToggle = document.getElementById('nav-toggle'),
    navClose = document.getElementById('nav-close');

/* Menu show */
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu');
    });
}

/* Menu hidden */
if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
}

/*=============== REMOVE MENU MOBILE ===============*/
const navLink = document.querySelectorAll('.nav__link');

const linkAction = () => {
    navMenu.classList.remove('show-menu');
}
navLink.forEach(n => n.addEventListener('click', linkAction));

/*=============== CHANGE BACKGROUND HEADER ===============*/
const scrollHeader = () => {
    const header = document.getElementById('header');
    this.scrollY >= 50 ? header.classList.add('scroll-header')
        : header.classList.remove('scroll-header');
}
window.addEventListener('scroll', scrollHeader);

/*=============== TESTIMONIAL SWIPER ===============*/
let testimonialSwiper = new Swiper(".testimonial-swiper", {
    spaceBetween: 30,
    loop: true,

    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
});

/*=============== NEW SWIPER ===============*/
let newSwiper = new Swiper(".new-swiper", {
    spaceBetween: 24,
    loop: true,

    breakpoints: {
        576: {
            slidesPerView: 2,
        },
        768: {
            slidesPerView: 3,
        },
        1024: {
            slidesPerView: 4,
        },
    },
});

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll('section[id]');

const scrollActive = () => {
    const scrollDown = window.scrollY;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight,
            sectionTop = current.offsetTop - 58,
            sectionId = current.getAttribute('id'),
            sectionsClass = document.querySelector('.nav__menu a[href*=' + sectionId + ']');

        if (scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight) {
            sectionsClass.classList.add('active-link');
        } else {
            sectionsClass.classList.remove('active-link');
        }
    });
}
window.addEventListener('scroll', scrollActive);

/*=============== SHOW SCROLL UP ===============*/
const scrollUp = () => {
    const scrollUp = document.getElementById('scroll-up');
    this.scrollY >= 350 ? scrollUp.classList.add('show-scroll')
        : scrollUp.classList.remove('show-scroll');
}
window.addEventListener('scroll', scrollUp);

/*=============== SHOW CART ===============*/
const cart = document.getElementById('cart'),
    cartShop = document.getElementById('cart-shop'),
    cartClose = document.getElementById('cart-close');

/*===== CART SHOW =====*/
if (cartShop) {
    cartShop.addEventListener('click', () => {
        cart.classList.add('show-cart');
    });
}

/*===== CART HIDDEN =====*/
if (cartClose) {
    cartClose.addEventListener('click', () => {
        cart.classList.remove('show-cart');
    });
}

/*=============== DARK LIGHT THEME ===============*/
const themeButton = document.getElementById('theme-button');
const darkTheme = 'dark-theme';
const iconTheme = 'bx-sun';

// Previously selected topic (if user selected)
const selectedTheme = localStorage.getItem('selected-theme');
const selectedIcon = localStorage.getItem('selected-icon');

const getCurrentTheme = () => document.body.classList.contains(darkTheme) ? 'dark' : 'light';
const getCurrentIcon = () => themeButton.classList.contains(iconTheme) ? 'bx bx-moon' : 'bx bx-sun';

if (selectedTheme) {
    document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme);
    themeButton.classList[selectedIcon === 'bx bx-moon' ? 'add' : 'remove'](iconTheme);
}

themeButton.addEventListener('click', () => {
    document.body.classList.toggle(darkTheme);
    themeButton.classList.toggle(iconTheme);
    localStorage.setItem('selected-theme', getCurrentTheme());
    localStorage.setItem('selected-icon', getCurrentIcon());
});

/*=============== CART FUNCTIONALITY WITH IMAGE, QUANTITY & TOTAL ===============*/
const addToCartButtons = document.querySelectorAll('.products__button, .featured__button, .home__button, .new__button');
const cartContent = document.getElementById('cart');
let cartCount = 0;

// إنشاء عداد السلة
const cartBadge = document.createElement('span');
cartBadge.classList.add('cart-badge');
cartBadge.innerText = cartCount;
cartShop.appendChild(cartBadge);

// إجمالي السعر
const totalPriceElement = document.createElement('div');
totalPriceElement.classList.add('cart__total');
totalPriceElement.innerText = 'Total: $0';
cartContent.appendChild(totalPriceElement);

// تحديث السلة
function updateCart() {
    const cartItems = cartContent.querySelectorAll('.cart__item');
    cartCount = cartItems.length;
    cartBadge.innerText = cartCount;

    let total = 0;
    cartItems.forEach(item => {
        const priceText = item.querySelector('.cart__price').innerText;
        const priceNumber = parseFloat(priceText.replace('$', ''));
        const quantity = parseInt(item.querySelector('.cart__quantity').value);
        total += priceNumber * quantity;
    });
    totalPriceElement.innerText = `Total: $${total}`;
}

// إضافة المنتج للسلة
addToCartButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const productCard = e.target.closest('article, .home__data');

        const productName = productCard.querySelector('h3, .home__title').innerText;
        const productPrice = productCard.querySelector('span').innerText;
        const productImg = productCard.querySelector('img').src;

        const cartItem = document.createElement('div');
        cartItem.classList.add('cart__item');
        cartItem.innerHTML = `
            <img src="${productImg}" alt="${productName}" class="cart__img">
            <div class="cart__details">
                <h3 class="cart__name">${productName}</h3>
                <span class="cart__price">${productPrice}</span>
                <input type="number" class="cart__quantity" value="1" min="1">
            </div>
            <span class="cart__remove">X</span>
        `;

        cartContent.appendChild(cartItem);
        updateCart();

        // إزالة المنتج
        cartItem.querySelector('.cart__remove').addEventListener('click', () => {
            cartItem.remove();
            updateCart();
        });

        // تعديل الكمية
        cartItem.querySelector('.cart__quantity').addEventListener('input', () => {
            if (cartItem.querySelector('.cart__quantity').value < 1) {
                cartItem.querySelector('.cart__quantity').value = 1;
            }
            updateCart();
        });
    });
});
