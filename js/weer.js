
/* =========================================
   1. HTML-ELEMENTEN OPHALEN
========================================= */

// Zoekformulier
const formulier = document.getElementById("zoek-formulier");
const stadInvoer = document.getElementById("stad");
const suggestiesLijst = document.getElementById("stad-suggesties");
const melding = document.getElementById("melding");

// Actueel weer
const stadNaam = document.getElementById("stad-naam");
const weerIcoon = document.getElementById("weer-icoon");
const temperatuur = document.getElementById("temperatuur");
const gevoelstemperatuur = document.getElementById("gevoelstemperatuur");
const luchtvochtigheid = document.getElementById("luchtvochtigheid");
const windsnelheid = document.getElementById("windsnelheid");
const weerBeschrijving = document.getElementById("weer-beschrijving");

// Extra weersinformatie
const regenkans = document.getElementById("regenkans");
const zonsopgang = document.getElementById("zonsopgang");
const zonsondergang = document.getElementById("zonsondergang");

// Zevendaagse voorspelling
const voorspellingLijst = document.getElementById("voorspelling-lijst");


/* =========================================
   2. VARIABELEN
========================================= */

// Timer voor het vertragen van zoekopdrachten
let zoekTimer;

// Huidige zoekresultaten
let zoekResultaten = [];

// Actieve suggestie met de pijltjestoetsen
let actieveSuggestie = -1;

// Voorkomen dat oudere aanvragen nieuwere resultaten overschrijven
let suggestieAanvraag = 0;
let weerAanvraag = 0;


/* =========================================
   3. WEERICONEN
========================================= */

// SVG-iconen in Lucide-stijl
function maakIcoon(tekening, grootte = "h-12 w-12") {

    return `
        <svg xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="${grootte}">
            ${tekening}
        </svg>
    `;
}


// Verschillende weericonen
const weerIconen = {

    zon: maakIcoon(`
        <circle cx="12" cy="12" r="4"/>
        <path d="M12 2v2"/>
        <path d="M12 20v2"/>
        <path d="m4.93 4.93 1.42 1.42"/>
        <path d="m17.65 17.65 1.42 1.42"/>
        <path d="M2 12h2"/>
        <path d="M20 12h2"/>
        <path d="m6.35 17.65-1.42 1.42"/>
        <path d="m19.07 4.93-1.42 1.42"/>
    `),

    zonBewolkt: maakIcoon(`
        <circle cx="8" cy="8" r="3"/>
        <path d="M8 2v1"/>
        <path d="M8 13v1"/>
        <path d="m2 8 1 0"/>
        <path d="m13 8 1 0"/>
        <path d="m3.76 3.76.7.7"/>
        <path d="m11.54 11.54.7.7"/>
        <path d="M20 16.2A4.5 4.5 0 0 0 18 7.7a6 6 0 0 0-11.6 1.8A4 4 0 0 0 7 17.5h11.5"/>
    `),

    bewolkt: maakIcoon(`
        <path d="M20 16.2A4.5 4.5 0 0 0 18 7.7a6 6 0 0 0-11.6 1.8A4 4 0 0 0 7 17.5h11.5"/>
    `),

    mist: maakIcoon(`
        <path d="M5 10a5 5 0 0 1 9.8-1.5A4 4 0 0 1 19 12"/>
        <path d="M3 15h18"/>
        <path d="M5 19h14"/>
    `),

    motregen: maakIcoon(`
        <path d="M20 16.2A4.5 4.5 0 0 0 18 7.7a6 6 0 0 0-11.6 1.8A4 4 0 0 0 7 17.5h11.5"/>
        <path d="m8 19-1 2"/>
        <path d="m13 19-1 2"/>
        <path d="m18 19-1 2"/>
    `),

    regen: maakIcoon(`
        <path d="M20 16.2A4.5 4.5 0 0 0 18 7.7a6 6 0 0 0-11.6 1.8A4 4 0 0 0 7 17.5h11.5"/>
        <path d="m8 19-2 3"/>
        <path d="m13 19-2 3"/>
        <path d="m18 19-2 3"/>
    `),

    sneeuw: maakIcoon(`
        <path d="M20 16.2A4.5 4.5 0 0 0 18 7.7a6 6 0 0 0-11.6 1.8A4 4 0 0 0 7 17.5h11.5"/>
        <path d="M8 19v3"/>
        <path d="m6.7 19.8 2.6 1.4"/>
        <path d="m9.3 19.8-2.6 1.4"/>
        <path d="M16 19v3"/>
        <path d="m14.7 19.8 2.6 1.4"/>
        <path d="m17.3 19.8-2.6 1.4"/>
    `),

    onweer: maakIcoon(`
        <path d="M20 16.2A4.5 4.5 0 0 0 18 7.7a6 6 0 0 0-11.6 1.8A4 4 0 0 0 7 17.5h11.5"/>
        <path d="m13 17-3 4h4l-2 3"/>
    `)
};


/* =========================================
   4. WEERCODES OMZETTEN
========================================= */

// Weercodes omzetten naar een Nederlandse beschrijving
function beschrijfWeer(code) {

    switch (code) {
        case 0:
            return "Heldere hemel";

        case 1:
            return "Overwegend helder";

        case 2:
            return "Gedeeltelijk bewolkt";

        case 3:
            return "Bewolkt";

        case 45:
        case 48:
            return "Mist";

        case 51:
        case 53:
        case 55:
            return "Motregen";

        case 56:
        case 57:
            return "Aanvriezende motregen";

        case 61:
        case 63:
        case 65:
            return "Regen";

        case 66:
        case 67:
            return "Aanvriezende regen";

        case 71:
        case 73:
        case 75:
            return "Sneeuwval";

        case 77:
            return "Sneeuwkorrels";

        case 80:
        case 81:
        case 82:
            return "Regenbuien";

        case 85:
        case 86:
            return "Sneeuwbuien";

        case 95:
        case 96:
        case 99:
            return "Onweer";

        default:
            return "Onbekende weersomstandigheden";
    }
}


// Het juiste weericoon kiezen op basis van de weercode
function kiesWeerIcoon(code) {

    switch (code) {
        case 0:
            return weerIconen.zon;

        case 1:
        case 2:
            return weerIconen.zonBewolkt;

        case 3:
            return weerIconen.bewolkt;

        case 45:
        case 48:
            return weerIconen.mist;

        case 51:
        case 53:
        case 55:
        case 56:
        case 57:
            return weerIconen.motregen;

        case 61:
        case 63:
        case 65:
        case 66:
        case 67:
        case 80:
        case 81:
        case 82:
            return weerIconen.regen;

        case 71:
        case 73:
        case 75:
        case 77:
        case 85:
        case 86:
            return weerIconen.sneeuw;

        case 95:
        case 96:
        case 99:
            return weerIconen.onweer;

        default:
            return weerIconen.bewolkt;
    }
}


/* =========================================
   5. DATUM EN TIJD FORMATTEREN
========================================= */

// Tijd formatteren naar uren en minuten
function formatteerTijd(datumTijd) {

    if (!datumTijd) {
        return "--:--";
    }

    return datumTijd.slice(11, 16);
}


// Datum formatteren naar een Nederlandse datum
function formatteerDatum(datum) {

    const onderdelen = datum.split("-");

    const datumObject = new Date(
        Number(onderdelen[0]),
        Number(onderdelen[1]) - 1,
        Number(onderdelen[2]),
        12
    );

    const opties = {
        weekday: "long",
        day: "numeric",
        month: "short"
    };

    const geformatteerdeDatum =
        new Intl.DateTimeFormat("nl-BE", opties).format(datumObject);

    return geformatteerdeDatum.charAt(0).toUpperCase()
        + geformatteerdeDatum.slice(1);
}


/* =========================================
   6. AUTOCOMPLETE - STEDEN ZOEKEN
========================================= */

// Suggesties verbergen
function verbergSuggesties() {

    suggestiesLijst.innerHTML = "";
    suggestiesLijst.classList.add("hidden");

    stadInvoer.removeAttribute("aria-activedescendant");

    zoekResultaten = [];
    actieveSuggestie = -1;
}


// Suggesties ophalen bij Open-Meteo
async function haalSuggestiesOp(zoekterm) {

    const aanvraagNummer = ++suggestieAanvraag;

    const parameters = new URLSearchParams({
        name: zoekterm,
        count: 5,
        language: "nl",
        format: "json"
    });

    try {

        const response = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?${parameters}`
        );

        if (!response.ok) {
            throw new Error("De zoekopdracht is mislukt.");
        }

        const data = await response.json();

        // Oudere zoekresultaten negeren
        if (aanvraagNummer !== suggestieAanvraag) {
            return;
        }

        // Controleren of er resultaten zijn
        if (!data.results || data.results.length === 0) {
            verbergSuggesties();
            return;
        }

        zoekResultaten = data.results;
        toonSuggesties(data.results);

    } catch (fout) {

        if (aanvraagNummer === suggestieAanvraag) {
            verbergSuggesties();
            console.error("Fout bij het zoeken:", fout);
        }
    }
}


// Suggesties op de pagina tonen
function toonSuggesties(resultaten) {

    suggestiesLijst.innerHTML = "";
    actieveSuggestie = -1;

    resultaten.forEach((locatie, index) => {

        const knop = document.createElement("button");

        knop.type = "button";
        knop.role = "option";
        knop.id = `stad-suggestie-${index}`;
        knop.setAttribute("aria-selected", "false");

        knop.className =
            "block w-full border-b border-gray-700 px-3 py-3 text-left last:border-b-0 hover:bg-gray-700 focus:bg-gray-700 focus:outline-none";

        const naam = document.createElement("span");
        naam.className = "block font-semibold";
        naam.textContent = locatie.name;

        const details = document.createElement("span");
        details.className = "block text-sm text-gray-400";

        const plaatsDetails = [
            locatie.admin1,
            locatie.country
        ].filter(Boolean);

        details.textContent = plaatsDetails.join(", ");

        knop.appendChild(naam);
        knop.appendChild(details);

        // Stad selecteren wanneer de gebruiker klikt
        knop.addEventListener("click", () => {
            selecteerLocatie(locatie);
        });

        suggestiesLijst.appendChild(knop);

    });

    suggestiesLijst.classList.remove("hidden");
}


// Een suggestie selecteren
function selecteerLocatie(locatie) {

    verbergSuggesties();

    stadInvoer.value = locatie.name;

    laadWeer(locatie);

}


// Wanneer de gebruiker in het zoekveld typt
stadInvoer.addEventListener("input", () => {

    const zoekterm = stadInvoer.value.trim();

    // Eerdere zoekopdracht ongeldig maken
    suggestieAanvraag++;

    clearTimeout(zoekTimer);

    verbergSuggesties();

    // Minstens twee tekens nodig
    if (zoekterm.length < 2) {
        melding.textContent = "";
        return;
    }

    // Eerst even wachten tot de gebruiker klaar is met typen
    zoekTimer = setTimeout(() => {

        haalSuggestiesOp(zoekterm);

    }, 300);

});


// Navigeren door suggesties met het toetsenbord
stadInvoer.addEventListener("keydown", event => {

    if (suggestiesLijst.classList.contains("hidden")) {
        return;
    }

    const knoppen = suggestiesLijst.querySelectorAll("button");

    if (knoppen.length === 0) {
        return;
    }

    // Pijl omlaag
    if (event.key === "ArrowDown") {

        event.preventDefault();

        actieveSuggestie++;

        if (actieveSuggestie >= knoppen.length) {
            actieveSuggestie = 0;
        }

        updateActieveSuggestie(knoppen);
    }

    // Pijl omhoog
    if (event.key === "ArrowUp") {

        event.preventDefault();

        actieveSuggestie--;

        if (actieveSuggestie < 0) {
            actieveSuggestie = knoppen.length - 1;
        }

        updateActieveSuggestie(knoppen);
    }

    // Enter
    if (event.key === "Enter" && actieveSuggestie >= 0) {

        event.preventDefault();

        selecteerLocatie(zoekResultaten[actieveSuggestie]);
    }

    // Escape
    if (event.key === "Escape") {

        verbergSuggesties();
    }

});


// De actieve suggestie visueel aanduiden
function updateActieveSuggestie(knoppen) {

    knoppen.forEach((knop, index) => {

        const actief = index === actieveSuggestie;

        knop.setAttribute("aria-selected", actief);

        knop.classList.toggle("bg-gray-700", actief);

    });

    stadInvoer.setAttribute(
        "aria-activedescendant",
        knoppen[actieveSuggestie].id
    );
}


// Suggesties sluiten wanneer buiten het zoekveld wordt geklikt
document.addEventListener("click", event => {

    if (
        !stadInvoer.contains(event.target) &&
        !suggestiesLijst.contains(event.target)
    ) {
        verbergSuggesties();
    }

});


/* =========================================
   7. WEERSVOORSPELLING TONEN
========================================= */

// De weersvoorspelling opbouwen
function toonVoorspelling(weer) {

    // Oude voorspelling verwijderen
    voorspellingLijst.innerHTML = "";

    // Elke dag uit de voorspelling overlopen
    weer.daily.time.forEach((datum, index) => {

        const beschrijving =
            beschrijfWeer(weer.daily.weather_code[index]);

        const icoon =
            kiesWeerIcoon(weer.daily.weather_code[index]);

        const maximum =
            weer.daily.temperature_2m_max[index];

        const minimum =
            weer.daily.temperature_2m_min[index];

        const regen =
            weer.daily.precipitation_probability_max[index];

        // Een kaart aanmaken
        const kaart = document.createElement("article");

        kaart.className =
            "flex flex-col items-center gap-2 rounded-lg border border-gray-700 p-3 text-center";

        // Dag en datum
        const dagTitel = document.createElement("h3");

        dagTitel.className = "font-semibold";
        dagTitel.textContent = formatteerDatum(datum);

        // Weericoon
        const icoonElement = document.createElement("div");

        icoonElement.className = "text-(--color-accent-light)";
        icoonElement.setAttribute("aria-hidden", "true");
        icoonElement.innerHTML = icoon;

        // Weerbeschrijving
        const beschrijvingElement = document.createElement("p");

        beschrijvingElement.className = "text-sm";
        beschrijvingElement.textContent = beschrijving;

        // Temperaturen
        const temperaturen = document.createElement("div");

        temperaturen.className = "flex gap-3 font-semibold";

        const maximumElement = document.createElement("span");
        maximumElement.textContent = `${Math.round(maximum)}°`;

        const minimumElement = document.createElement("span");
        minimumElement.className = "text-gray-400";
        minimumElement.textContent = `${Math.round(minimum)}°`;

        temperaturen.appendChild(maximumElement);
        temperaturen.appendChild(minimumElement);

        // Regenkans
        const regenElement = document.createElement("p");

        regenElement.className = "text-sm text-gray-400";
        regenElement.textContent =
            regen === null
                ? "Regen: niet beschikbaar"
                : `Regen: ${regen}%`;

        // Alles aan de kaart toevoegen
        kaart.appendChild(dagTitel);
        kaart.appendChild(icoonElement);
        kaart.appendChild(beschrijvingElement);
        kaart.appendChild(temperaturen);
        kaart.appendChild(regenElement);

        voorspellingLijst.appendChild(kaart);

    });
}


/* =========================================
   8. WEERGEGEVENS OPHALEN
========================================= */

// Weer ophalen voor een geselecteerde locatie
async function laadWeer(locatie) {

    const aanvraagNummer = ++weerAanvraag;

    // Zoekresultaten sluiten
    verbergSuggesties();

    // Laadbericht tonen
    melding.textContent = "Weergegevens worden opgehaald...";

    try {

        // URL-parameters voor de Forecast API
        const parameters = new URLSearchParams({

            latitude: locatie.latitude,
            longitude: locatie.longitude,

            current:
                "temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code",

            daily:
                "temperature_2m_max,temperature_2m_min,weather_code,precipitation_probability_max,sunrise,sunset",

            forecast_days: 7,

            temperature_unit: "celsius",
            wind_speed_unit: "kmh",
            timezone: "auto"

        });

        // Forecast API aanvragen
        const response = await fetch(
            `https://api.open-meteo.com/v1/forecast?${parameters}`
        );

        if (!response.ok) {
            throw new Error("De weergegevens konden niet worden opgehaald.");
        }

        const weer = await response.json();

        // Oudere aanvragen negeren
        if (aanvraagNummer !== weerAanvraag) {
            return;
        }

        if (!weer.current || !weer.daily) {
            throw new Error("Er ontbreken weergegevens.");
        }

        // Stad en land tonen
        const plaatsDetails = [
            locatie.name,
            locatie.country
        ].filter(Boolean);

        stadNaam.textContent = plaatsDetails.join(", ");

        // Actueel weer tonen
        temperatuur.textContent =
            `${weer.current.temperature_2m}°C`;

        gevoelstemperatuur.textContent =
            `Gevoelstemperatuur: ${weer.current.apparent_temperature}°C`;

        luchtvochtigheid.textContent =
            `${weer.current.relative_humidity_2m}%`;

        windsnelheid.textContent =
            `${weer.current.wind_speed_10m} km/u`;

        weerBeschrijving.textContent =
            beschrijfWeer(weer.current.weather_code);

        // Het juiste weericoon tonen
        weerIcoon.innerHTML =
            kiesWeerIcoon(weer.current.weather_code);

        // Regenkans tonen
        const kansOpRegen =
            weer.daily.precipitation_probability_max[0];

        regenkans.textContent =
            kansOpRegen === null
                ? "Niet beschikbaar"
                : `${kansOpRegen}%`;

        // Zonsopgang en zonsondergang tonen
        zonsopgang.textContent =
            formatteerTijd(weer.daily.sunrise[0]);

        zonsondergang.textContent =
            formatteerTijd(weer.daily.sunset[0]);

        // Zevendaagse voorspelling tonen
        toonVoorspelling(weer);

        // Laatste zoekopdracht bewaren
        localStorage.setItem(
            "laatsteStad",
            JSON.stringify(locatie)
        );

        // Succesbericht tonen
        melding.textContent =
            "Weergegevens succesvol opgehaald!";

        // Gegevens bekijken in de console
        console.log("Actueel weer:", weer.current);
        console.log("Dagelijkse voorspelling:", weer.daily);

    } catch (fout) {

        // Alleen de meest recente aanvraag mag een foutmelding tonen
        if (aanvraagNummer !== weerAanvraag) {
            return;
        }

        melding.textContent =
            "De weersinformatie kon niet worden opgehaald. Probeer het later opnieuw.";

        console.error("Fout bij het ophalen:", fout);

    }

}


/* =========================================
   9. ZOEKFORMULIER
========================================= */

// Luisteren naar het verzenden van het formulier
formulier.addEventListener("submit", async event => {

    // Voorkomen dat de pagina herlaadt
    event.preventDefault();

    const zoekterm = stadInvoer.value.trim();

    // Controleren of er voldoende tekst is ingevoerd
    if (zoekterm.length < 2) {

        melding.textContent =
            "Vul minstens twee tekens in.";

        return;
    }

    // Als er een suggestie geselecteerd is, die gebruiken
    if (actieveSuggestie >= 0 && zoekResultaten[actieveSuggestie]) {

        selecteerLocatie(zoekResultaten[actieveSuggestie]);

        return;
    }

    // Anders zelf de stad opzoeken
    melding.textContent = "Stad wordt opgezocht...";

    verbergSuggesties();

    const aanvraagNummer = ++weerAanvraag;

    const parameters = new URLSearchParams({
        name: zoekterm,
        count: 1,
        language: "nl",
        format: "json"
    });

    try {

        const response = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?${parameters}`
        );

        if (!response.ok) {
            throw new Error("De stad kon niet worden opgezocht.");
        }

        const data = await response.json();

        // Controleren of er resultaten gevonden zijn
        if (!data.results || data.results.length === 0) {

            if (aanvraagNummer === weerAanvraag) {
                melding.textContent =
                    "Geen stad gevonden. Probeer een andere naam.";
            }

            return;
        }

        // Alleen de meest recente zoekopdracht uitvoeren
        if (aanvraagNummer !== weerAanvraag) {
            return;
        }

        // Eerste zoekresultaat gebruiken
        laadWeer(data.results[0]);

    } catch (fout) {

        if (aanvraagNummer !== weerAanvraag) {
            return;
        }

        melding.textContent =
            "Er ging iets mis bij het zoeken. Probeer het opnieuw.";

        console.error("Fout bij het zoeken:", fout);

    }

});


/* =========================================
   10. LAATSTE ZOEKOPDRACHT TERUGLADEN
========================================= */

// Controleren of er een eerder opgezochte stad bestaat
function laadLaatsteStad() {

    const opgeslagenStad = localStorage.getItem("laatsteStad");

    if (!opgeslagenStad) {
        return;
    }

    try {

        const locatie = JSON.parse(opgeslagenStad);

        // Controleren of de opgeslagen gegevens bruikbaar zijn
        if (
            locatie.name &&
            Number.isFinite(locatie.latitude) &&
            Number.isFinite(locatie.longitude)
        ) {

            stadInvoer.value = locatie.name;

            laadWeer(locatie);

        }

    } catch (fout) {

        console.error("Opgeslagen stad kon niet worden geladen:", fout);

        localStorage.removeItem("laatsteStad");

    }

}


// Laatste stad automatisch laden wanneer de pagina opent
laadLaatsteStad();
