// ==================== CART FUNCTIONALITY ==================== //
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// عناصر HTML
const cartContainer = document.querySelector(".cart__container");
const cartCount = document.querySelector(".cart__prices-item");
const cartTotal = document.querySelector(".cart__prices-total");

// تحديث واجهة الكارت
function updateCartUI() {
    cartContainer.innerHTML = "";

    let total = 0;
    let itemsCount = 0;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        itemsCount += item.quantity;

        cartContainer.innerHTML += `
        <article class="cart__card">
            <div class="cart__box">
                <img src="${item.img}" alt="${item.name}" class="cart__img">
            </div>
            <div class="cart__details">
                <h3 class="cart__title">${item.name}</h3>
                <span class="cart__price">$${item.price}</span>

                <div class="cart__amount">
                    <div class="cart__amount-content">
                        <span class="cart__amount-box" onclick="changeQuantity(${index}, -1)">
                            <i class='bx bx-minus'></i>
                        </span>
                        <span class="cart__amount-number">${item.quantity}</span>
                        <span class="cart__amount-box" onclick="changeQuantity(${index}, 1)">
                            <i class='bx bx-plus'></i>
                        </span>
                    </div>
                    <i class='bx bx-trash-alt cart__amount-trash' onclick="removeFromCart(${index})"></i>
                </div>
            </div>
        </article>
        `;
    });

    cartCount.textContent = `${itemsCount} item${itemsCount !== 1 ? "s" : ""}`;
    cartTotal.textContent = `$${total}`;
    localStorage.setItem("cart", JSON.stringify(cart));
}

// إضافة منتج للكارت
function addToCart(name, price, img) {
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ name, price, img, quantity: 1 });
    }
    updateCartUI();
}

// تعديل الكمية
function changeQuantity(index, delta) {
    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    updateCartUI();
}

// حذف منتج
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// ربط كل زرار "ADD TO CART"
document.querySelectorAll(".featured__button, .products__button, .new__button, .home__button").forEach(btn => {
    btn.addEventListener("click", (e) => {
        const card = e.target.closest("article"); // الكارد نفسه
        const name = card.querySelector("h3").textContent;
        const price = parseInt(card.querySelector("span").textContent.replace("$",""));
        const img = card.querySelector("img").src;
        addToCart(name, price, img);
    });
});

// أول تحديث عند فتح الصفحة
updateCartUI();

// ==================== NAV & CART TOGGLE ==================== //
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close')

// فتح وقفل المينيو
if(navToggle){
    navToggle.addEventListener('click', () =>{
        navMenu.classList.add('show-menu')
    })
}
if(navClose){
    navClose.addEventListener('click', () =>{
        navMenu.classList.remove('show-menu')
    })
}

// فتح وقفل السلة
const cartEl = document.getElementById('cart'),
      cartShop = document.getElementById('cart-shop'),
      cartClose = document.getElementById('cart-close')

if(cartShop){
    cartShop.addEventListener('click', () =>{
        cartEl.classList.add('show-cart')
    })
}
if(cartClose){
    cartClose.addEventListener('click', () =>{
        cartEl.classList.remove('show-cart')
    })
}
