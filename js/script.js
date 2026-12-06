// toon het huidige jaar overal waar een element data-jaar heeft
const huidigJaar = new Date().getFullYear();
for (const plek of document.querySelectorAll("[data-jaar]")) {
    plek.textContent = huidigJaar;
}