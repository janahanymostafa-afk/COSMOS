//-----Variables-----
var todayLink = document.getElementById("todayLink");
var launchesLink = document.getElementById("launchesLink");
var planetsLink = document.getElementById("planetsLink");
var todayInSpace = document.getElementById("today-in-space");
var launches = document.getElementById("launches");
var planets = document.getElementById("planets");
var sidebar = document.getElementById("sidebar");
var sidebarToggle = document.getElementById("sidebar-toggle");
var overlay = document.createElement("div");
overlay.classList.add("sidebar-overlay");
var planetsData = [];
var launchesData = [];
var todayData = [];
var launchesGrid = document.getElementById("launches-grid");
var staticIMG = document.getElementById("staticIMG");
var dateSpan = document.getElementById("dateSpan")
//-----Planet Details Elements-----
var planetName = document.getElementById("planet-detail-name");
var planetDescription = document.getElementById("planet-detail-description");
var planetImage = document.getElementById("planet-detail-image");
var planetDistance = document.getElementById("planet-distance");
var planetRadius = document.getElementById("planet-radius");
var planetMass = document.getElementById("planet-mass");
var planetDensity = document.getElementById("planet-density");
var planetOrbitalPeriod = document.getElementById("planet-orbital-period");
var planetRotation = document.getElementById("planet-rotation");
var planetMoons = document.getElementById("planet-moons");
var planetGravity = document.getElementById("planet-gravity");
var planetDiscoverer = document.getElementById("planet-discoverer");
var planetDiscoveryDate = document.getElementById("planet-discovery-date");
var planetBodyType = document.getElementById("planet-body-type");
var planetVolume = document.getElementById("planet-volume");
var planetPerihelion = document.getElementById("planet-perihelion");
var planetAphelion = document.getElementById("planet-aphelion");
var planetEccentricity = document.getElementById("planet-eccentricity");
var planetInclination = document.getElementById("planet-inclination");
var planetAxialTilt = document.getElementById("planet-axial-tilt");
var planetTemp = document.getElementById("planet-temp");
var planetEscape = document.getElementById("planet-escape");
var planetCards = document.querySelectorAll(".planet-card");
//-----Today's Details-----
var apodTitle = document.getElementById("apod-title");
var apodImage = document.getElementById("apod-image");
var apodExplanation = document.getElementById("apod-explanation");
var apodCopyright = document.getElementById("apod-copyright");
var apodDate = document.getElementById("apod-date");
var apodDateDetail = document.getElementById("apod-date-detail");
var apodDateInfo = document.getElementById("apod-date-info");
var apodMediaType = document.getElementById("apod-media-type");
var todayButton = document.getElementById("today-apod-btn");
var dateInput = document.getElementById("apod-date-input");
var loadBtn = document.getElementById("load-date-btn");
//-----Functions-----

function displayLaunchesSec() {
  todayInSpace.classList.add("hidden");
  launches.classList.add("hidden");
  planets.classList.add("hidden");
  launches.classList.remove("hidden");
  launchesLink.classList.remove("text-slate-300");
  planetsLink.classList.remove("bg-blue-500/10", "text-blue-400");
  todayLink.classList.remove("bg-blue-500/10", "text-blue-400");
  launchesLink.classList.add("bg-blue-500/10", "text-blue-400");
  closeSidebar();
}

function displayPlanetsSec() {
  todayInSpace.classList.add("hidden");
  launches.classList.add("hidden");
  planets.classList.add("hidden");
  planets.classList.remove("hidden");
  planetsLink.classList.remove("text-slate-300");
  launchesLink.classList.remove("bg-blue-500/10", "text-blue-400");
  todayLink.classList.remove("bg-blue-500/10", "text-blue-400");
  planetsLink.classList.add("bg-blue-500/10", "text-blue-400");
  closeSidebar();
}

function closeSidebar() {
  sidebar.classList.remove("sidebar-open");
  overlay.remove();
}

function displayTodaySec() {
  todayInSpace.classList.add("hidden");
  launches.classList.add("hidden");
  planets.classList.add("hidden");
  todayInSpace.classList.remove("hidden");
  todayLink.classList.remove("text-slate-300");
  launchesLink.classList.remove("bg-blue-500/10", "text-blue-400");
  planetsLink.classList.remove("bg-blue-500/10", "text-blue-400");
  todayLink.classList.add("bg-blue-500/10", "text-blue-400");
  closeSidebar();
}

function toggle() {
  sidebar.classList.toggle("sidebar-open");
  if (sidebar.classList.contains("sidebar-open")) {
    document.body.appendChild(overlay);
  } else {
    overlay.remove();
  }
}

//---Planets Functions---
async function getPlanetsData() {
  var demo = await (await fetch("https://solar-system-opendata-proxy.vercel.app/api/planets")).json();
  planetsData = demo.bodies;
}

function displayPlanet(planet) {
  planetName.textContent = planet.englishName;
  planetDescription.textContent = planet.description;
  planetImage.src = planet.image;
  planetDistance.textContent = `${(planet.semimajorAxis / 1000000).toFixed(1)}M Km`;
  planetRadius.textContent = `${planet.meanRadius} Km`;
  planetDensity.textContent = `${planet.density.toFixed(2)} g/cm³`;
  planetGravity.textContent = `${planet.gravity.toFixed(2)} m/s²`;
  planetPerihelion.textContent = `${(planet.perihelion / 1000000).toFixed(1)}M Km`;
  planetAphelion.textContent = `${(planet.aphelion / 1000000).toFixed(1)}M Km`;
  planetEccentricity.textContent = `${planet.eccentricity.toFixed(5)}`;
  planetInclination.textContent = `${planet.inclination === 0 ? "N/A" : `${planet.inclination.toFixed(2)}°`}`;
  planetAxialTilt.textContent = `${planet.axialTilt === 0 ? "N/A" : `${planet.axialTilt.toFixed(2)}°`}`;
  planetBodyType.textContent = planet.type;
  planetOrbitalPeriod.textContent = `${planet.sideralOrbit.toFixed(2)} days`;
  planetRotation.textContent = `${planet.sideralRotation.toFixed(2)} hours`;
  planetMass.textContent = `${planet.mass.massValue} × 10^${planet.mass.massExponent} kg`;
  planetVolume.textContent = `${planet.vol.volValue} × 10^${planet.vol.volExponent} km³`;
  planetMoons.textContent = planet.moons ? planet.moons.length : 0;
  planetTemp.textContent = planet.avgTemp === 0 ? "N/A" : `${planet.avgTemp.toFixed(0)}°C`;
  planetEscape.textContent = `${(planet.escape / 1000).toFixed(2)} Km/s`;
  planetDiscoverer.textContent = planet.discoveredBy || "";
  planetDiscoveryDate.textContent = planet.discoveryDate || "";
  console.log(planet);
}

function onPlanetClick() {
  for (let i = 0; i < planetCards.length; i++) {
    planetCards[i].addEventListener("click", function () {
      var id = planetCards[i].dataset.planetId;
      var planet = planetsData.find(function (p) {
        return p.id === id;
      });
      displayPlanet(planet);
    });
  }
}
onPlanetClick();
getPlanetsData();

//---Launches Functions---

async function getLaunchesData() {
  var test = await (await fetch("https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10")).json();
  launchesData = test.results;
  console.log(launchesData);
  dispalayLaunchesData();
}

function dispalayLaunchesData() {
  var temp = "";
  for (var i = 0; i < launchesData.length; i++) {
    var date = new Date(launchesData[i].net).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      timeZone: "UTC",
    });
    var time;
    if (launchesData[i].net_precision.abbrev === "MIN" || launchesData[i].net_precision.abbrev === "HR") {
      time =
        new Date(launchesData[i].net).toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
          timeZone: "UTC",
        }) + " UTC";
    } else {
      time = "TBD";
    }
    temp += `<div
              class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
              <div class="relative h-48 bg-slate-900/50 flex items-center justify-center">
                <img src="${launchesData[i].image.image_url}" alt="" class="w-full h-full object-cover">
                <div class="absolute top-3 right-3">
                  <span
                    class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold">
                    ${launchesData[i].status.abbrev}
                  </span>
                </div>
              </div>
              <div class="p-5">
                <div class="mb-3">
                  <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
                    ${launchesData[i].name}
                  </h4>
                  <p class="text-sm text-slate-400 flex items-center gap-2">
                    <i class="fas fa-building text-xs"></i>
                    ${launchesData[i].launch_service_provider.name}
                  </p>
                </div>
                <div class="space-y-2 mb-4">
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-calendar text-slate-500 w-4"></i>
                    <span class="text-slate-300">${date}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-clock text-slate-500 w-4"></i>
                    <span class="text-slate-300">${time}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-rocket text-slate-500 w-4"></i>
                    <span class="text-slate-300">${launchesData[i].rocket.configuration.name}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                    <span class="text-slate-300 line-clamp-1">${launchesData[i].pad.location.name}</span>
                  </div>
                </div>
                <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
                  <button
                    class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
                    Details
                  </button>
                  <button class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                    <i class="far fa-heart"></i>
                  </button>
                </div>
              </div>
            </div>`;
  }
  launchesGrid.innerHTML = temp;
  staticIMG.innerHTML = `<img src="${launchesData[3].image.image_url}" alt="" class="w-full h-full object-cover">`;
}

getLaunchesData();

//---Today Functions---

async function getTodayData() {
  var today = await (await fetch("https://science.nasa.gov/wp-json/wp/v2/apod-basic")).json();
  todayData = today;
  displayTodayData(todayData[0]);
  dateInput.max = todayData[0].date; 
  dateInput.min = todayData[todayData.length - 1].date; 
  dateInput.value = todayData[0].date; 
  console.log(todayData);
}

function displayTodayData(todayNews) {
  dateSpan.textContent = todayNews.date
  apodTitle.textContent = todayNews.title;
  apodImage.src = todayNews.hdurl;
  apodExplanation.innerHTML = todayNews.explanation;
  apodCopyright.innerHTML = todayNews.copyright || "";
  apodDate.textContent = `Astronomy Picture of the Day - ${todayNews.date}`;
  apodDateDetail.innerHTML = `<i class="far fa-calendar mr-2"></i>${todayNews.date}`;
  apodDateInfo.textContent = todayNews.date;
  apodMediaType.textContent = todayNews.media_type;
}

getTodayData();

//-----Add Listeners-----
launchesLink.addEventListener("click", displayLaunchesSec);
planetsLink.addEventListener("click", displayPlanetsSec);
todayLink.addEventListener("click", displayTodaySec);
sidebarToggle.addEventListener("click", toggle);
overlay.addEventListener("click", closeSidebar);
todayButton.addEventListener("click", function () {
  displayTodayData(todayData[0]);
  dateSpan.textContent = todayData[0].date;
});
loadBtn.addEventListener("click", function () {
  console.log(dateInput.value);
});
loadBtn.addEventListener("click", function () {
  var found = todayData.find(function (item) {
    return item.date === dateInput.value;
  });
  if (found) {
    displayTodayData(found);
  } else {
    apodTitle.textContent = "No data for this date";
  }
});
