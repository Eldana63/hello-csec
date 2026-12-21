const form = document.getElementById("country-form");
const countryInput = document.getElementById("countryInput");
const countryInfo = document.getElementById("result");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const country = countryInput.value.trim();

  findCountry(country);
});

async function findCountry(country) {
  const response = await fetch(
    `https://countries.dev/name/${encodeURIComponent(country)}`,
  );

  if (!response.ok) {
    throw new Error("Country not found");
  }
  const data = await response.json();

  countryInfo.innerHTML = "";

  data.forEach(function (country) {
    const card = document.createElement("div");
    card.className = "country-card";

    card.innerHTML = `
        <h2>${country.flag} ${country.name}</h2>
        <img src="${country.flags?.svg || country.flags?.png || ""}" 
             alt="Flag of ${country.name}">
        <p><strong>Capital:</strong> ${country.capital || "N/A"}</p>
        <p><strong>Countinent:</strong> ${country.region || "N/A"}</p>
        <p><strong>Population:</strong> ${country.population?.toLocaleString() || "N/A"}</p>
    `;

    countryInfo.appendChild(card);
  });
}
