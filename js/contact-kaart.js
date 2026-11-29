const kaart = L.map("kaart").setView([51.23009, 4.41616], 16);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
maxZoom: 19,
attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
}).addTo(kaart);
// een speld met een tekstballon
L.marker([51.23009, 4.41616])
.addTo(kaart)
.bindPopup("AP Hogeschool, Ellermanstraat 33")
.openPopup();
// een rode rechthoek rond het gebouw
L.rectangle([[51.23041, 4.4155], [51.22991, 4.41675]], { color: "#e60005", weight: 2 }).addTo(kaart);
