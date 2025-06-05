import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const sizeParam = searchParams.get('size');
    const bytesParam = searchParams.get('bytes');
    
    // Determine file size - either from 'size' (MB) or 'bytes' parameters
    let sizeInBytes: number;
    
    if (bytesParam) {
      sizeInBytes = parseInt(bytesParam);
    } else if (sizeParam) {
      const sizeInMB = parseFloat(sizeParam);
      sizeInBytes = sizeInMB * 1024 * 1024;
    } else {
      // Default to 1MB if no size specified
      sizeInBytes = 1024 * 1024;
    }

    // Limit maximum file size to 100MB for safety
    sizeInBytes = Math.min(sizeInBytes, 100 * 1024 * 1024);

    // Generate random data for download test
    const chunkSize = 64 * 1024; // 64KB chunks
    const totalChunks = Math.ceil(sizeInBytes / chunkSize);
    
    // Create a readable stream
    const stream = new ReadableStream({
      start(controller) {
        let bytesGenerated = 0;
        let chunkIndex = 0;

        const generateChunk = () => {
          if (chunkIndex >= totalChunks) {
            controller.close();
            return;
          }

          const remainingBytes = sizeInBytes - bytesGenerated;
          const currentChunkSize = Math.min(chunkSize, remainingBytes);
          
          // Generate random data
          const chunk = new Uint8Array(currentChunkSize);
          for (let i = 0; i < currentChunkSize; i++) {
            chunk[i] = Math.floor(Math.random() * 256);
          }

          controller.enqueue(chunk);
          bytesGenerated += currentChunkSize;
          chunkIndex++;

          // Schedule next chunk generation
          setTimeout(generateChunk, 0);
        };

        generateChunk();
      }
    });

    return new NextResponse(stream, {
      status: 200,
      headers: {
        'Content-Type': 'application/octet-stream',
        'Content-Length': sizeInBytes.toString(),
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0',
        'X-Test-File-Size': sizeInBytes.toString()
      }
    });

  } catch (error) {
    console.error('Download test error:', error);
    return NextResponse.json(
      { error: 'Download test failed' },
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
