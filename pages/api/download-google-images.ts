import fs from 'fs';
import https from 'https';
import type { NextApiRequest, NextApiResponse } from 'next';
import path from 'path';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const placeId = process.env.NEXT_PUBLIC_PLACEID;
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!placeId) {
    return res.status(400).json({ message: 'NEXT_PUBLIC_PLACEID not configured' });
  }

  if (!apiKey) {
    return res.status(400).json({ message: 'GOOGLE_PLACES_API_KEY not configured' });
  }

  try {
    // Fetch place details with photos
    const placeDetailsUrl = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=photos&key=${apiKey}`;
    
    const placeDetails = await fetch(placeDetailsUrl);
    const placeData = await placeDetails.json();

    if (!placeData.result?.photos || placeData.result.photos.length === 0) {
      return res.status(404).json({ message: 'No photos found for this place' });
    }

    const photos = placeData.result.photos;
    const downloadedImages = [];

    // Create directory if it doesn't exist
    const outputDir = path.join(process.cwd(), 'public', 'img', '_google');
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    // Download each photo
    for (let i = 0; i < photos.length; i++) {
      const photo = photos[i];
      const photoReference = photo.photo_reference;
      
      // Get photo URL (max width 1600)
      const photoUrl = `https://maps.googleapis.com/maps/api/place/photo?maxwidth=1600&photo_reference=${photoReference}&key=${apiKey}`;
      
      const fileName = `google-place-${i + 1}.jpg`;
      const filePath = path.join(outputDir, fileName);

      await downloadImage(photoUrl, filePath);
      downloadedImages.push(fileName);
    }

    return res.status(200).json({ 
      message: 'Images downloaded successfully',
      count: downloadedImages.length,
      images: downloadedImages
    });

  } catch (error) {
    console.error('Error downloading images:', error);
    return res.status(500).json({ 
      message: 'Error downloading images',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}

function downloadImage(url: string, filepath: string): Promise<void> {
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      if (response.statusCode === 302 || response.statusCode === 301) {
        // Follow redirect
        const redirectUrl = response.headers.location;
        if (redirectUrl) {
          https.get(redirectUrl, (redirectResponse) => {
            const fileStream = fs.createWriteStream(filepath);
            redirectResponse.pipe(fileStream);
            fileStream.on('finish', () => {
              fileStream.close();
              resolve();
            });
            fileStream.on('error', reject);
          }).on('error', reject);
        } else {
          reject(new Error('Redirect without location'));
        }
      } else {
        const fileStream = fs.createWriteStream(filepath);
        response.pipe(fileStream);
        fileStream.on('finish', () => {
          fileStream.close();
          resolve();
        });
        fileStream.on('error', reject);
      }
    }).on('error', reject);
  });
}
