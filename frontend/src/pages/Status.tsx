import React, { useEffect, useState } from 'react';
import { api } from '../api/client';

export function Status() {
  const [status, setStatus] = useState('');
  useEffect(() => {
    api.get('/verification/status').then(r => setStatus(r.data.status)).catch(() => setStatus('error'));
  }, []);
  return (
    <div>
      <h2>Status</h2>
      <div>{status}</div>
    </div>
  );
}
