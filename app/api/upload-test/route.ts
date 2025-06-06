import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const startTime = Date.now();
  try {
    // Handle upload speed test with improved accuracy
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const testId = request.headers.get('X-Test-ID') || 'unknown';
    
    if (!file) {
      return NextResponse.json(
        { error: 'No file uploaded' },
        { status: 400 }
      );
    }

    // Read the file data completely to ensure the full upload is processed
    const buffer = await file.arrayBuffer();
    const sizeInBytes = buffer.byteLength;
    const sizeInMB = sizeInBytes / (1024 * 1024);
    
    // For very small files, add a small delay to ensure timing accuracy
    // This better simulates real server behavior
    if (sizeInMB < 1) {
      await new Promise(resolve => setTimeout(resolve, 50));
    }    const endTime = Date.now();
    const serverProcessingTime = endTime - startTime;
    
    return NextResponse.json({
      success: true,
      size: sizeInBytes,
      sizeInMB: sizeInMB.toFixed(2),
      timestamp: endTime,
      startTime: startTime,
      processingTimeMs: serverProcessingTime,
      message: 'Upload test completed successfully'
    }, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, X-Test-ID',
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
