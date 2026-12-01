import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIconRetina from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import { MAP_TILE_URL } from './helpers';

const customerIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIconRetina,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  shadowSize: [41, 41]
});

function CustomerMap({ latitude, longitude }) {
  const containerRef = useRef(null);
  const [tileError, setTileError] = useState(false);

  useEffect(() => {
    setTileError(false);
    const map = L.map(containerRef.current).setView([latitude, longitude], 3);
    const tiles = L.tileLayer(MAP_TILE_URL, {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    });
    tiles.on('tileerror', () => setTileError(true));
    tiles.addTo(map);
    L.marker([latitude, longitude], {
      icon: customerIcon,
      alt: 'Customer location'
    }).addTo(map);

    return () => {
      tiles.off();
      map.remove();
    };
  }, [latitude, longitude]);

  return (
    <>
      {tileError && <p role="alert">Map tiles could not be loaded. Check your connection or try again later.</p>}
      <div
        ref={containerRef}
        aria-label="Customer location map"
        style={{ width: '100%', height: '400px', zIndex: 0 }}
      />
    </>
  );
}

export default CustomerMap;
