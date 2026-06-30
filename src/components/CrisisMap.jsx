import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import { CRISIS_TYPES } from '../data/mockData';

const STATUS_COLOR = {
  urgent: '#FF3B30',
  responding: '#3B9EFF',
  pending: '#FFC53D',
  resolved: '#34D399',
};

export default function CrisisMap({ reports, height = '420px', center = [30.18, 67.02], zoom = 11 }) {
  return (
    <div style={{ height, width: '100%' }} className="rounded-2xl overflow-hidden border border-crisis-border relative z-0">
      <MapContainer center={center} zoom={zoom} style={{ height: '100%', width: '100%' }} zoomControl={true}>
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; OpenStreetMap &copy; CARTO'
        />
        {reports.map(r => {
          const type = CRISIS_TYPES.find(c => c.id === r.type);
          const color = STATUS_COLOR[r.status] || '#5A6478';
          return (
            <CircleMarker
              key={r.id}
              center={[r.lat, r.lng]}
              radius={r.status === 'urgent' ? 10 : 7}
              pathOptions={{
                color,
                fillColor: color,
                fillOpacity: 0.5,
                weight: 2,
              }}
            >
              <Popup>
                <div style={{ fontFamily: 'Inter, sans-serif', minWidth: '160px' }}>
                  <div style={{ fontSize: '13px', fontWeight: 600, marginBottom: '4px' }}>
                    {type?.icon} {type?.label}
                  </div>
                  <div style={{ fontSize: '12px', color: '#8A93A8', marginBottom: '2px' }}>{r.location}</div>
                  <div style={{ fontSize: '11px', color: color, fontWeight: 600, textTransform: 'uppercase' }}>
                    {r.status} · {r.people} people
                  </div>
                </div>
              </Popup>
            </CircleMarker>
          );
        })}
      </MapContainer>
    </div>
  );
}