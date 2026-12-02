import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';

// default marker icon doesn't load with vite, so set it here
L.Icon.Default.mergeOptions({ iconUrl, iconRetinaUrl, shadowUrl });

function MapView({ latitude, longitude, title, userPosition }) {
  const mapDiv = useRef(null);
  const mapRef = useRef(null);

  useEffect(() => {
    const map = L.map(mapDiv.current).setView([latitude, longitude], 13);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap',
    }).addTo(map);
    L.marker([latitude, longitude]).addTo(map).bindPopup(title).openPopup();
    mapRef.current = map;

    return () => map.remove();
  }, [latitude, longitude, title]);

  // marker for the user's current location
  useEffect(() => {
    if (userPosition && mapRef.current) {
      L.circleMarker(userPosition).addTo(mapRef.current).bindPopup('You are here');
    }
  }, [userPosition]);

  return <div ref={mapDiv} className="map"></div>;
}

export default MapView;
