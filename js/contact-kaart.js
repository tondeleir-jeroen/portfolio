const kaart = L.map("kaart").setView([51.2696169, 4.6746734], 9);

//Logo
const logo = L.icon({
    iconUrl: "/assets/images/logo/logo.svg",
    iconSize: [40, 40],
    iconAnchor: [24, 24],
    popupAnchor: [0, -26]
});

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 13,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
    }).addTo(kaart);

// een speld met een tekstballon
L.marker([51.2687826, 4.6868737], { icon: logo, alt: "Zoersel", title: "Zoersel" })
    .addTo(kaart)
    .bindPopup("Zoersel")
    .openPopup();