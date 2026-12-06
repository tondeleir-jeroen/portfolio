const html = document.documentElement;
const knop = document.getElementById("modus-knop");
const zon = document.getElementById("icoon-zon");
const maan = document.getElementById("icoon-maan");

function zetModus(licht) {
    html.classList.toggle("light", licht);

    if (zon && maan) {
        zon.classList.toggle("hidden", licht);
        maan.classList.toggle("hidden", !licht);
    }

    if (knop) {
        knop.setAttribute(
            "aria-label",
            licht ? "Schakel naar donkere modus" : "Schakel naar lichte modus"
        );
    }
}

// Begin met de bewaarde keuze, of gebruik dark mode als standaard
const bewaard = localStorage.getItem("modus");
zetModus(bewaard ? bewaard === "licht" : false);

// Wissel van modus en bewaar de keuze wanneer de bezoeker klikt
if (knop) {
    knop.addEventListener("click", () => {
        const licht = !html.classList.contains("light");

        zetModus(licht);
        localStorage.setItem("modus", licht ? "licht" : "donker");
    });
}