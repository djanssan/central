import { useEffect, useState } from 'react';

export default function DownloadImages() {
  const [status, setStatus] = useState<'idle' | 'downloading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const [images, setImages] = useState<string[]>([]);

  useEffect(() => {
    const downloadImages = async () => {
      setStatus('downloading');
      setMessage('Downloading images from Google Places...');

      try {
        const response = await fetch('/api/download-google-images', {
          method: 'POST',
        });

        const data = await response.json();

        if (response.ok) {
          setStatus('success');
          setMessage(`Successfully downloaded ${data.count} images`);
          setImages(data.images);
        } else {
          setStatus('error');
          setMessage(data.message || 'Error downloading images');
        }
      } catch (error) {
        setStatus('error');
        setMessage('Failed to download images');
        console.error(error);
      }
    };

    downloadImages();
  }, []);

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Google Places Image Downloader</h1>
      
      <div style={{ marginTop: '2rem' }}>
        <div style={{ 
          padding: '1rem', 
          borderRadius: '8px',
          backgroundColor: status === 'downloading' ? '#fef3c7' : status === 'success' ? '#d1fae5' : status === 'error' ? '#fee2e2' : '#f3f4f6'
        }}>
          <p><strong>Status:</strong> {status}</p>
          <p><strong>Message:</strong> {message}</p>
        </div>

        {images.length > 0 && (
          <div style={{ marginTop: '2rem' }}>
            <h2>Downloaded Images:</h2>
            <ul>
              {images.map((img, idx) => (
                <li key={idx}>{img}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
