"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const pinIcon = L.divIcon({
  className: "",
  html: `<div style="
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background: #8B6F4E;
    border: 3px solid #F7F5F1;
    box-shadow: 0 2px 6px rgba(11,37,69,0.4);
  "></div>`,
  iconSize: [30, 30],
  iconAnchor: [15, 15],
  popupAnchor: [0, -12],
});

interface MapProps {
  lat: number;
  lng: number;
  label: string;
  className?: string;
  zoom?: number;
}

export function Map({ lat, lng, label, className = "", zoom = 14 }: MapProps) {
  return (
    <div className={`overflow-hidden rounded-lg ${className}`}>
      <MapContainer
        center={[lat, lng]}
        zoom={zoom}
        scrollWheelZoom={false}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[lat, lng]} icon={pinIcon}>
          <Popup>{label}</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
