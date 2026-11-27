
const links = document.querySelectorAll("nav a");

links.forEach(function(link) {
    link.addEventListener("click", function() {
        console.log("Navigating to " + link.textContent);
    });
});

const exploreButton = document.querySelector(".home .btn");

exploreButton.addEventListener("click", function() {
    console.log("Welcome to Manjula's Portfolio!");
});

const cards = document.querySelectorAll(".card");

cards.forEach(function(card) {
    card.addEventListener("mouseenter", function() {
        card.style.borderBottomColor = "white";
    });

    card.addEventListener("mouseleave", function() {
        card.style.borderBottomColor = "#d4af37";
    });
});

console.log("Welcome to Manjula's Portfolio!");
