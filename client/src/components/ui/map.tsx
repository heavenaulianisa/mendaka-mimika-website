import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    google: any;
    initMap: () => void;
  }
}

interface GoogleMapProps {
  className?: string;
  height?: string;
  apiKey?: string;
  center?: { lat: number; lng: number };
  zoom?: number;
  markers?: Array<{
    position: { lat: number; lng: number };
    title?: string;
  }>;
}

export function GoogleMap({
  className = '',
  height = '400px',
  apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '',
  center = { lat: -3.6917, lng: 137.1538 },
  zoom = 12,
  markers = []
}: GoogleMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);

  useEffect(() => {
    // Function to initialize the map
    window.initMap = () => {
      if (mapRef.current && !mapInstanceRef.current) {
        mapInstanceRef.current = new window.google.maps.Map(mapRef.current, {
          center,
          zoom,
          mapTypeId: 'terrain'
        });

        // Add markers
        markers.forEach(marker => {
          new window.google.maps.Marker({
            position: marker.position,
            map: mapInstanceRef.current,
            title: marker.title
          });
        });
      }
    };

    // Check if Google Maps API is already loaded
    if (window.google && window.google.maps) {
      window.initMap();
    } else {
      // Load Google Maps API
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&callback=initMap`;
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);

      return () => {
        document.head.removeChild(script);
      };
    }
  }, [apiKey, center, zoom, markers]);

  return (
    <div 
      ref={mapRef} 
      className={`rounded-lg shadow-lg ${className}`} 
      style={{ height, width: '100%' }}
      aria-label="Google Map showing Kampung Atuka location"
    >
      {/* Map placeholder until the API loads */}
      <div className="h-full w-full flex items-center justify-center bg-secondary bg-opacity-20">
        <div className="text-center p-6">
          <div className="text-5xl text-secondary mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
            </svg>
          </div>
          <h4 className="font-heading font-bold text-lg mb-2">Loading Map...</h4>
          <p className="text-sm mb-4">Peta interaktif akan ditampilkan di sini.</p>
          <p className="text-xs">Koordinat: -3.6917° S, 137.1538° E</p>
        </div>
      </div>
    </div>
  );
}
