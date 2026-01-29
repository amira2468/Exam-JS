document.addEventListener("DOMContentLoaded", () => {

  // ========================= Sidebar =========================
document.querySelectorAll("#sidebar .nav-item").forEach(item => {
  item.addEventListener("click", e => {
    e.preventDefault();

    const view = item.dataset.view;
    const subtitle = item.dataset.subtitle || "";
    const title = item.dataset.title || item.innerText.trim();
    showLoading("Loading...");
    document.querySelectorAll("#sidebar .nav-item")
      .forEach(n => n.classList.remove("active"));
    item.classList.add("active");
    document.querySelectorAll(".view")
      .forEach(v => v.classList.remove("active"));
    setTimeout(() => {
      const targetView = document.getElementById(`${view}-view`);
      if (!targetView) {
        hideLoading();
        return;
      }
      targetView.classList.add("active");
      hideLoading();
    }, 400);
  });
});
  // ========================= DateTime =========================
  function updateDateTime() {
    const datetimeSpan = document.getElementById("current-datetime");
    if (!datetimeSpan) return;
    const now = new Date();
    const options = { weekday: "short", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: true };
    datetimeSpan.innerText = now.toLocaleString("en-US", options);
  }
  updateDateTime();
  setInterval(updateDateTime, 60000);

  //================================LODAING
  const loadingOverlay = document.getElementById("loading-overlay");
const loadingText = document.getElementById("loading-text");

function showLoading(text = "Loading...") {
  loadingText.innerText = text;
  loadingOverlay.classList.remove("hidden");
}
function hideLoading() {
  loadingOverlay.classList.add("hidden");
}
//================================== cities ====================================        كنت عملااها علشان  الطقس   
const cities = {               
  // United States
  US: [
    { name: "New York", lat: 40.7128, lon: -74.006 },
    { name: "Los Angeles", lat: 34.0522, lon: -118.2437 },
    { name: "Chicago", lat: 41.8781, lon: -87.6298 },
  ],
  // United Kingdom
  GB: [
    { name: "London", lat: 51.5074, lon: -0.1278 },
    { name: "Manchester", lat: 53.4808, lon: -2.2426 },
    { name: "Edinburgh", lat: 55.9533, lon: -3.1883 },
  ],
  // Germany
  DE: [
    { name: "Berlin", lat: 52.52, lon: 13.405 },
    { name: "Munich", lat: 48.1351, lon: 11.582 },
    { name: "Frankfurt", lat: 50.1109, lon: 8.6821 },
  ],
  // France
  FR: [
    { name: "Paris", lat: 48.8566, lon: 2.3522 },
    { name: "Lyon", lat: 45.764, lon: 4.8357 },
    { name: "Marseille", lat: 43.2965, lon: 5.3698 },
  ],

  // Italy
  IT: [
    { name: "Rome", lat: 41.9028, lon: 12.4964 },
    { name: "Milan", lat: 45.4642, lon: 9.19 },
    { name: "Florence", lat: 43.7696, lon: 11.2558 },
  ],

  // Spain
  ES: [
    { name: "Madrid", lat: 40.4168, lon: -3.7038 },
    { name: "Barcelona", lat: 41.3851, lon: 2.1734 },
    { name: "Seville", lat: 37.3891, lon: -5.9845 },
  ],

  // Netherlands
  NL: [
    { name: "Amsterdam", lat: 52.3676, lon: 4.9041 },
    { name: "Rotterdam", lat: 51.9244, lon: 4.4777 },
    { name: "The Hague", lat: 52.0705, lon: 4.3007 },
  ],

  // Portugal
  PT: [
    { name: "Lisbon", lat: 38.7223, lon: -9.1393 },
    { name: "Porto", lat: 41.1579, lon: -8.6291 },
    { name: "Faro", lat: 37.0194, lon: -7.9322 },
  ],

  // Austria
  AT: [
    { name: "Vienna", lat: 48.2082, lon: 16.3738 },
    { name: "Salzburg", lat: 47.8095, lon: 13.055 },
    { name: "Innsbruck", lat: 47.2692, lon: 11.4041 },
  ],

  // Switzerland
  CH: [
    { name: "Zurich", lat: 47.3769, lon: 8.5417 },
    { name: "Geneva", lat: 46.2044, lon: 6.1432 },
    { name: "Bern", lat: 46.948, lon: 7.4474 },
  ],

  // Belgium
  BE: [
    { name: "Brussels", lat: 50.8503, lon: 4.3517 },
    { name: "Antwerp", lat: 51.2194, lon: 4.4025 },
    { name: "Bruges", lat: 51.2093, lon: 3.2247 },
  ],

  // Sweden
  SE: [
    { name: "Stockholm", lat: 59.3293, lon: 18.0686 },
    { name: "Gothenburg", lat: 57.7089, lon: 11.9746 },
    { name: "Malmo", lat: 55.6059, lon: 13.0007 },
  ],

  // Norway
  NO: [
    { name: "Oslo", lat: 59.9139, lon: 10.7522 },
    { name: "Bergen", lat: 60.3913, lon: 5.3221 },
    { name: "Trondheim", lat: 63.4305, lon: 10.3951 },
  ],

  // Denmark
  DK: [
    { name: "Copenhagen", lat: 55.6761, lon: 12.5683 },
    { name: "Aarhus", lat: 56.1629, lon: 10.2039 },
    { name: "Odense", lat: 55.4038, lon: 10.4024 },
  ],

  // Poland
  PL: [
    { name: "Warsaw", lat: 52.2297, lon: 21.0122 },
    { name: "Krakow", lat: 50.0647, lon: 19.945 },
    { name: "Gdansk", lat: 54.352, lon: 18.6466 },
    { name: "Wroclaw", lat: 51.1079, lon: 17.0385 },
  ],

  // Czech Republic
  CZ: [
    { name: "Prague", lat: 50.0755, lon: 14.4378 },
    { name: "Brno", lat: 49.1951, lon: 16.6068 },
    { name: "Ostrava", lat: 49.8209, lon: 18.2625 },
  ],

  // Greece
  GR: [
    { name: "Athens", lat: 37.9838, lon: 23.7275 },
    { name: "Thessaloniki", lat: 40.6401, lon: 22.9444 },
    { name: "Heraklion", lat: 35.3387, lon: 25.1442 },
  ],

  // Japan
  JP: [
    { name: "Tokyo", lat: 35.6762, lon: 139.6503 },
    { name: "Osaka", lat: 34.6937, lon: 135.5023 },
    { name: "Kyoto", lat: 35.0116, lon: 135.7681 },
  ],

  // Australia
  AU: [
    { name: "Sydney", lat: -33.8688, lon: 151.2093 },
    { name: "Melbourne", lat: -37.8136, lon: 144.9631 },
    { name: "Brisbane", lat: -27.4698, lon: 153.0251 },
  ],

  // Canada
  CA: [
    { name: "Toronto", lat: 43.6532, lon: -79.3832 },
    { name: "Vancouver", lat: 49.2827, lon: -123.1207 },
    { name: "Montreal", lat: 45.5017, lon: -73.5673 },
  ],

  // Brazil
  BR: [
    { name: "São Paulo", lat: -23.5505, lon: -46.6333 },
    { name: "Rio de Janeiro", lat: -22.9068, lon: -43.1729 },
    { name: "Brasilia", lat: -15.8267, lon: -47.9218 },
    { name: "Salvador", lat: -12.9714, lon: -38.5014 },
  ],

  // Mexico
  MX: [
    { name: "Mexico City", lat: 19.4326, lon: -99.1332 },
    { name: "Cancun", lat: 21.1619, lon: -86.8515 },
    { name: "Guadalajara", lat: 20.6597, lon: -103.3496 },
    { name: "Monterrey", lat: 25.6866, lon: -100.3161 },
  ],

  // Egypt
  EG: [
    { name: "Cairo", lat: 30.0444, lon: 31.2357 },
    { name: "Alexandria", lat: 31.2001, lon: 29.9187 },
    { name: "Giza", lat: 30.0131, lon: 31.2089 },
    { name: "Luxor", lat: 25.6872, lon: 32.6396 },
  ],

  // Ireland
  IE: [
    { name: "Dublin", lat: 53.3498, lon: -6.2603 },
    { name: "Cork", lat: 51.8985, lon: -8.4756 },
    { name: "Galway", lat: 53.2707, lon: -9.0568 },
  ],

  // Finland
  FI: [
    { name: "Helsinki", lat: 60.1699, lon: 24.9384 },
    { name: "Tampere", lat: 61.4978, lon: 23.761 },
    { name: "Turku", lat: 60.4518, lon: 22.2666 },
  ],

  // UAE
  AE: [
    { name: "Dubai", lat: 25.2048, lon: 55.2708 },
    { name: "Abu Dhabi", lat: 24.4539, lon: 54.3773 },
    { name: "Sharjah", lat: 25.3463, lon: 55.4209 },
  ],

  // Saudi Arabia
  SA: [
    { name: "Riyadh", lat: 24.7136, lon: 46.6753 },
    { name: "Jeddah", lat: 21.5433, lon: 39.1728 },
    { name: "Mecca", lat: 21.4225, lon: 39.8262 },
    { name: "Medina", lat: 24.5247, lon: 39.5692 },
  ],

  // Turkey
  TR: [
    { name: "Istanbul", lat: 41.0082, lon: 28.9784 },
    { name: "Ankara", lat: 39.9334, lon: 32.8597 },
    { name: "Izmir", lat: 38.4237, lon: 27.1428 },
    { name: "Antalya", lat: 36.8969, lon: 30.7133 },
  ],
};
//===============================================Dashborad=======================================
  const countrySelect = document.getElementById("global-country");
  const citySelect = document.getElementById("global-city");
  const countryFlagImg = document.getElementById("selected-country-flag");
  const countryNameSpan = document.getElementById("selected-country-name");
  const cityNameSpan = document.getElementById("selected-city-name");
  const countryInfoDiv = document.getElementById("dashboard-country-info");
  const searchBtn = document.getElementById("global-search-btn");
// ========================= Holidays =========================
  const holidaysContent = document.getElementById("holidays-content");
  const yearSelect = document.getElementById("global-year");
  // ========================= Long Weekends =========================
  const lwContent = document.getElementById("lw-content");
  const lwFlag = document.getElementById("lw-flag");
  const lwCountry = document.getElementById("lw-country");
  const lwYear = document.getElementById("lw-year");
  // ========================= Load Local Time =========================
  async function loadLocalTime(lat, lon, timezone = "") {
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&timezone=auto`;
      const response = await fetch(url);
      const data = await response.json();
      const localISOString = data.current_weather?.time;
      if (!localISOString) throw new Error("No local time in response");
      let localDate = new Date(localISOString);
      if (window.localTimeInterval) clearInterval(window.localTimeInterval);
      window.localTimeInterval = setInterval(() => {
        localDate.setSeconds(localDate.getSeconds() + 1);
        let hours = localDate.getHours();
        const minutes = localDate.getMinutes().toString().padStart(2, "0");
        const seconds = localDate.getSeconds().toString().padStart(2, "0");
        const ampm = hours >= 12 ? "PM" : "AM";
        hours = hours % 12 || 12;
        const hoursStr = hours.toString().padStart(2,"0");
        const formatted = `${hoursStr}:${minutes}:${seconds} ${ampm}`;
        const timeElement = document.getElementById("country-local-time");
        if (timeElement) {
          timeElement.textContent = formatted;
          const zoneElement = timeElement.nextElementSibling;
          if (zoneElement && timezone) zoneElement.textContent = timezone;
        }
      }, 1000);
    } catch (err) {
      console.error(err);
    }
  };
    // ========================= Load Countries Selected=========================
  async function loadCountries() {
    try {
      const response = await fetch("https://date.nager.at/api/v3/AvailableCountries");
      const countries = await response.json();
      countries.forEach(c => {
        const option = document.createElement("option");
        option.value = c.countryCode;
        option.textContent = c.name;
        countrySelect.appendChild(option);
      });
      const firstCountry = countrySelect.value;
      if (firstCountry) {
        loadCountryDetails(firstCountry);
        loadHolidays();
      }
    } catch (err) {
      console.error("Error loading countries:", err);
    }
  };
// ========================= Load Country Details "Box"=========================
  async function loadCountryDetails(countryCode) {
    if (!countryCode) return null;
    try {
      const res = await fetch(`https://restcountries.com/v3.1/alpha/${countryCode}`);
      const data = await res.json();
      const country = data[0];

      const capital = country.capital ? country.capital[0] : "";
      countryFlagImg.src = `https://flagcdn.com/w80/${countryCode.toLowerCase()}.png`;
      countryFlagImg.alt = country.name.common;
      countryNameSpan.textContent = country.name.common;
      cityNameSpan.textContent = capital ? `• ${capital}` : "";

      citySelect.innerHTML = "";
      if (capital) {
        const opt = document.createElement("option");
        opt.value = capital;
        opt.textContent = capital;
        citySelect.appendChild(opt);
      }
      return country;
    } catch (err) {
      console.error("Error loading country details:", err);
      return null;
    }
  };

  // ========================= Events "Button" =========================
  countrySelect.addEventListener("change", async () => {
  const country = await loadCountryDetails(countrySelect.value);
  if (!country) return;

  const capital = country.capital ? country.capital[0] : "";
  if (country.latlng) loadLocalTime(country.latlng[0], country.latlng[1]);
  if (country.latlng && capital) loadSunTimes(country.latlng[0], country.latlng[1], capital);
  loadHolidays();
  loadLongWeekends();
  countryInfoDiv.scrollIntoView({ behavior: "smooth" });
  loadEvents(country.name.common, capital, countrySelect.value);
});

yearSelect.addEventListener("change", () => {
  loadHolidays();
  loadLongWeekends();
});
loadCountries();
loadLongWeekends();
//=====================================================Big BOX
    countrySelect.addEventListener("change", async () => {
    const country = await loadCountryDetails(countrySelect.value);
    if (country?.latlng) loadLocalTime(country.latlng[0], country.latlng[1]);
    loadHolidays();
  });
  yearSelect.addEventListener("change", loadHolidays);

  searchBtn.addEventListener("click", async () => {
    const country = await loadCountryDetails(countrySelect.value);
    if (!country) return;

    const capital = country.capital ? country.capital[0] : "";
    countryInfoDiv.innerHTML = `
      <div class="dashboard-country-header">
        <img src="https://flagcdn.com/w160/${countrySelect.value.toLowerCase()}.png" alt="${country.name.common}" class="dashboard-country-flag">
        <div class="dashboard-country-title">
          <h3>${country.name.common}</h3>
          <p class="official-name">${country.name.official}</p>
          <span class="region"><i class="fa-solid fa-location-dot"></i> ${country.region} • ${country.subregion || ""}</span>
        </div>
      </div>
      <div class="dashboard-local-time">
        <div class="local-time-display">
          <i class="fa-solid fa-clock"></i>
          <span class="local-time-value" id="country-local-time">Loading...</span>
          <span class="local-time-zone">${country.timezones ? country.timezones[0] : ""}</span>
        </div>
      </div>
      <div class="dashboard-country-grid">
        <div class="dashboard-country-detail">
          <i class="fa-solid fa-building-columns"></i>
          <span class="label">Capital</span>
          <span class="value">${capital}</span>
        </div>
        <div class="dashboard-country-detail">
          <i class="fa-solid fa-users"></i>
          <span class="label">Population</span>
          <span class="value">${country.population.toLocaleString()}</span>
        </div>
        <div class="dashboard-country-detail">
          <i class="fa-solid fa-ruler-combined"></i>
          <span class="label">Area</span>
          <span class="value">${country.area.toLocaleString()} km²</span>
        </div>
        <div class="dashboard-country-detail">
          <i class="fa-solid fa-globe"></i>
          <span class="label">Continent</span>
          <span class="value">${country.region}</span>
        </div>
        <div class="dashboard-country-detail">
          <i class="fa-solid fa-phone"></i>
          <span class="label">Calling Code</span>
          <span class="value">${country.idd?.root || ""}${country.idd?.suffixes ? country.idd.suffixes[0] : ""}</span>
        </div>
        <div class="dashboard-country-detail">
          <i class="fa-solid fa-car"></i>
          <span class="label">Driving Side</span>
          <span class="value">${country.car?.side || "Right"}</span>
        </div>
        <div class="dashboard-country-detail">
          <i class="fa-solid fa-calendar-week"></i>
          <span class="label">Week Starts</span>
          <span class="value">${country.startOfWeek}</span>
        </div>
      </div>

    <div class="dashboard-country-extras">
      <div class="dashboard-country-extra">
        <h4><i class="fa-solid fa-coins"></i> Currency</h4>
        <div class="extra-tags">
          ${country.currencies ? Object.values(country.currencies).map(c => `<span class="extra-tag">${c.name} (${c.symbol})</span>`).join("") : ""}
        </div>
      </div>
      <div class="dashboard-country-extra">
        <h4><i class="fa-solid fa-language"></i> Languages</h4>
        <div class="extra-tags">
          ${country.languages ? Object.values(country.languages).map(l => `<span class="extra-tag">${l}</span>`).join("") : ""}
        </div>
      </div>
      
<div class="dashboard-country-extra">
  <h4><i class="fa-solid fa-map-location-dot"></i> Neighbors</h4>
  <div class="extra-tags">
    ${
      country.borders && country.borders.length > 0
        ? country.borders.map(b => `<span class="extra-tag border-tag">${b}</span>`).join("")
        : `<span class="extra-tag">No neighbors</span>`
    }
  </div>
</div>
    </div>
      
      <div class="dashboard-country-actions">
        <a href="https://www.google.com/maps/place/${capital}" target="_blank" class="btn-map-link">
          <i class="fa-solid fa-map"></i> View on Google Maps
        </a>
      </div>
    `;
    if (country.latlng) loadLocalTime(country.latlng[0], country.latlng[1]);
  });
  // ========================= Load Holidays =========================
  async function loadHolidays() {
    if (!countrySelect.value || !yearSelect.value) return;
    try {
      const res = await fetch(`https://date.nager.at/api/v3/PublicHolidays/${yearSelect.value}/${countrySelect.value}`);
      const holidays = await res.json();
      if (!holidays.length) {
        holidaysContent.innerHTML = `<p class="no-data">No holidays found</p>`;
        return;
      }
      let html = "";
      holidays.forEach(h => {
        const date = new Date(h.date);
        html += `
          <div class="holiday-card">
            <div class="holiday-card-header">
              <div class="holiday-date-box"><span class="day">${date.getDate()}</span><span class="month">${date.toLocaleString("en-US",{month:"short"})}</span></div>
              <button class="holiday-action-btn"><i class="fa-regular fa-heart"></i></button>
            </div>
            <h3>${h.localName || h.name}</h3>
            <p class="holiday-name">${h.name}</p>
            <div class="holiday-card-footer">
              <span class="holiday-day-badge"><i class="fa-regular fa-calendar"></i> ${date.toLocaleString("en-US",{weekday:"long"})}</span>
              <span class="holiday-type-badge">${h.types ? h.types.join(", ") : "Public"}</span>
            </div>
          </div>
        `;
      });
      holidaysContent.innerHTML = html;
    } catch(err) {
      console.error(err);
      holidaysContent.innerHTML = `<p class="no-data">Error loading holidays.</p>`;
    }
  };
  //========================================Event======
const eventsContent = document.getElementById("events-content");
const eventsFlag = document.getElementById("events-flag");
const eventsCountry = document.getElementById("events-country");
const eventsCity = document.getElementById("events-city");

//============================== Load Events ==============================
async function loadEvents(countryName, cityName, countryCode) {
  eventsContent.innerHTML = "";
  eventsCountry.textContent = countryName || "";
  eventsCity.textContent = cityName ? `• ${cityName}` : "";
  eventsFlag.src = countryCode
    ? `https://flagcdn.com/w40/${countryCode.toLowerCase()}.png`
    : "";

  if (!cityName) {
    eventsContent.innerHTML = `
      <div class="no-data">
        <h3>No Events Selected</h3>
        <p>Please select a city to see events.</p>
      </div>
    `;
    return;
  }
  try {
    const res = await fetch(
      `https://app.ticketmaster.com/discovery/v2/events.json?apikey=VwECw2OiAzxVzIqnwmKJUG41FbeXJk1y&city=${encodeURIComponent(cityName)}&countryCode=${countryCode}&size=20`
    );
    const data = await res.json();

    if (!data._embedded || !data._embedded.events.length) {
      eventsContent.innerHTML = `
        <div class="no-data">
          <h3>No Events Found</h3>
          <p>No events found for this location</p>
        </div>
      `;
      return;
    }

    eventsContent.innerHTML = data._embedded.events.map(event => {
      const image = event.images?.find(img => img.width >= 400)?.url || "";
      const category = event.classifications?.[0]?.segment?.name || "Event";
      const date = event.dates.start.localDate || "";
      const time = event.dates.start.localTime || "";
      const venue = event._embedded?.venues?.[0]?.name || "";
      const cityName = event._embedded?.venues?.[0]?.city?.name || "";

      return `
        <div class="event-card">
          <div class="event-card-image">
            <img src="${image}" alt="${event.name}">
            <span class="event-card-category">${category}</span>
            <button class="event-card-save">
              <i class="fa-regular fa-heart"></i>
            </button>
          </div>

          <div class="event-card-body">
            <h3>${event.name}</h3>

            <div class="event-card-info">
              <div>
                <i class="fa-regular fa-calendar"></i>
                ${date} ${time}
              </div>
              <div>
                <i class="fa-solid fa-location-dot"></i>
                ${venue}, ${cityName}
              </div>
            </div>

            <div class="event-card-footer">
              <button class="btn-event">
                <i class="fa-regular fa-heart"></i> Save
              </button>
              <a
                href="${event.url}"
                target="_blank"
                class="btn-buy-ticket"
              >
                <i class="fa-solid fa-ticket"></i> Buy Tickets
              </a>
            </div>
          </div>
        </div>
      `;
    }).join("");

  } catch (err) {
    console.error(err);
    eventsContent.innerHTML = `
      <div class="no-data">
        <h3>Error</h3>
        <p>Failed to load events</p>
      </div>
    `;
  }
};
  
//=========================================Weather=========================


// حاولت فيه كذا مره مش راضي يظبط




//=====================================Long Weekend========================
  function daysCount(start, end) {
    return Math.round((new Date(end) - new Date(start)) / (1000 * 60 * 60 * 24)) + 1;
  }

  function formatRange(start, end) {
    const s = new Date(start);
    const e = new Date(end);
    return `${s.toLocaleDateString("en-US", { month: "short", day: "numeric" })} - ${e.toLocaleDateString("en-US", { month: "short", day: "numeric" })}, ${s.getFullYear()}`;
  }

  function renderDays(start, end) {
    let html = "";
    const d = new Date(start);
    while (d <= new Date(end)) {
      const isWeekend = d.getDay() === 5 || d.getDay() === 6;
      html += `<div class="lw-day ${isWeekend ? "weekend" : ""}"><span class="name">${d.toLocaleDateString("en-US", { weekday: "short" })}</span><span class="num">${d.getDate()}</span></div>`;
      d.setDate(d.getDate() + 1);
    }
    return html;
  }

  async function loadLongWeekends() {
    const countryCode = countrySelect.value;
    const year = yearSelect.value;

    if (!countryCode || !year) {
      lwContent.innerHTML = `<p class="no-data">Select country and year</p>`;
      return;
    }

    try {
      const res = await fetch(`https://date.nager.at/api/v3/LongWeekend/${year}/${countryCode}`);
      const weekends = await res.json();

      if (!weekends.length) {
        lwContent.innerHTML = `<p class="no-data">No long weekends found</p>`;
        return;
      }

      lwFlag.src = `https://flagcdn.com/w40/${countryCode.toLowerCase()}.png`;
      lwCountry.textContent = countrySelect.options[countrySelect.selectedIndex].text;
      lwYear.textContent = year;

      lwContent.innerHTML = weekends.map((w, i) => {
        const totalDays = daysCount(w.startDate, w.endDate);
        return `
          <div class="lw-card">
            <div class="lw-card-header">
              <span class="lw-badge"><i class="fa-solid fa-calendar-days"></i> ${totalDays} Days</span>
              <button class="holiday-action-btn"><i class="fa-regular fa-heart"></i></button>
            </div>
            <h3>Long Weekend #${i + 1}</h3>
            <div class="lw-dates"><i class="fa-regular fa-calendar"></i> ${formatRange(w.startDate, w.endDate)}</div>
            <div class="lw-info-box ${w.needBridgeDay ? "warning" : "success"}">
              <i class="fa-solid ${w.needBridgeDay ? "fa-info-circle" : "fa-check-circle"}"></i>
              ${w.needBridgeDay ? "Requires taking a bridge day off" : "No extra days off needed!"}
            </div>
            <div class="lw-days-visual">${renderDays(w.startDate, w.endDate)}</div>
          </div>
        `;
      }).join("");

    } catch (err) {
      console.error(err);
      lwContent.innerHTML = `<p class="no-data">Error loading data</p>`;
    }
  }
  countrySelect.addEventListener("change", loadLongWeekends);
  yearSelect.addEventListener("change", loadLongWeekends);

  // ========================= Currency Converter =========================
  const amountInput = document.getElementById("currency-amount");
  const fromSelect = document.getElementById("currency-from");
  const toSelect = document.getElementById("currency-to");
  const convertBtn = document.getElementById("convert-btn");
  const swapBtn = document.getElementById("swap-currencies-btn");
  const resultDiv = document.getElementById("currency-result");
  const popularDiv = document.getElementById("popular-currencies");

  let ratesData = {};

const API_KEY = "fa47fb8979e9ec3339318a14";
const URL = `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/USD`;
  async function loadCurrencies() {
    try {
      const res = await fetch(URL);
      const data = await res.json();
      ratesData = data.conversion_rates;
      const codes = Object.keys(ratesData).sort();
      codes.forEach(code => {
        const optFrom = document.createElement("option");
        optFrom.value = code;
        optFrom.textContent = code;
        fromSelect.appendChild(optFrom);
        const optTo = document.createElement("option");
        optTo.value = code;
        optTo.textContent = code;
        toSelect.appendChild(optTo);
      });
      fromSelect.value = "USD";
      toSelect.value = "EGP";
      renderPopularCurrencies();
    } catch (err) {
      console.error(err);
      resultDiv.textContent = "Failed to load currencies.";
    }
  }
  function convertCurrency() {
    const from = fromSelect.value;
    const to = toSelect.value;
    const amount = parseFloat(amountInput.value);
    if (!from || !to || isNaN(amount)) return;
    const rate = ratesData[to] / ratesData[from];
    const converted = (amount * rate).toFixed(2);
    resultDiv.innerHTML = `
      <div class="conversion-display">
        <div class="conversion-from"><span class="amount">${amount.toLocaleString()}</span><span class="currency-code">${from}</span></div>
        <div class="conversion-equals"><i class="fa-solid fa-equals"></i></div>
        <div class="conversion-to"><span class="amount">${parseFloat(converted).toLocaleString()}</span><span class="currency-code">${to}</span></div>
      </div>
      <div class="exchange-rate-info"><p>1 ${from} = ${rate.toFixed(4)} ${to}</p><small>Last updated: ${new Date().toLocaleDateString()}</small></div>
    `;
  }

  swapBtn.addEventListener("click", () => {
    const temp = fromSelect.value;
    fromSelect.value = toSelect.value;
    toSelect.value = temp;
    convertCurrency();
  });

  function renderPopularCurrencies() {
    const popularCodes = ["EUR","GBP","EGP","AED","SAR","JPY","CAD","INR"];
    popularDiv.innerHTML = popularCodes.map(code => {
      const rate = (ratesData[code] / ratesData[fromSelect.value]).toFixed(4);
      const flag = codeToFlag(code);
      return `<div class="popular-currency-card"><img src="${flag}" alt="${code}" class="flag"><div class="info"><div class="code">${code}</div><div class="name">${code}</div></div><div class="rate">${rate}</div></div>`;
    }).join("");
  }

  function codeToFlag(code) {
    const mapping = { USD:"us", EUR:"eu", GBP:"gb", EGP:"eg", AED:"ae", SAR:"sa", JPY:"jp", CAD:"ca", INR:"in" };
    return mapping[code] ? `https://flagcdn.com/w40/${mapping[code]}.png` : "";
  }

  convertBtn.addEventListener("click", convertCurrency);
  fromSelect.addEventListener("change", renderPopularCurrencies);
  loadCurrencies();

  // ========================= Sun Times =========================
  async function loadSunTimes(lat, lon, cityName) {
    try {
      const today = new Date().toISOString().split("T")[0];
      const res = await fetch(`https://api.sunrise-sunset.org/json?lat=${lat}&lng=${lon}&date=${today}&formatted=0`);
      const data = await res.json();
      if (!data.results) throw new Error("No sun times data");

      const parseTime = iso => {
        const date = new Date(iso);
        let hours = date.getHours();
        const minutes = date.getMinutes().toString().padStart(2,"0");
        const seconds = date.getSeconds().toString().padStart(2,"0");
        const ampm = hours >= 12 ? "PM" : "AM";
        hours = hours % 12 || 12;
        return `${hours.toString().padStart(2,"0")}:${minutes}:${seconds} ${ampm}`;
      };

      const dawn = parseTime(data.results.civil_twilight_begin);
      const sunrise = parseTime(data.results.sunrise);
      const solarNoon = parseTime(data.results.solar_noon);
      const sunset = parseTime(data.results.sunset);
      const dusk = parseTime(data.results.civil_twilight_end);

      const daylightSec = (new Date(data.results.sunset) - new Date(data.results.sunrise)) / 1000;
      const daylightHours = Math.floor(daylightSec / 3600);
      const daylightMinutes = Math.floor((daylightSec % 3600) / 60);
      const dayLengthPercent = ((daylightSec / 86400) * 100).toFixed(1);

      const sunTimesContent = document.getElementById("sun-times-content");
      if (!sunTimesContent) return;

      sunTimesContent.innerHTML = `
        <div class="sun-main-card">
          <div class="sun-main-header">
            <div class="sun-location">
              <h2><i class="fa-solid fa-location-dot"></i> ${cityName}</h2>
              <p>Sun times for your selected location</p>
            </div>
            <div class="sun-date-display">
              <div class="date">${new Date().toLocaleDateString("en-US",{ month:"long", day:"numeric", year:"numeric" })}</div>
              <div class="day">${new Date().toLocaleDateString("en-US",{ weekday:"long" })}</div>
            </div>
          </div>
          <div class="sun-times-grid">
            <div class="sun-time-card dawn"><div class="icon"><i class="fa-solid fa-moon"></i></div><div class="label">Dawn</div><div class="time">${dawn}</div><div class="sub-label">Civil Twilight</div></div>
            <div class="sun-time-card sunrise"><div class="icon"><i class="fa-solid fa-sun"></i></div><div class="label">Sunrise</div><div class="time">${sunrise}</div><div class="sub-label">Golden Hour Start</div></div>
            <div class="sun-time-card noon"><div class="icon"><i class="fa-solid fa-sun"></i></div><div class="label">Solar Noon</div><div class="time">${solarNoon}</div><div class="sub-label">Sun at Highest</div></div>
            <div class="sun-time-card sunset"><div class="icon"><i class="fa-solid fa-sun"></i></div><div class="label">Sunset</div><div class="time">${sunset}</div><div class="sub-label">Golden Hour End</div></div>
            <div class="sun-time-card dusk"><div class="icon"><i class="fa-solid fa-moon"></i></div><div class="label">Dusk</div><div class="time">${dusk}</div><div class="sub-label">Civil Twilight</div></div>
            <div class="sun-time-card daylight"><div class="icon"><i class="fa-solid fa-hourglass-half"></i></div><div class="label">Day Length</div><div class="time">${daylightHours}h ${daylightMinutes}m</div><div class="sub-label">Total Daylight</div></div>
          </div>
          <div class="day-length-card">
            <h3><i class="fa-solid fa-chart-pie"></i> Daylight Distribution</h3>
            <div class="day-progress">
              <div class="day-progress-bar"><div class="day-progress-fill" style="width:${dayLengthPercent}%"></div></div>
            </div>
            <div class="day-length-stats">
              <div class="day-stat"><div class="value">${daylightHours}h ${daylightMinutes}m</div><div class="label">Daylight</div></div>
              <div class="day-stat"><div class="value">${dayLengthPercent}%</div><div class="label">of 24 Hours</div></div>
              <div class="day-stat"><div class="value">${24-daylightHours}h ${60-daylightMinutes}m</div><div class="label">Darkness</div></div>
            </div>
          </div>
        </div>
      `;
   //======================================================MyPlans
// ===================== VARIABLES =====================
const plansContent = document.getElementById("plans-content");
const clearBtn = document.getElementById("clear-all-plans-btn");
const emptyState = document.querySelector(".empty-state");
const filterButtons = document.querySelectorAll(".plan-filter");
const statSaved = document.getElementById("stat-saved");

const STORAGE_KEY = "myPlans";

// ===================== SWEET ALERT TOAST =====================
const Toast = Swal.mixin({
  toast: true,
  position: "top-end",
  showConfirmButton: false,
  timer: 2500,
  timerProgressBar: true,
  didOpen: (toast) => {
    toast.onmouseenter = Swal.stopTimer;
    toast.onmouseleave = Swal.resumeTimer;
  }
});

// ===================== STATE =====================
let plans = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
// ===================== STORAGE =====================
function saveToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(plans));
}

// ===================== COUNTS =====================
function updateCounts() {
  const set = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.innerText = val;
  };

  set("filter-all-count", plans.length);
  set("filter-holiday-count", plans.filter(p => p.type === "holiday").length);
  set("filter-event-count", plans.filter(p => p.type === "event").length);
  set("filter-lw-count", plans.filter(p => p.type === "longweekend").length);

  if (statSaved) statSaved.innerText = plans.length;
}

// ===================== EMPTY =====================
function toggleEmptyState() {
  if (!emptyState) return;
  emptyState.style.display = plans.length ? "none" : "block";
}

// ===================== RENDER =====================
function renderPlans() {
  plansContent.innerHTML = "";

  plans.forEach(plan => {
    const card = document.createElement("div");
    card.className = "plan-card";
    card.dataset.type = plan.type;
    card.dataset.id = plan.id;

    if (plan.type === "holiday") {
      card.innerHTML = `
        <div class="plan-cards holiday">
          <span class="badge green">HOLIDAY</span>
          <h3>${plan.title}</h3>
          <div class="info">
            <p><i class="fa-regular fa-calendar"></i> ${plan.date || ""}</p>
            <p><i class="fa-solid fa-circle-info"></i> ${plan.name || ""}</p>
          </div>
          <button class="delete-plan-btn">
            <i class="fa-solid fa-trash"></i> Remove
          </button>
        </div>
      `;
    }

    if (plan.type === "event") {
      card.innerHTML = `
        <div class="plan-cards event">
          <span class="badge purple">EVENT</span>
          <h3>${plan.title}</h3>
          <div class="info">
            <p><i class="fa-regular fa-calendar"></i> ${plan.date || ""}</p>
            <p><i class="fa-solid fa-location-dot"></i> ${plan.location || ""}</p>
          </div>
          <button class="delete-plan-btn">
            <i class="fa-solid fa-trash"></i> Remove
          </button>
        </div>
      `;
    }

    if (plan.type === "longweekend") {
      card.innerHTML = `
        <div class="plan-cards longweekend">
          <span class="badge orange">LONG WEEKEND</span>
          <h3>${plan.title}</h3>
          <div class="info">
            <p><i class="fa-regular fa-calendar"></i> ${plan.range || ""}</p>
            <p><i class="fa-solid fa-circle-info"></i> Bridge day needed</p>
          </div>
          <button class="delete-plan-btn">
            <i class="fa-solid fa-trash"></i> Remove
          </button>
        </div>
      `;
    }

    plansContent.appendChild(card);
  });

  updateCounts();
  toggleEmptyState();
}

// ===================== ADD PLAN =====================
function addPlan(plan) {
  if (!plan || !plan.id || !plan.type) return;
  if (plans.some(p => p.id === plan.id)) return;

  plans.push(plan);
  saveToStorage();
  renderPlans();

  Toast.fire({
    icon: "success",
    title: "Added to My Plans"
  });
}

// ===================== SAVE HEART =====================
document.addEventListener("click", e => {
  const heart = e.target.closest(".holiday-action-btn, .event-card-save, .lw-save-btn");
  if (!heart || heart.classList.contains("saved")) return;

  let card, plan;

  // HOLIDAY
  if ((card = heart.closest(".holiday-card"))) {
    plan = {
      id: "holiday-" + Date.now(),
      type: "holiday",
      title: card.querySelector("h3")?.innerText || "",
      date: card.querySelector(".holiday-date")?.innerText || "",
      name: card.querySelector(".holiday-name")?.innerText || ""
    };
  }

  // EVENT
  else if ((card = heart.closest(".event-card"))) {
    plan = {
      id: "event-" + Date.now(),
      type: "event",
      title: card.querySelector("h3")?.innerText || "",
      date: card.querySelector(".event-date")?.innerText || "",
      location: card.querySelector(".event-location")?.innerText || ""
    };
  }

  // LONG WEEKEND
  else if ((card = heart.closest(".lw-card"))) {
    plan = {
      id: "lw-" + Date.now(),
      type: "longweekend",
      title: card.querySelector("h3")?.innerText || "",
      range: card.querySelector(".lw-dates")?.innerText || ""
    };
  }

  if (!plan) return;

  addPlan(plan);
  heart.classList.add("saved");
  heart.innerHTML = `<i class="fa-solid fa-heart"></i>`;
});

// ===================== DELETE =====================
document.addEventListener("click", e => {
  const btn = e.target.closest(".delete-plan-btn");
  if (!btn) return;

  const card = btn.closest(".plan-card");
  const id = card.dataset.id;

  Swal.fire({
    title: "Remove this plan?",
    text: "This action cannot be undone",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, remove it",
    cancelButtonText: "Cancel"
  }).then(res => {
    if (!res.isConfirmed) return;

    plans = plans.filter(p => p.id !== id);
    saveToStorage();
    renderPlans();

    Toast.fire({
      icon: "success",
      title: "Plan removed"
    });
  });
});

// ===================== CLEAR ALL =====================
if (clearBtn) {
  clearBtn.addEventListener("click", () => {
    plans = [];
    saveToStorage();
    renderPlans();

    Toast.fire({
      icon: "info",
      title: "All plans cleared"
    });
  });
}

// ===================== FILTER =====================
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    document.querySelectorAll(".plan-card").forEach(card => {
      card.style.display =
        filter === "all" || card.dataset.type === filter ? "block" : "none";
    });
  });
});

// ===================== INIT =====================
renderPlans();
    }
    catch(err) {
      console.error(err);
    }
  }

});

