import { useEffect } from 'react';
import { MapContainer, TileLayer, FeatureGroup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet-draw/dist/leaflet.draw.css';
import 'leaflet-draw';

function DrawControl({ onCreated }) {
  const map = useMap();

  useEffect(() => {
    if (!map) return;

    const drawnItems = new L.FeatureGroup();
    map.addLayer(drawnItems);

    const drawControl = new L.Control.Draw({
      edit: {
        featureGroup: drawnItems,
        edit: false,
        remove: true
      },
      draw: {
        rectangle: true,
        polygon: true,
        circle: false,
        polyline: false,
        marker: false,
        circlemarker: false
      }
    });

    map.addControl(drawControl);

    const handleCreated = (e) => {
      const layer = e.layer;
      drawnItems.clearLayers();
      drawnItems.addLayer(layer);
      const geoJson = layer.toGeoJSON();
      onCreated(geoJson);
    };

    map.on(L.Draw.Event.CREATED, handleCreated);

    return () => {
      map.off(L.Draw.Event.CREATED, handleCreated);
      map.removeControl(drawControl);
      map.removeLayer(drawnItems);
    };
  }, [map, onCreated]);

  return null;
}

export default function FarmMapDrawer({ onBoundaryDraw }) {
  return (
    <div className="map-drawer">
      <MapContainer center={[-1.9536, 29.8739]} zoom={13} style={{ height: '400px' }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap contributors'
        />
        <FeatureGroup>
          <DrawControl onCreated={onBoundaryDraw} />
        </FeatureGroup>
      </MapContainer>
    </div>
  );
}
