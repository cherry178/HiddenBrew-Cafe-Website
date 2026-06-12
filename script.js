// ===== SELECT ELEMENTS =====
const searchForm = document.querySelector('.search-form');
const cartContainer = document.querySelector('.cart-items-container');

const searchBtn = document.querySelector('#search-btn');
const cartBtn = document.querySelector('#cart-btn');
const menuBtn = document.querySelector('#menu-btn');
const navbar = document.querySelector('.navbar');

// ===== SEARCH TOGGLE =====
searchBtn.onclick = () => {
    searchForm.classList.toggle('active');
    navbar.classList.remove('active');
};

document.addEventListener('click', (e) => {
    if (!searchBtn.contains(e.target) && !searchForm.contains(e.target)) {
        searchForm.classList.remove('active');
    }
});

// ===== CART TOGGLE =====
if (cartBtn && cartContainer) {
    cartBtn.onclick = () => {
        cartContainer.classList.toggle('active');
        searchForm.classList.remove('active');
        navbar.classList.remove('active');
    };
}


// ===== MENU TOGGLE =====
if (menuBtn) {
    menuBtn.onclick = () => {
        document.querySelector('nav ul').classList.toggle('active');
        searchForm.classList.remove('active');
    };
}

// ===== CLOSE ON SCROLL =====
window.onscroll = () => {
    
    navbar.classList.remove('active');
};

// ===== SMOOTH SCROLL (NAVBAR) =====
document.querySelectorAll('.navbar a').forEach(link => {
    link.addEventListener('click', function () {
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            window.scrollTo({
                top: target.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

// ===== CONTACT FORM =====
const form = document.querySelector('.contact-form');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = form.querySelector('input[type="text"]').value.trim();
    const email = form.querySelector('input[type="email"]').value.trim();
    const phone = form.querySelector('input[type="number"]').value.trim();

    if (!name || !email || !phone) {
        alert("Please fill all fields");
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        alert("Enter valid email");
        return;
    }

    if (phone.length < 10) {
        alert("Enter valid phone number");
        return;
    }

    alert("Form submitted successfully!");
    form.reset();
});

// ===== BUTTON CLICK EFFECT =====
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', () => {
        btn.style.transform = "scale(0.95)";
        setTimeout(() => {
            btn.style.transform = "";
        }, 150);
    });
});


// =====================================================
// ✅ NEW FEATURE: HERO BUTTON NAVIGATION (ADDED PART)
// =====================================================

// ===== HERO BUTTON FIX =====

// Explore → Menu
const exploreBtn = document.querySelector('#explore-btn');

exploreBtn.addEventListener('click', function (e) {
    e.preventDefault();

    const target = document.querySelector('#menu');

    if (target) {
        window.scrollTo({
            top: target.offsetTop - 70,
            behavior: 'smooth'
        });
    }
});

// Visit → Contact
const visitBtn = document.querySelector('#visit-btn');

visitBtn.addEventListener('click', function (e) {
    e.preventDefault();

    const target = document.querySelector('#contact');

    if (target) {
        window.scrollTo({
            top: target.offsetTop - 70,
            behavior: 'smooth'
        });
    }
});

// ===== SEARCH FILTER FUNCTION =====

const searchInput = document.querySelector('#search-box');
const menuCards = document.querySelectorAll('.menu-card');

let firstSearch = true;

searchInput.addEventListener('input', function () {
    const searchValue = this.value.toLowerCase().trim();

    // 🔥 Scroll to menu only once when typing starts
    if (firstSearch && searchValue !== "") {
        document.querySelector('#menu').scrollIntoView({
            behavior: 'smooth'
        });
        firstSearch = false;
    }

    if (searchValue === "") {
        firstSearch = true;
    }

    let found = false;

    menuCards.forEach(card => {
        const title = card.querySelector('.menu-title').textContent.toLowerCase();

        if (title.includes(searchValue) || searchValue === "") {
            card.style.display = "";
            found = true;
        } else {
            card.style.display = "none";
        }
    });

    const noResult = document.querySelector('#no-result');

    if (noResult) {
        noResult.style.display = found ? "none" : "block";
    }
});

// ===============================
// 🛒 ORDER SYSTEM (NEW CODE)
// ===============================

const plusBtns = document.querySelectorAll('.plus');
const minusBtns = document.querySelectorAll('.minus');
const orderList = document.getElementById('order-list');
const totalElement = document.getElementById('total');

let order = {}; // stores items

// ===== GET ITEM DATA =====
function getItemData(card) {
    const name = card.querySelector('.menu-title').innerText;
    const priceText = card.querySelector('.menu-price').innerText;
    const price = parseFloat(priceText.replace('$', ''));

    return { name, price };
}

// ===== UPDATE UI =====
function updateOrderUI() {
    orderList.innerHTML = "";
    let total = 0;

    for (let item in order) {
        const itemData = order[item];

        if (itemData.qty > 0) {
            const div = document.createElement('div');
            div.classList.add('order-item');

            div.innerHTML = `
            <span>${item} x ${itemData.qty}</span>
            <span>₹${(itemData.qty * itemData.price).toFixed(2)}</span>
            <button class="remove-btn" onclick="removeItem('${item}')">✕</button>
            `;            
            orderList.appendChild(div);

            total += itemData.qty * itemData.price;
        }
    }

    totalElement.innerText = total.toFixed(2);
}

// ===== REMOVE ITEM =====
function removeItem(name) {
    if (order[name]) {
        order[name].qty = 0;

        // reset UI quantity
        document.querySelectorAll('.menu-card').forEach(card => {
            const title = card.querySelector('.menu-title').innerText;
            if (title === name) {
                card.querySelector('.qty').innerText = 0;
            }
        });

        updateOrderUI();
    }
}

// ===== PLUS BUTTON =====
plusBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const card = btn.closest('.menu-card');
        const qtyElement = card.querySelector('.qty');

        let qty = parseInt(qtyElement.innerText);
        qty++;
        qtyElement.innerText = qty;

        const { name, price } = getItemData(card);

        if (!order[name]) {
            order[name] = { price: price, qty: 0 };
        }

        order[name].qty = qty;

        updateOrderUI();
    });
});

// ===== MINUS BUTTON =====
minusBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const card = btn.closest('.menu-card');
        const qtyElement = card.querySelector('.qty');

        let qty = parseInt(qtyElement.innerText);

        if (qty > 0) {
            qty--;
            qtyElement.innerText = qty;

            const { name } = getItemData(card);

            if (order[name]) {
                order[name].qty = qty;
            }

            updateOrderUI();
        }
    });
});

// ===== PLACE ORDER =====
document.getElementById('place-order').addEventListener('click', () => {
    const tableNumber = document.getElementById('table-number').value.trim();

    // ❌ No table number
    if (!tableNumber) {
        alert("Please enter table number");
        return;
    }

    // ❌ No items
    let hasItems = false;

    for (let item in order) {
        if (order[item].qty > 0) {
            hasItems = true;
            break;
        }
    }

    if (!hasItems) {
        alert("Please add item to be ordered");
        return;
    }

    // ✅ SUCCESS
    alert("Order placed successfully! ☕");

    // 🔄 RESET EVERYTHING AFTER ORDER
    order = {};
    totalElement.innerText = "0";
    document.getElementById('order-list').innerHTML = "";
    document.getElementById('table-number').value = "";

    // reset quantities in UI
    document.querySelectorAll('.qty').forEach(q => q.innerText = "0");
});