import map from "./basemap.js";
import { CircleMarker, Control, DomUtil } from "leaflet";

let places = [];
try {
  const response = await fetch("../travel_inventory.json");
  if (!response.ok) {
    throw new Error(`Response status: ${response.status}`);
  }

  places = await response.json();
} catch (error) {
  console.error(error.message);
}

console.log(places);

const colors = {
  Residence: "#885053",
  "1 Week": "#D5573B",
  "2+ Days": "#94C9A9",
  "1-2 Days": "#777DA7",
};

for (const place of places) {
  new CircleMarker([place.lat, place.long], {
    color: "white",
    weight: 0.5,
    fillOpacity: 0.8,
    fillColor: colors[place.Duration],
    radius: place.Duration === "Residence" ? 10 : 6,
  })
    .addTo(map)
    .bindTooltip(`<strong>${place.City}</strong><br>${place.Duration}`);
}

const legend = new Control({ position: "bottomleft" });

legend.onAdd = function (map) {
  var div = new DomUtil.create("div", "legend");
  div.innerHTML += "<h4>Legend</h4>";
  div.innerHTML += '<i style="background: #448D40"></i><span>Forest</span><br>';
  div.innerHTML += '<i style="background: #FFFFFF"></i><span>Ice</span><br>';

  return div;
};

legend.addTo(map);
