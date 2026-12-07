const slideshow = document.getElementById("slideshow");
for (const knop of document.querySelectorAll("[data-richting]")) {
    knop.addEventListener("click", () => {
        const richting = Number(knop.dataset.richting);
        slideshow.scrollBy({ left: slideshow.clientWidth * richting, behavior: "auto" });
    });
}