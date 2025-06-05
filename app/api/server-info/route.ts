import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    // Get client IP and user agent for better server selection
    const forwarded = request.headers.get('x-forwarded-for');
    const clientIP = forwarded ? forwarded.split(',')[0] : request.headers.get('x-real-ip') || '127.0.0.1';
    const userAgent = request.headers.get('user-agent') || '';
    
    // Determine optimal server location based on deployment and client
    let serverLocation = {
      city: 'San Francisco',
      country: 'United States',
      region: 'California',
      coordinates: { lat: 37.7749, lng: -122.4194 },
      provider: 'Vercel Edge Network',
      datacenter: 'SFO1'
    };
    
    // In production, you could use geolocation services or CDN edge location detection
    // For now, we'll simulate multiple server locations based on request patterns
    const edgeLocations = [
      {
        city: 'San Francisco',
        country: 'United States', 
        region: 'California',
        coordinates: { lat: 37.7749, lng: -122.4194 },
        provider: 'Vercel Edge Network',
        datacenter: 'SFO1'
      },
      {
        city: 'New York',
        country: 'United States',
        region: 'New York', 
        coordinates: { lat: 40.7128, lng: -74.0060 },
        provider: 'Vercel Edge Network',
        datacenter: 'NYC1'
      },
      {
        city: 'London',
        country: 'United Kingdom',
        region: 'England',
        coordinates: { lat: 51.5074, lng: -0.1278 },
        provider: 'Vercel Edge Network', 
        datacenter: 'LHR1'
      },
      {
        city: 'Frankfurt',
        country: 'Germany',
        region: 'Hesse',
        coordinates: { lat: 50.1109, lng: 8.6821 },
        provider: 'Vercel Edge Network',
        datacenter: 'FRA1'
      },
      {
        city: 'Singapore',
        country: 'Singapore',
        region: 'Singapore',
        coordinates: { lat: 1.3521, lng: 103.8198 },
        provider: 'Vercel Edge Network',
        datacenter: 'SIN1'
      }
    ];
    
    // Simple geo-routing based on headers (in production, use proper geolocation)
    const acceptLanguage = request.headers.get('accept-language') || '';
    if (acceptLanguage.includes('de') || acceptLanguage.includes('fr')) {
      serverLocation = edgeLocations[3]; // Frankfurt
    } else if (acceptLanguage.includes('en-GB')) {
      serverLocation = edgeLocations[2]; // London
    } else if (acceptLanguage.includes('zh') || acceptLanguage.includes('ja')) {
      serverLocation = edgeLocations[4]; // Singapore
    } else if (clientIP.startsWith('10.') || process.env.NODE_ENV === 'development') {
      serverLocation = edgeLocations[0]; // Default to SF for development
    }
    
    // Return enhanced server information similar to Cloudflare's format
    return NextResponse.json({
      server: 'VeBuild Speed Test Server',
      location: `${serverLocation.city}, ${serverLocation.country}`,
      city: serverLocation.city,
      country: serverLocation.country,
      region: serverLocation.region,
      coordinates: serverLocation.coordinates,
      provider: serverLocation.provider,
      datacenter: serverLocation.datacenter,
      network: 'Global CDN',
      timestamp: Date.now(),
      status: 'online',
      version: '1.0.0',
      clientIP: clientIP.replace(/:\d+$/, ''), // Remove port if present
      asn: 'AS13335', // Simulated ASN
      colo: serverLocation.datacenter
    }, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0'
      }
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Server info unavailable' },
      { status: 500 }
    );
  }
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}
