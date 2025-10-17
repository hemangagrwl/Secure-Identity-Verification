import React, { useEffect, useState } from 'react';
import { api } from '../api/client';

export function Admin() {
  const [items, setItems] = useState<any[]>([]);
  useEffect(() => {
    api.get('/admin/pending').then(r => setItems(r.data.items)).catch(() => setItems([]));
  }, []);

  async function act(id: string, action: 'approve' | 'reject') {
    await api.post(`/admin/${action}/${id}`);
    setItems(prev => prev.filter(x => x.id !== id));
  }

  return (
    <div>
      <h2>Admin</h2>
      {items.map(item => (
        <div key={item.id} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span>{item.userEmail}</span>
          <span style={{ marginLeft: 'auto' }}>{item.id}</span>
          <button onClick={() => act(item.id, 'approve')}>Approve</button>
          <button onClick={() => act(item.id, 'reject')}>Reject</button>
        </div>
      ))}
    </div>
  );
}
