// Get elements from the DOM
const searchInput = document.getElementById("search");
const container = document.getElementById("countries-container");
const countDisplay = document.getElementById("country-count");
const sortAscBtn = document.getElementById("sort-asc");
const sortDescBtn = document.getElementById("sort-desc");
const sortCapitalBtn=document.getElementById("sort-by-capital");
const sortPopulation=document.getElementById("sort-by-population");
const sortLanguage=document.getElementById("sort-by-language");
const toggleBtn = document.getElementById("theme-toggle");

let filteredCountries = [...countries_data];  // Start with all countries

// This function will display an array of countries
function displayCountries(countryList) {
  container.innerHTML = " "; // Clear previous countries

  // Loop through each country and create a div
  countryList.forEach((country) => {
    const countryDiv = document.createElement("div");
    // countryDiv.textContent = country.name.toUpperCase(); // Display name
    countryDiv.className = "country"; // Add CSS class

  const flagImg=document.createElement("img");
    flagImg.src=country.flag;
    flagImg.alt=`Flag of ${country.name}`;
    flagImg.className="flag";

    //  Name and capital 
     const name = document.createElement("h3");
     name.textContent = country.name;


    const capital=document.createElement("p");
    capital.textContent=`Capital: ${country.capital}`;

    // Languages
    const languages=document.createElement("p");
    languages.textContent=`Languages: ${country.languages.join(",")}`;

    // Population
    const population=document.createElement("p");
    population.textContent=`Population: ${country.population.toLocaleString()}`;
//    Append all 
    countryDiv.appendChild(flagImg);
    countryDiv.appendChild(name);
    countryDiv.appendChild(capital);
    countryDiv.appendChild(languages);
    countryDiv.appendChild(population);

    container.appendChild(countryDiv); // Add to container
  });

  // Update country count
  countDisplay.textContent = `Total Countries: ${countryList.length}`;
}

// Initial display of all countries on load
displayCountries(countries_data);

// Search functionality
searchInput.addEventListener("keyup", (e) => {
  const value = e.target.value.toLowerCase(); // what the user typed
  filteredCountries = countries_data.filter((country) =>
    country.name.toLowerCase().includes(value)
  );
  displayCountries(filteredCountries); // display only matching ones
});


// Event Listeners for Sorting
sortAscBtn.addEventListener("click", () => {
  const sorted = [...countries_data].sort((a, b) =>
    a.name.localeCompare(b.name)
  );
  displayCountries(sorted);
});

sortDescBtn.addEventListener("click", () => {
  const sorted = [...countries_data].sort((a, b) =>
    b.name.localeCompare(a.name)
  );
  displayCountries(sorted);
});
// Event Listeners for Sorting Capitals

sortCapitalBtn.addEventListener("click",()=>{
  const sortedByCapital = [...filteredCountries]
  .filter(country=>country.capital)// remove countries with no capital
  .sort((a,b)=> a.capital.localeCompare(b.capital));

  displayCountries(sortedByCapital);
})
// Event Listeners for Sorting Population

sortPopulation.addEventListener("click",()=>{
  const sortedByPopulation=[...filteredCountries].sort(
    (a,b)=>b.population-a.population
  );
  displayCountries(sortedByPopulation);
});
// Event Listeners for Sorting Languages
sortLanguage.addEventListener("click",()=>{
  const sortedByPopulation=[...filteredCountries].sort(
    (a,b)=>b.languages.length-a.languages.length
  );
  displayCountries(sortedByPopulation)
});

// Dark Mode Toggle Logic

// Load saved mode on reload
if(localStorage.getItem("theme")==="dark"){
  document.body.classList.add("dark-mode");
  toggleBtn.textContent="☀️ Light Mode";
}

// Toggle on click
toggleBtn.addEventListener("click",()=>{
  document.body.classList.toggle("dark-mode");

  const isDark=document.body.classList.contains("dark-mode");
  localStorage.setItem("theme",isDark?"dark":"light");

  toggleBtn.textContent=isDark?"☀️ Light Mode" : "🌙 Dark Mode";
});
// CHART BY Chart.js

document.getElementById("population-btn").addEventListener("click", showPopulationChart);

function showPopulationChart() {
  // Sort countries by population (high to low)
  const sorted = [...filteredCountries].sort((a, b) => b.population - a.population);
  const top10 = sorted.slice(0, 10);

  const countryNames = top10.map(c => c.name);
  const populations = top10.map(c => c.population);

  // If a chart already exists, destroy it first
  if (window.populationChartInstance) {
    window.populationChartInstance.destroy();
  }

      const ctx = document.getElementById("populationChart").getContext("2d");

  window.populationChartInstance = new Chart(ctx, {
    type: "line",
    data: {
      labels: countryNames,
      datasets: [{
        label: "Population",
        data: populations,
        backgroundColor: "#0077b6",
        borderRadius: 5
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
        title: {
          display: true,
          text: "Top 10 Most Populated Countries",
          font: { size: 18 }
        }
      },
      animations: {
        tension: {
          duration: 1000,
          easing: "linear",
          from: 1,
          top: 0,
          loop: true,
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            callback: function (value) {
              return value.toLocaleString();
            }
          }
        }
      }
    }
  });
}
