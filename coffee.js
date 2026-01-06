
document.querySelector(".homeButton").addEventListener("click", function(e) {
    e.preventDefault();

    const homeSection = document.getElementById("homeSection");
    const allSections = document.querySelectorAll("section");

    // Hide all sections
    allSections.forEach(sec => {
        sec.classList.add("hidden");
    });

    // Show ONLY the menu section
    homeSection.classList.remove("hidden");

    // Smooth scroll to menu section
    homeSection.scrollIntoView({ behavior: "smooth" });
});


document.querySelector(".menuButton").addEventListener("click", function(e) {
    e.preventDefault();

    const menuSection = document.getElementById("menuSection");
    const allSections = document.querySelectorAll("section");

    // Hide all sections
    allSections.forEach(sec => {
        sec.classList.add("hidden");
    });

    // Show ONLY the menu section
    menuSection.classList.remove("hidden");

    // Smooth scroll to menu section
    menuSection.scrollIntoView({ behavior: "smooth" });
});
document.querySelector(".aboutButton").addEventListener("click", function(e) {
    e.preventDefault();

    const aboutSection = document.getElementById("aboutSection");
    const allSections = document.querySelectorAll("section");

    // Hide all sections
    allSections.forEach(sec => {
        sec.classList.add("hidden");
    });

    // Show ONLY the menu section
    aboutSection.classList.remove("hidden");

    // Smooth scroll to menu section
    menuSection.scrollIntoView({ behavior: "smooth" });
});




    const slides = document.querySelectorAll(".slide");
    let currentIndex = 0;
    let prevIndex = 0;

    function showSlide(index, direction) {
        slides[prevIndex].classList.remove("active");
        slides[prevIndex].classList.add(
            direction === "next" ? "exit-left" : "exit-right"
        );

        slides[index].classList.remove("exit-left", "exit-right");
        slides[index].classList.add("active");

        prevIndex = index;
    }

    function nextTopic() {
        const newIndex = (currentIndex + 1) % slides.length;
        showSlide(newIndex, "next");
        currentIndex = newIndex;
    }

    function prevTopic() {
        const newIndex = (currentIndex - 1 + slides.length) % slides.length;
        showSlide(newIndex, "prev");
        currentIndex = newIndex;
    }





// CATEGORY BUTTON CLICK
const categoryButtons = document.querySelectorAll(".categoryBtn");
const productLists = document.querySelectorAll(".productList");

categoryButtons.forEach(btn => {
    btn.addEventListener("click", () => {

        // Hide all product lists
        productLists.forEach(list => list.classList.add("hidden"));

        // Show selected category
        const target = btn.getAttribute("data-category");
        document.getElementById(target).classList.remove("hidden");
    });
});




document.querySelectorAll(".bestsellerContainer").forEach(container => {
    const cards = container.querySelectorAll(".bestsellerProduct");

    cards.forEach(card => {
        const img = card.querySelector(".bestsellerProductImg img");

        img.addEventListener("click", (e) => {
            e.stopPropagation();

            // Blur only this container
            container.classList.add("blurred");

            // Remove active from all cards in this container
            cards.forEach(c => {
                c.classList.remove("active", "expandedCard");
            });

            // Activate clicked card
            card.classList.add("active", "expandedCard");
        });
    });

    // Remove blur when clicking outside cards
    document.addEventListener("click", (e) => {
        if (!e.target.closest(".bestsellerProduct")) {
            container.classList.remove("blurred");
            cards.forEach(c => {
                c.classList.remove("active", "expandedCard");
            });
        }
    });
});





const productItems = document.querySelectorAll(".bestsellerProduct");
const productContainer = document.querySelector(".bestsellerContainer");

productItems.forEach(item => {
    const productImage = item.querySelector(".bestsellerProductImg img");

    productImage.addEventListener("click", () => {
        // Blur all cards
        productContainer.classList.add("blurred");

        // Remove expanded class from all
        productItems.forEach(i => i.classList.remove("expandedCard"));

        // Add expanded class to clicked one
        item.classList.add("expandedCard");
    });
});
document.addEventListener("click", (e) => {
    // If click is NOT inside any .bestsellerProduct
    if (!e.target.closest(".bestsellerProduct")) {
        // Remove blur
        productContainer.classList.remove("blurred");

        // Remove expanded class from all cards
        productItems.forEach(i => i.classList.remove("expandedCard"));
    }
});

// hamburger menu for mobile view
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('show');
});

navLinks.addEventListener('click', () => {
    if (window.matchMedia("(max-width: 768px)").matches) {
        navLinks.classList.remove('show'); // close menu
    }
});


let cart = [];

// ---------------------------
// ADD ITEM TO CART
// ---------------------------
document.querySelectorAll(".bestsellerProduct button").forEach(btn => {
    btn.addEventListener("click", function () {

        const product = this.closest(".bestsellerProduct");

        const priceText = product.querySelector(".bestsellerProductImg h5").textContent;
        const price = parseInt(priceText.replace(/[^0-9]/g, ""));

        const name = product.querySelector(".bestsellerProductInfo h5").textContent.trim();
        const img  = product.querySelector(".bestsellerProductImg img").src;

        let existing = cart.find(p => p.name === name);

        if (existing) {
            existing.qty++;
        } else {
            cart.push({
                name,
                price,
                img,
                qty: 1
            });
        }

        updateCartIcon();
    });
});


// ---------------------------
// OPEN CART  
// --
document.querySelector(".shoppingCart").addEventListener("click", () => {
    document.getElementById("cartPopup").classList.remove("hidden");
    renderCart();
});

// CLOSE CART
document.getElementById("closeCart").addEventListener("click", () => {
    document.getElementById("cartPopup").classList.add("hidden");
});

// ---------------------------
// RENDER CART ITEMS
// ---------------------------
function renderCart() {
    const cartItems = document.getElementById("cartItems");
    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        total += item.price * item.qty;

        cartItems.innerHTML += `
            <div class="cart-item">
                <img src="${item.img}" />
                <div>
                    <h4>${item.name}</h4>
                    <p>₹${item.price}</p>
                </div>

                <div class="qty-controls">
                    <button onclick="changeQty(${index}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button onclick="changeQty(${index}, 1)">+</button>
                </div>
            </div>
        `;
    });

    document.getElementById("cartTotal").textContent = total;
}
 let cartPopup = document.getElementById("cartPopup")
let placeOrder = document.querySelector(".place-order")
placeOrder.addEventListener("click",()=>{
    cartPopup.classList.add("hidden")
})

// ---------------------------
// CHANGE QUANTITY ( + / - )
// ---------------------------
function changeQty(index, value) {
    cart[index].qty += value;

    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }

    renderCart();
    updateCartIcon();
}

// ---------------------------
// UPDATE CART ICON COUNT
// ---------------------------
function updateCartIcon() {
    let count = cart.reduce((sum, p) => sum + p.qty, 0);

    let icon = document.querySelector(".shoppingCart");

    icon.setAttribute("data-count", count);
}


// PLACE ORDER BUTTON SWEET ALERT
document.querySelector(".place-order").addEventListener("click", function () {

    if (cart.length === 0) {
        Swal.fire({
            icon: 'warning',
            title: 'Your cart is empty!',
            text: 'Please add some items before placing an order.',
            confirmButtonColor: '#3085d6'
        });
        return;
    }

    Swal.fire({
        title: 'Order Placed Successfully!',
        text: 'Thank you for your purchase.',
        icon: 'success',
        confirmButtonColor: '#28a745',
        confirmButtonText: 'OK'
        
    }).then(() => {
        // Clear cart after OK
        cart = [];
        renderCart();
        updateCartIcon();
        document.getElementById("cartPopup").classList.add("hidden");
    });
});






const categoryCards = document.querySelectorAll(".festive");
const productSections = document.querySelectorAll(".productSection");
const festiveMenuSection = document.getElementById("menuSection");
let festiveSection = document.querySelectorAll("section")
categoryCards.forEach(card => {
    card.addEventListener("click", () => {

        // Hide all product sections
        productSections.forEach(section => {
            section.classList.add("hidden");
        });

        // Show selected category
        const targetCategory = card.getAttribute("data-category");
        document.getElementById(targetCategory).classList.remove("hidden");
    
       festiveSection.forEach(sec => {
        sec.classList.add("hidden");
    });

    // Show ONLY the menu section
    festiveMenuSection.classList.remove("hidden");

    // Smooth scroll to menu section
    festiveMenuSection.scrollIntoView({ behavior: "smooth" });    
    });
});


