// HangryHub - JavaScript


// 1. SEARCH FUNCTION

let searchBox = document.querySelector("#home input");

searchBox.addEventListener("input", function() {

    let searchValue = searchBox.value.toLowerCase();

    let foodCards = document.querySelectorAll(".food-card");

    foodCards.forEach(function(card) {

        let foodName = card.querySelector("h3").innerText.toLowerCase();

        if (foodName.includes(searchValue)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});


// 2. MOOD FILTERING

let moodButtons = document.querySelectorAll("#moods button");

let foodCards = document.querySelectorAll(".food-card");

moodButtons.forEach(function(button, index) {

    button.addEventListener("click", function() {

        foodCards.forEach(function(card) {

            let foodName = card.querySelector("h3").innerText;

            if (index === 0) {
                card.style.display = "block";
            }

            else if (index === 1) {
                if (foodName.includes("Pizza")) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            }

            else if (index === 2) {
                if (foodName.includes("Burger") || foodName.includes("Fries")) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            }

            else if (index === 3) {
                card.style.display = "block";
            }

        });

        searchBox.value = "";

    });

});


// 3. SHOPPING CART

let cart = [];

let cartSection = document.querySelector("#cart");

function updateCart() {

    let cartHTML = "<h2>Your Cart 🛒</h2>";

    let total = 0;

    if (cart.length === 0) {
        cartHTML += "<p>No items added yet!</p>";
    }

    cart.forEach(function(item, index) {

        let itemTotal = item.price * item.quantity;

        total = total + itemTotal;

        cartHTML += `
            <div class="cart-item">

                <h3>${item.name}</h3>

                <p>₹${item.price} x ${item.quantity}</p>

                <button onclick="changeQuantity(${index}, 1)">+</button>

                <button onclick="changeQuantity(${index}, -1)">-</button>

            </div>
        `;

    });

    cartHTML += "<h3>Total: ₹" + total + "</h3>";

    cartHTML += '<button id="checkoutButton">Checkout</button>';

    cartSection.innerHTML = cartHTML;

    document.querySelector("#checkoutButton").addEventListener("click", function() {
        document.querySelector("#checkout").scrollIntoView({
            behavior: "smooth"
        });
    });

}


// 4. ADD TO CART

document.querySelectorAll(".food-card").forEach(function(card) {

    let button = card.querySelector("button");

    button.addEventListener("click", function() {

        let name = card.querySelector("h3").innerText;

        let price = parseInt(
            card.querySelector("p").innerText.match(/\d+/)[0]
        );

        let existingItem = cart.find(function(item) {
            return item.name === name;
        });

        if (existingItem) {
            existingItem.quantity++;
        } else {

            cart.push({
                name: name,
                price: price,
                quantity: 1
            });

        }

        updateCart();

        alert(name + " added to your cart!");

    });

});


// 5. CHANGE QUANTITY

function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();

}


// 6. CHECKOUT FORM

let checkoutForm = document.querySelector("#checkout form");

checkoutForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty! Add some food first.");
        return;
    }

    alert("Order placed successfully! Your food is on its way! 🍕");

    cart = [];

    updateCart();

    checkoutForm.reset();

});


// INITIAL CART DISPLAY

updateCart();
