import React, { useState } from 'react';
import { api } from '../api/client';

export function Upload() {
  const [idImage, setIdImage] = useState<File | null>(null);
  const [selfie, setSelfie] = useState<File | null>(null);
  const [message, setMessage] = useState('');

  async function upload(path: string, file: File | null) {
    if (!file) return setMessage('Select a file');
    const data = new FormData();
    data.append('file', file);
    try {
      await api.post(path, data, { headers: { 'Content-Type': 'multipart/form-data' } });
      setMessage('Uploaded');
    } catch (err: any) {
      setMessage(err.response?.data?.error || 'Upload failed');
    }
  }

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <h2>Upload</h2>
      <div>
        <input type="file" accept="image/*" onChange={e => setIdImage(e.target.files?.[0] || null)} />
        <button onClick={() => upload('/verification/upload-id', idImage)}>Upload ID</button>
      </div>
      <div>
        <input type="file" accept="image/*" onChange={e => setSelfie(e.target.files?.[0] || null)} />
        <button onClick={() => upload('/verification/upload-selfie', selfie)}>Upload Selfie</button>
      </div>
    </div>
  );
}
