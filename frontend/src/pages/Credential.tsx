import React, { useEffect, useRef, useState } from 'react';
import { api } from '../api/client';
import QRCode from 'qrcode';

export function Credential() {
  const [jwt, setJwt] = useState('');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    api.post('/credentials/issue').then(r => setJwt(r.data.vcJwt)).catch(() => setJwt(''));
  }, []);

  async function verify() {
    if (!jwt) return;
    const r = await api.post('/credentials/verify', { vcJwt: jwt });
    alert(r.data.valid ? 'Valid credential' : 'Invalid credential');
  }

  useEffect(() => {
    if (jwt && canvasRef.current) {
      QRCode.toCanvas(canvasRef.current, jwt, { width: 240 });
    }
  }, [jwt]);

  return (
    <div>
      <h2>Credential</h2>
      <canvas ref={canvasRef} />
      {jwt && (
        <details>
          <summary>Show JWT</summary>
          <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{jwt}</pre>
        </details>
      )}
      <div style={{ marginTop: 12 }}>
        <button onClick={verify} disabled={!jwt}>Verify Locally</button>
      </div>
    </div>
  );
}
