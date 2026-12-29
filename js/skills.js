document.addEventListener("DOMContentLoaded", () => {

    const cards = document.querySelectorAll(".skill-card");
    const skillsSection = document.querySelector("#skills");
    const navLinks = document.querySelectorAll(".nav-links a");

    let activeCard = null;

    function closeAllCards() {
        cards.forEach(card => {
            card.classList.remove("is-open");
            card.setAttribute("aria-expanded", "false");
        });

        activeCard = null;
    }

    function openCard(card) {
        closeAllCards();

        card.classList.add("is-open");
        card.setAttribute("aria-expanded", "true");

        activeCard = card;
    }

    // Card clicks
    cards.forEach(card => {

        card.addEventListener("click", event => {
            event.stopPropagation();

            if (activeCard === card) {
                closeAllCards();
            } else {
                openCard(card);
            }
        });

        // Keyboard support
        card.addEventListener("keydown", event => {

            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                card.click();
            }

            if (event.key === "Escape") {
                closeAllCards();
            }
        });

    });

    // Click empty space inside Skills
    document.addEventListener("click", event => {

        if (
            skillsSection &&
            skillsSection.contains(event.target) &&
            !event.target.closest(".skill-card")
        ) {
            closeAllCards();
        }

    });

    // Navigation clicks
    navLinks.forEach(link => {
        link.addEventListener("click", closeAllCards);
    });

    // Close on scrolling
    let scrollPosition = window.scrollY;

    window.addEventListener("scroll", () => {

        const currentPosition = window.scrollY;

        if (Math.abs(currentPosition - scrollPosition) > 2) {
            closeAllCards();
        }

        scrollPosition = currentPosition;

    }, { passive: true });

});
