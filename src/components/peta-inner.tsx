"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";

export type Titik = { id: string; nama: string; lat: number; lng: number; status: string; terisi: number; kapasitas: number };

const WARNA: Record<string, string> = { buka: "#1e9e57", penuh: "#f2c200", tutup: "#6b7683" };

// Pin SVG sendiri agar tidak butuh gambar marker bawaan Leaflet
const ikon = (status: string) =>
  L.divIcon({
    className: "",
    iconSize: [32, 40],
    iconAnchor: [16, 40],
    popupAnchor: [0, -34],
    html: `<svg width="32" height="40" viewBox="0 0 32 40"><path d="M16 1C8 1 2 7 2 15c0 11 14 24 14 24s14-13 14-24C30 7 24 1 16 1Z" fill="${WARNA[status] ?? WARNA.tutup}" stroke="#14213d" stroke-width="3"/><circle cx="16" cy="15" r="5.5" fill="#fff"/></svg>`,
  });

export default function PetaInner({ titik }: { titik: Titik[] }) {
  const bounds = titik.length > 1 ? L.latLngBounds(titik.map((t) => [t.lat, t.lng] as [number, number])) : undefined;
  return (
    <MapContainer
      className="h-full w-full"
      // react-leaflet: center+zoom mengalahkan bounds, jadi hanya dipakai untuk satu titik
      {...(bounds ? { bounds } : { center: titik[0] ? ([titik[0].lat, titik[0].lng] as [number, number]) : ([-7.43, 110.95] as [number, number]), zoom: 14 })}
      boundsOptions={{ padding: [40, 40], maxZoom: 13 }}
      scrollWheelZoom={false}
    >
      <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {titik.map((t) => (
        <Marker key={t.id} position={[t.lat, t.lng]} icon={ikon(t.status)}>
          <Popup>
            <strong>{t.nama}</strong>
            <br />
            Terisi {t.terisi} dari {t.kapasitas} · {t.status}
            <br />
            <a href={`/posko/${t.id}`}>Lihat detail</a>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
