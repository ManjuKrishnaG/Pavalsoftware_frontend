import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";


// 🔹 Custom DivIcon with red marker + ripple
const pulseRedIcon = new L.DivIcon({
  className: "pulse-marker",
  iconSize: [40, 60], // overall size
  html: `
    <div class="pulse-container">
      <img src="https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png" class="marker-icon" />
      <div class="pulse-wave"></div>
    </div>
  `,
});

const locations = [
  {
    lat: 11.045027,
    lng: 76.967688,
    label:
      "KTNL Kovai Tech Nidhi Limited , 53-2, Second Floor, 3rd Cross, MKP Colony Main St, Ganapathy, Coimbatore, Tamil Nadu 641006",
  },
  {
    lat: 11.0289329,
    lng: 76.9509135,
    label:
      "BNR Cogniitec pvt ltd , No.1274, First Floor, RSB Towers, Mettupalayam Road, SAHS College Post, Near Saibaba Temple, Coimbatore – 641043 ",
  },
];

const MultiMarkerMap = () => {
  return (
    <MapContainer
     center={[11.0168, 76.9558]}
      zoom={12}
      style={{ height: "500px", width: "100%", borderRadius: "12px" }}
      scrollWheelZoom={true}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; OpenStreetMap contributors'
      />
      {locations.map((loc, idx) => (
        <Marker
          key={idx}
          position={[loc.lat, loc.lng]}
          icon={pulseRedIcon}
          eventHandlers={{
            mouseover: (e) => e.target.openPopup(),
            mouseout: (e) => e.target.closePopup(),
          }}
        >
          <Popup>{loc.label}</Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default MultiMarkerMap;
