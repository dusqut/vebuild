import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    // Handle upload speed test
    const formData = await request.formData();
    const file = formData.get('file') as File;
    
    if (!file) {
      return NextResponse.json(
        { error: 'No file uploaded' },
        { status: 400 }
      );
    }

    // Read the file data (simulating upload processing)
    const buffer = await file.arrayBuffer();
    const sizeInBytes = buffer.byteLength;
    const sizeInMB = sizeInBytes / (1024 * 1024);

    // Simulate processing time based on file size
    const processingTime = Math.min(100, sizeInMB * 10);
    await new Promise(resolve => setTimeout(resolve, processingTime));

    return NextResponse.json({
      success: true,
      size: sizeInBytes,
      sizeInMB: sizeInMB.toFixed(2),
      timestamp: Date.now(),
      message: 'Upload test completed successfully'
    }, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0'
      }
    });

  } catch (error) {
    console.error('Upload test error:', error);
    return NextResponse.json(
      { error: 'Upload test failed' },
      { status: 500 }
    );
  }
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}
