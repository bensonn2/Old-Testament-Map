// ====== DATA: Key Old Testament Locations ======
const locations = [
  {
    name: "Jerusalem",
    lat: 31.78,
    lng: 35.23,
    region: "Judah",
    iconType: "city",
    description:
      "Central city in the Old Testament narrative. Later becomes the capital of David's kingdom and the site of Solomon's temple.",
    references: "2 Samuel 5; 1 Kings 6–8; Psalms",
    themes: ["Kingship", "Temple", "Worship"]
  },
  {
    name: "Hebron",
    lat: 31.53,
    lng: 35.10,
    region: "Judah",
    iconType: "scroll",
    description:
      "One of the oldest cities. Abraham dwelt here; site of the cave of Machpelah where the patriarchs were buried.",
    references: "Genesis 13; 23; Joshua 14",
    themes: ["Patriarchs", "Promise", "Burial"]
  },
  {
    name: "Bethel",
    lat: 31.93,
    lng: 35.22,
    region: "Israel",
    iconType: "scroll",
    description:
      "Place where Jacob saw the ladder reaching to heaven and later an important worship site in the northern kingdom.",
    references: "Genesis 28; 35; 1 Kings 12:25–33",
    themes: ["Revelation", "Worship", "Apostasy"]
  },
  {
    name: "Jericho",
    lat: 31.87,
    lng: 35.44,
    region: "Canaan",
    iconType: "city",
    description:
      "First major city conquered by Israel after crossing the Jordan under Joshua.",
    references: "Joshua 2–6",
    themes: ["Conquest", "Faith", "Obedience"]
  },
  {
    name: "Mount Sinai (Horeb)",
    lat: 28.54,
    lng: 33.97,
    region: "Sinai Peninsula (traditional site)",
    iconType: "mountain",
    description:
      "Mountain where Moses encountered God in the burning bush and later received the law and covenant.",
    references: "Exodus 3; 19–24; 1 Kings 19",
    themes: ["Law", "Covenant", "Revelation"]
  },
  {
    name: "Mount Ararat (region)",
    lat: 39.70,
    lng: 44.30,
    region: "Northern Mesopotamia",
    iconType: "mountain",
    description:
      "Hypothesized region where Noah's ark came to rest after the flood.",
    references: "Genesis 8:4",
    themes: ["Flood", "New Beginning"]
  },
  {
    name: "Ur of the Chaldees (Ur)",
    lat: 30.96,
    lng: 46.10,
    region: "Southern Mesopotamia",
    iconType: "scroll",
    description:
      "Homeland of Abram before God called him to journey to Canaan.",
    references: "Genesis 11:31; 12:1",
    themes: ["Call", "Migration", "Covenant"]
  },
  {
    name: "Haran",
    lat: 36.87,
    lng: 39.03,
    region: "Northern Mesopotamia",
    iconType: "scroll",
    description:
      "Stopping place of Abram's family and later associated with Jacob's time with Laban.",
    references: "Genesis 11:31–32; 27–31",
    themes: ["Sojourning", "Family", "Promise"]
  },
  {
    name: "Babylon",
    lat: 32.54,
    lng: 44.42,
    region: "Mesopotamia",
    iconType: "city",
    description:
      "Major Mesopotamian city; associated with the tower of Babel and later with exile.",
    references: "Genesis 11",
    themes: ["Pride", "Empire", "Exile"]
  },
  {
    name: "Nineveh",
    lat: 36.36,
    lng: 43.15,
    region: "Assyria",
    iconType: "city",
    description:
      "Capital of Assyria; appears prominently in the story of Jonah.",
    references: "Jonah 1–4; Nahum",
    themes: ["Judgment", "Repentance", "Nations"]
  },
  {
    name: "Shechem",
    lat: 32.22,
    lng: 35.29,
    region: "Canaan",
    iconType: "scroll",
    description:
      "Important covenant site; Abram built an altar here, and Joshua renewed the covenant with Israel.",
    references: "Genesis 12:6–7; Joshua 24",
    themes: ["Covenant", "Worship"]
  },
  {
    name: "Samaria",
    lat: 32.24,
    lng: 35.20,
    region: "Israel (Northern Kingdom)",
    iconType: "city",
    description:
      "Capital of the northern kingdom of Israel after the division of the monarchy.",
    references: "1 Kings 16:24–29; 2 Kings",
    themes: ["Kingship", "Idolatry", "Judgment"]
  },
  {
    name: "Egypt (Land of Goshen region)",
    lat: 30.6,
    lng: 31.5,
    region: "Egypt",
    iconType: "city",
    description:
      "Place where Jacob's family settled, Israel was enslaved, and from which God delivered them in the Exodus.",
    references: "Genesis 46–50; Exodus 1–14",
    themes: ["Slavery", "Deliverance", "Providence"]
  },
  {
    name: "Moab (region)",
    lat: 31.50,
    lng: 35.75,
    region: "East of the Dead Sea",
    iconType: "desert",
    description:
      "Region east of the Dead Sea; associated with Balaam, Ruth's origin, and Israel's staging area before entering Canaan.",
    references: "Numbers 22–25; Deuteronomy 34; Ruth 1",
    themes: ["Foreign Nations", "Temptation", "Grace"]
  },
  {
    name: "Red Sea Crossing",
    lat: 29.95,
    lng: 32.5,
    region: "Wilderness",
    iconType: "water",
    description:
      "The place where Israel crossed the Red Sea during the Exodus.",
    references: "Exodus 14",
    themes: ["Deliverance", "Miracle", "Faith"]
  },
  {
  name: "Rameses",
  lat: 31.00,
  lng: 31.82,
  region: "Egypt",
  iconType: "city",
  description:
    "Starting point of the Exodus. The Israelites departed from Rameses under Moses' leadership after the final plague.",
  references: "Exodus 12:37",
  themes: ["Exodus", "Deliverance", "Journey"]
},
{
  name: "Succoth",
  lat: 30.20,
  lng: 32.20,
  region: "Egypt / Wilderness",
  iconType: "desert",
  description:
    "The first encampment of the Israelites after leaving Rameses during the Exodus.",
  references: "Exodus 12:37; 13:20",
  themes: ["Journey", "Wilderness", "Deliverance"]
}

];


// ====== INITIALIZE MAP ======
const map = L.map("map").setView([32.0, 35.0], 6); // Center roughly on Israel

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 18,
  attribution: "&copy; OpenStreetMap contributors"
}).addTo(map);

// ====== STORY PATH LAYER ======
const storyPathLayer = L.layerGroup().addTo(map);


// ====== INFO PANEL ELEMENT ======
const detailsContainer = document.getElementById("location-details");

// ====== ICON SET ======
const icons = {
  city: L.icon({
    iconUrl: "images/castle.png",
    iconSize: [28, 28],
    iconAnchor: [14, 28]
  }),
  mountain: L.icon({
    iconUrl: "images/mountain.png",
    iconSize: [28, 28],
    iconAnchor: [14, 28]
  }),
  desert: L.icon({
    iconUrl: "images/dunes.png",
    iconSize: [28, 28],
    iconAnchor: [14, 28]
  }),
  scroll: L.icon({
    iconUrl: "images/ancient-scroll.png",
    iconSize: [28, 28],
    iconAnchor: [14, 28]
  }),
  water: L.icon({
    iconUrl: "images/red-sea.png",
    iconSize: [28, 28],
    iconAnchor: [14, 28]
  })
};


// ====== HELPER: RENDER DETAILS IN SIDE PANEL ======
function showLocationDetails(location) {
  detailsContainer.innerHTML = "";

  const title = document.createElement("h3");
  title.textContent = location.name;

  const region = document.createElement("p");
  region.innerHTML = `<span class="detail-label">Region:</span> ${location.region}`;

  const desc = document.createElement("p");
  desc.innerHTML = `<span class="detail-label">Description:</span> ${location.description}`;

  const refs = document.createElement("p");
  refs.innerHTML = `<span class="detail-label">Key References:</span> ${location.references}`;

  const themesWrapper = document.createElement("div");
  themesWrapper.className = "tag-list";
  location.themes.forEach(theme => {
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = theme;
    themesWrapper.appendChild(tag);
  });

  detailsContainer.appendChild(title);
  detailsContainer.appendChild(region);
  detailsContainer.appendChild(desc);
  detailsContainer.appendChild(refs);
  detailsContainer.appendChild(themesWrapper);
}

// ====== ADD MARKERS ======
locations.forEach(loc => {
  const marker = L.marker([loc.lat, loc.lng], {
  icon: icons[loc.iconType] || icons.city
}).addTo(map);

  const popupContent = `
    <strong>${loc.name}</strong><br/>
    <em>${loc.region}</em><br/>
    ${loc.references}
  `;

  marker.bindPopup(popupContent);

  marker.on("click", () => {
    showLocationDetails(loc);
  });
});


// ====== REGION LABELS ======
const regions = [
  {
    name: "Judah",
    lat: 31.6,
    lng: 35.2
  },
  {
    name: "Israel",
    lat: 32.3,
    lng: 35.3
  },
  {
    name: "Philistia",
    lat: 31.7,
    lng: 34.9
  },
  {
    name: "Moab",
    lat: 31.3,
    lng: 35.7
  },
  {
    name: "Edom",
    lat: 30.7,
    lng: 35.4
  },
  {
    name: "Assyria",
    lat: 36.5,
    lng: 43.0
  },
  {
    name: "Babylonia",
    lat: 32.5,
    lng: 44.4
  },
  {
    name: "Egypt",
    lat: 30.8,
    lng: 31.0
  }
];

// Add region labels to the map
regions.forEach(region => {
  const label = L.divIcon({
    className: "region-label",
    html: `<div>${region.name}</div>`
  });

  L.marker([region.lat, region.lng], { icon: label, interactive: false }).addTo(map);
});

// ====== EXODUS ROUTE (Simplified) ======
const exodusRoute = [
  [31.00, 31.82,], // Rameses
  [30.20, 32.20,], // Succoth
  [29.95, 32.5,],   // Red Sea Crossing
  [28.54, 33.97,] //Mt Sinai
];


// Draw the Exodus path
L.polyline(exodusRoute, {
  color: "red",
  weight: 4,
  opacity: 0.8
}).addTo(storyPathLayer);

// ====== TOGGLE EXODUS ROUTE ======
document.getElementById("toggle-exodus").onclick = () => {
  if (map.hasLayer(storyPathLayer)) {
    map.removeLayer(storyPathLayer);
  } else {
    map.addLayer(storyPathLayer);
  }
};

// ====== ABRAHAM ROUTE LAYER ======
const abrahamRouteLayer = L.layerGroup().addTo(map);

// ====== ABRAHAM'S JOURNEY ======
const abrahamRoute = [
  [30.96, 46.10], // Ur
  [36.87, 39.03], // Haran
  [32.22, 35.29], // Shechem
  [31.93, 35.22], // Bethel
  [31.53, 35.10]  // Hebron
];

L.polyline(abrahamRoute, {
  color: "purple",
  weight: 4,
  opacity: 0.8
}).addTo(abrahamRouteLayer);

document.getElementById("toggle-abraham").onclick = () => {
  if (map.hasLayer(abrahamRouteLayer)) {
    map.removeLayer(abrahamRouteLayer);
  } else {
    map.addLayer(abrahamRouteLayer);
  }
};



