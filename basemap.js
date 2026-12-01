import { LeafletMap, TileLayer } from "leaflet";

const center = [43.65, -79.381];
const zoomLevel = 4;

const map = new LeafletMap("map").setView(center, zoomLevel);

new TileLayer(
  "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}",
  {
    maxZoom: 16,
    attribution: "Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ",
  },
).addTo(map);

export default map;
