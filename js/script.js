
document.addEventListener("DOMContentLoaded", () => {

    /* ========================================
       ABOUT PAGE — HORIZONTAL NAVIGATION
    ======================================== */

    const aboutPage = document.querySelector(".about-page");
    const horizontalTrack = aboutPage?.querySelector("main");

    if (horizontalTrack) {
        const previousButton = aboutPage.querySelector(".about-arrow-left");
        const nextButton = aboutPage.querySelector(".about-arrow-right");

        function updateAboutArrows() {
            if (!previousButton || !nextButton) return;

            const maxScroll =
                horizontalTrack.scrollWidth - horizontalTrack.clientWidth;

            previousButton.disabled = horizontalTrack.scrollLeft <= 5;
            nextButton.disabled =
                horizontalTrack.scrollLeft >= maxScroll - 5;
        }

        previousButton?.addEventListener("click", () => {
            horizontalTrack.scrollBy({
                left: -horizontalTrack.clientWidth,
                behavior: "smooth"
            });
        });

        nextButton?.addEventListener("click", () => {
            horizontalTrack.scrollBy({
                left: horizontalTrack.clientWidth,
                behavior: "smooth"
            });
        });

        horizontalTrack.addEventListener("scroll", updateAboutArrows);

        window.addEventListener("resize", updateAboutArrows);

        horizontalTrack.addEventListener("wheel", (event) => {
            if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
                event.preventDefault();

                horizontalTrack.scrollBy({
                    left: event.deltaY,
                    behavior: "auto"
                });
            }
        }, { passive: false });

        updateAboutArrows();
    }


    /* ========================================
       PROJECTS PAGE — 3D CIRCULAR CAROUSEL
    ======================================== */

    const projectsPage = document.querySelector(".projects-page");

    if (!projectsPage) return;

    const cards = [...document.querySelectorAll(".carousel-card")];
    const previousButton = document.querySelector(".carousel-arrow-left");
    const nextButton = document.querySelector(".carousel-arrow-right");
    const currentIndicator = document.querySelector(".carousel-current");

    if (!cards.length || !previousButton || !nextButton) return;

    let activeIndex = 0;

    function updateCarousel() {
        const total = cards.length;

        cards.forEach((card, index) => {
            card.classList.remove("is-active", "is-prev", "is-next");

            if (index === activeIndex) {
                card.classList.add("is-active");
            } else if (index === (activeIndex - 1 + total) % total) {
                card.classList.add("is-prev");
            } else if (index === (activeIndex + 1) % total) {
                card.classList.add("is-next");
            }
        });

        if (currentIndicator) {
            currentIndicator.textContent =
                String(activeIndex + 1).padStart(2, "0");
        }
    }

    function showNext() {
        activeIndex = (activeIndex + 1) % cards.length;
        updateCarousel();
    }

    function showPrevious() {
        activeIndex = (activeIndex - 1 + cards.length) % cards.length;
        updateCarousel();
    }

    nextButton.addEventListener("click", showNext);
    previousButton.addEventListener("click", showPrevious);

    document.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

        const focusedElement = document.activeElement;

        if (
            focusedElement &&
            ["INPUT", "TEXTAREA", "SELECT"].includes(focusedElement.tagName)
        ) {
            return;
        }

        event.preventDefault();

        if (event.key === "ArrowRight") {
            showNext();
        } else {
            showPrevious();
        }
    });

    updateCarousel();

});
