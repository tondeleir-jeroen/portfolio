document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        document.activeElement.blur();
    }
});

const portfolioKnop = document.querySelector("#portfolio-menu-knop");
const portfolioSubmenu = document.querySelector("#portfolio-submenu");
const portfolioPijltje = document.querySelector("#portfolio-pijltje");

if (portfolioKnop && portfolioSubmenu) {

    portfolioKnop.addEventListener("click", () => {

        const geopend = portfolioKnop.getAttribute("aria-expanded") === "true";

        portfolioKnop.setAttribute("aria-expanded", !geopend);

        portfolioKnop.setAttribute(
            "aria-label",
            geopend ? "Toon portfolio submenu" : "Verberg portfolio submenu"
        );

        portfolioSubmenu.classList.toggle("hidden", geopend);
        portfolioPijltje.classList.toggle("rotate-180", !geopend);

    });

}