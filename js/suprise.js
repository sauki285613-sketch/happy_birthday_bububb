
document.addEventListener("DOMContentLoaded", () => {

    const container = document.querySelector(".surprise-container");
    const cards = document.querySelectorAll(".surprise-card");
    const decorations = document.querySelectorAll(".decoration");

    // =========================
    // CARD ENTRANCE ANIMATION
    // =========================

    cards.forEach((card, index) => {

        setTimeout(() => {
            card.classList.add("show");
        }, 300 + index * 180);

    });


    // =========================
    // FLOATING DECORATION
    // =========================

    decorations.forEach((item, index) => {

        item.style.animationDelay = `${index * 0.7}s`;

    });


    // =========================
    // SPARKLE EFFECT
    // =========================

    function createSparkle(x, y) {

        const sparkle = document.createElement("span");

        sparkle.className = "click-sparkle";
        sparkle.textContent = "✦";

        sparkle.style.left = `${x}px`;
        sparkle.style.top = `${y}px`;

        document.body.appendChild(sparkle);

        setTimeout(() => {
            sparkle.remove();
        }, 800);

    }


    // =========================
    // PAGE TRANSITION
    // =========================

    function navigateWithTransition(link) {

        if (!link) return;

        if (
            link.startsWith("#") ||
            link.startsWith("javascript:")
        ) return;

        if (container) {
            container.classList.add("page-exit");
        }

        setTimeout(() => {
            window.location.href = link;
        }, 500);

    }


    // =========================
    // CARD CLICK
    // =========================

    cards.forEach(card => {

        card.addEventListener("click", event => {

            event.preventDefault();

            const link = card.getAttribute("href");

            const rect = card.getBoundingClientRect();

            createSparkle(
                rect.left + rect.width / 2,
                rect.top + rect.height / 2
            );

            navigateWithTransition(link);

        });

    });


    // =========================
    // BACK BUTTON
    // =========================

    const backButton = document.querySelector(".back-button");

    if (backButton) {

        backButton.addEventListener("click", event => {

            event.preventDefault();

            navigateWithTransition(
                backButton.getAttribute("href")
            );

        });

    }


    // =========================
    // PARALLAX EFFECT
    // =========================

    document.addEventListener("mousemove", event => {

        if (window.innerWidth < 768) return;

        const x =
            (event.clientX / window.innerWidth - 0.5) * 12;

        const y =
            (event.clientY / window.innerHeight - 0.5) * 12;

        decorations.forEach((item, index) => {

            const direction = index % 2 === 0 ? 1 : -1;

            item.style.marginLeft = `${x * direction}px`;
            item.style.marginTop = `${y * direction}px`;

        });

    });

});
