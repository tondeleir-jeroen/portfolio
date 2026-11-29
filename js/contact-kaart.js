const kaart = L.map("kaart").setView([51.2696169, 4.6746734], 13);

//Rode marker
const customIcon = L.icon({
    iconUrl: "data:image/svg+xml," + encodeURIComponent(`
        <svg xmlns="http://www.w3.org/2000/svg" width="25" height="41" viewBox="0 0 25 41">
            <path
                d="M12.5 0C5.6 0 0 5.6 0 12.5C0 22 12.5 41 12.5 41S25 22 25 12.5C25 5.6 19.4 0 12.5 0Z"
                fill="#dc2626"
                stroke="#991b1b"
                stroke-width="1"
            />
            <circle cx="12.5" cy="12.5" r="5" fill="white"/>
        </svg>
    `),
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34]
});

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 13,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
    }).addTo(kaart);

// een speld met een tekstballon
L.marker([51.2687826,4.6868737], { icon: customIcon })
    .addTo(kaart)
    .bindPopup("Zoersel")
    .openPopup();

