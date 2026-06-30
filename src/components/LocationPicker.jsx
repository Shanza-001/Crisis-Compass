import { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import { Search, X, Check, Loader2 } from 'lucide-react';
import L from 'leaflet';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

function ClickHandler({ onPick }) {
  useMapEvents({
    click(e) {
      onPick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

export default function LocationPicker({ initialCenter = [30.18, 67.02], onConfirm, onClose }) {
  const [position, setPosition] = useState(null);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [placeName, setPlaceName] = useState('');
  const mapRef = useRef(null);
  const debounceRef = useRef(null);

  async function handlePick(lat, lng) {
    setPosition([lat, lng]);
    setPlaceName('Locating address...');
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`);
      const data = await res.json();
      setPlaceName(data.display_name || `${lat.toFixed(4)}, ${lng.toFixed(4)}`);
    } catch {
      setPlaceName(`${lat.toFixed(4)}, ${lng.toFixed(4)}`);
    }
  }

  function handleSearchChange(value) {
    setQuery(value);
    clearTimeout(debounceRef.current);
    if (value.trim().length < 3) {
      setResults([]);
      return;
    }
    debounceRef.current = setTimeout(async () => {
      setSearching(true);
      try {
        const res = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(value)}&format=json&limit=5`);
        const data = await res.json();
        setResults(data);
      } catch {
        setResults([]);
      }
      setSearching(false);
    }, 500);
  }

  function selectResult(r) {
    const lat = parseFloat(r.lat);
    const lng = parseFloat(r.lon);
    setPosition([lat, lng]);
    setPlaceName(r.display_name);
    setResults([]);
    setQuery('');
    if (mapRef.current) {
      mapRef.current.flyTo([lat, lng], 15);
    }
  }

  function useMyLocation() {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        handlePick(latitude, longitude);
        if (mapRef.current) mapRef.current.flyTo([latitude, longitude], 15);
      },
      () => {}
    );
  }

  return (
    <div className="fixed inset-0 z-[1000] flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm p-0 sm:p-4">
      <div className="bg-crisis-card border border-crisis-border w-full sm:max-w-lg sm:rounded-2xl rounded-t-2xl overflow-hidden max-h-[90vh] flex flex-col">

        <div className="p-4 border-b border-crisis-border flex items-center justify-between">
          <h3 className="font-display font-semibold text-white">Pin your location</h3>
          <button onClick={onClose} className="text-crisis-mute hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-4 border-b border-crisis-border relative">
          <div className="flex items-center gap-2 bg-crisis-dark border border-crisis-border rounded-xl px-3">
            <Search size={16} className="text-crisis-mute shrink-0" />
            <input
              type="text"
              value={query}
              onChange={e => handleSearchChange(e.target.value)}
              placeholder="Search a place, area, or landmark"
              className="flex-1 bg-transparent py-2.5 text-sm text-white outline-none placeholder-crisis-mute"
            />
            {searching && <Loader2 size={14} className="animate-spin text-crisis-mute" />}
          </div>

          {results.length > 0 && (
            <div className="absolute left-4 right-4 top-full mt-1 bg-crisis-card2 border border-crisis-border rounded-xl overflow-hidden z-10 shadow-2xl">
              {results.map((r, i) => (
                <button
                  key={i}
                  onClick={() => selectResult(r)}
                  className="w-full text-left px-3 py-2.5 text-xs text-slate-300 hover:bg-crisis-border transition-colors border-b border-crisis-border last:border-0"
                >
                  {r.display_name}
                </button>
              ))}
            </div>
          )}

          <button
            onClick={useMyLocation}
            className="mt-2 text-xs font-mono text-crisis-blue hover:text-blue-300 transition-colors"
          >
            ↳ Use my current GPS location
          </button>
        </div>

        <div style={{ height: '320px' }} className="relative">
          <MapContainer
            center={initialCenter}
            zoom={12}
            style={{ height: '100%', width: '100%' }}
            whenCreated={(map) => { mapRef.current = map; }}
          >
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              attribution='&copy; OpenStreetMap &copy; CARTO'
            />
            <ClickHandler onPick={handlePick} />
            {position && <Marker position={position} />}
          </MapContainer>
          <div className="absolute bottom-2 left-2 glass border border-crisis-border rounded-lg px-2.5 py-1 text-[11px] font-mono text-crisis-mute">
            Tap anywhere to drop a pin
          </div>
        </div>

        {position && (
          <div className="p-4 border-t border-crisis-border">
            <p className="text-xs text-crisis-mute mb-3 line-clamp-2">{placeName}</p>
            <button
              onClick={() => onConfirm({ lat: position[0], lng: position[1], name: placeName })}
              className="w-full bg-crisis-red hover:bg-red-600 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
            >
              <Check size={18} /> Confirm this location
            </button>
          </div>
        )}
      </div>
    </div>
  );
}