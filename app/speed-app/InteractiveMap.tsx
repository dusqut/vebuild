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
  serverLocation?: {
    lat: number;
    lng: number;
    city: string;
    country: string;
  };
}

const InteractiveMap: React.FC<InteractiveMapProps> = ({ 
  userLocation, 
  serverLocation 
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

      const serverIcon = L.icon({
        iconUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3QgeD0iMiIgeT0iNCIgd2lkdGg9IjIwIiBoZWlnaHQ9IjQiIHJ4PSIyIiBmaWxsPSIjRUY0NDQ0Ii8+CjxyZWN0IHg9IjIiIHk9IjEwIiB3aWR0aD0iMjAiIGhlaWdodD0iNCIgcng9IjIiIGZpbGw9IiNFRjQ0NDQiLz4KPHJlY3QgeD0iMiIgeT0iMTYiIHdpZHRoPSIyMCIgaGVpZ2h0PSI0IiByeD0iMiIgZmlsbD0iI0VGNDQzNCIvPgo8L3N2Zz4=',
        iconSize: [24, 24],
        iconAnchor: [12, 12],
        popupAnchor: [0, -12],
      });

      setLeafletIcons({ userIcon, serverIcon });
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
    );  }
  // Calculate center point based on available locations
  const defaultCenter: LatLngExpression = (() => {
    if (userLocation && serverLocation) {
      // Calculate midpoint between user and server locations
      const midLat = (userLocation.lat + serverLocation.lat) / 2;
      const midLng = (userLocation.lng + serverLocation.lng) / 2;
      return [midLat, midLng];
    } else if (userLocation) {
      return [userLocation.lat, userLocation.lng];
    } else if (serverLocation) {
      // If we have server location but no user location, center on server
      return [serverLocation.lat, serverLocation.lng];
    } else {
      // Default to Mumbai, India (more central global location)
      return [19.0760, 72.8777];
    }
  })();  // Improved zoom levels for better location display
  const defaultZoom = (() => {
    if (userLocation && serverLocation && 
        (userLocation.lat !== serverLocation.lat || userLocation.lng !== serverLocation.lng)) {
      // Both locations available and different - show both
      return 10;
    } else if (userLocation || serverLocation) {
      // Single location available - zoom in more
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
        />
          {userLocation && (
          <Marker position={[userLocation.lat, userLocation.lng]} icon={leafletIcons.userIcon}>
            <Popup>
              <div className="text-center">
                <strong>Test Location</strong><br/>
                {userLocation.city}, {userLocation.country}
              </div>
            </Popup>
          </Marker>
        )}
        
        {serverLocation && serverLocation.lat !== userLocation?.lat && (
          <Marker position={[serverLocation.lat, serverLocation.lng]} icon={leafletIcons.serverIcon}>
            <Popup>
              <div className="text-center">
                <strong>Test Server</strong><br/>
                {serverLocation.city}, {serverLocation.country}
              </div>
            </Popup>
          </Marker>
        )}
      </MapContainer>
    </div>
  );
};

export default InteractiveMap;
