// Toggle mobile navigation menu
function toggleMenu() {
    var nav = document.getElementById("navLinks");
    nav.classList.toggle("show");
}

// Filter bakery menu items by category
function filterMenu(category, clickedButton) {
    var cards = document.getElementsByClassName("menu-card");
    var buttons = document.getElementsByClassName("filter-btn");

    for (var i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove("active");
    }
    clickedButton.classList.add("active");

    for (var j = 0; j < cards.length; j++) {
        var itemCategory = cards[j].getAttribute("data-category");
        if (category === "all" || itemCategory === category) {
            cards[j].style.display = "block";
        } else {
            cards[j].style.display = "none";
        }
    }
}

// Handle Custom Cake Inquiry Form submission
function submitInquiry(event) {
    event.preventDefault();
    var name = document.getElementById("custName").value;
    var cake = document.getElementById("cakeType").value;
    var msg = document.getElementById("formMessage");

    msg.textContent = "Thank you, " + name + "! Your inquiry for " + cake + " has been recorded. Camdin Patisserie will contact you shortly.";
    document.getElementById("orderForm").reset();
}