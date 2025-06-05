'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { LatLngExpression } from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Dynamically import the map components to avoid SSR issues
const MapContainer = dynamic(
  () => import('react-leaflet').then((mod) => mod.MapContainer),
  { ssr: false }
);

const TileLayer = dynamic(
  () => import('react-leaflet').then((mod) => mod.TileLayer),
  { ssr: false }
);

const Marker = dynamic(
  () => import('react-leaflet').then((mod) => mod.Marker),
  { ssr: false }
);

const Popup = dynamic(
  () => import('react-leaflet').then((mod) => mod.Popup),
  { ssr: false }
);

interface InteractiveMapProps {
  userLocation?: {
    lat: number;
    lng: number;
    city: string;
    country: string;
  };
}

const InteractiveMap: React.FC<InteractiveMapProps> = ({ 
  userLocation 
}) => {
  const [isClient, setIsClient] = useState(false);
  const [leafletIcons, setLeafletIcons] = useState<any>(null);

  useEffect(() => {
    setIsClient(true);
      // Fix for default markers in react-leaflet
    const setupLeafletIcons = async () => {
      const L = await import('leaflet');
      
      // Create custom icons
      const userIcon = L.icon({
        iconUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iMTAiIGZpbGw9IiMzQjgyRjYiLz4KPGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iNCIgZmlsbD0id2hpdGUiLz4KPC9zdmc+',
        iconSize: [24, 24],
        iconAnchor: [12, 12],
        popupAnchor: [0, -12],
      });

      setLeafletIcons({ userIcon });
    };

    if (isClient) {
      setupLeafletIcons();
    }
  }, [isClient]);
  if (!isClient || !leafletIcons) {
    return (
      <div className="w-full h-64 bg-gray-800/50 rounded-lg flex items-center justify-center">
        <div className="text-gray-400">Loading map...</div>
      </div>
    );
  }// Calculate center point based on user location only
  const defaultCenter: LatLngExpression = (() => {
    if (userLocation) {
      return [userLocation.lat, userLocation.lng];
    } else {
      // Default to Mumbai, India (more central global location)
      return [19.0760, 72.8777];
    }
  })();  
  
  // Improved zoom levels for better location display
  const defaultZoom = (() => {
    if (userLocation) {
      // User location available - zoom in more
      return 13;
    } else {
      // No specific location - world view
      return 4;
    }
  })();

  return (
    <div className="w-full h-64 rounded-lg overflow-hidden border border-gray-700">
      <MapContainer
        center={defaultCenter}
        zoom={defaultZoom}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />        {userLocation && (
          <Marker position={[userLocation.lat, userLocation.lng]} icon={leafletIcons.userIcon}>
            <Popup>
              <div className="text-center">
                <strong>Test Location</strong><br/>
                {userLocation.city}, {userLocation.country}
              </div>
            </Popup>
          </Marker>
        )}
      </MapContainer>
    </div>
  );
};

export default InteractiveMap;
