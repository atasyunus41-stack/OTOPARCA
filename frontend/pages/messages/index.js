import { useState } from 'react';
import MessagePanel from '../../components/MessagePanel';

export default function Messages() {
  const [peerId, setPeerId] = useState('');
  return <div className="grid gap-3"><input placeholder="Enter peer user id" onChange={e => setPeerId(e.target.value)} className="border p-2"/><MessagePanel peerId={peerId} /></div>;
}
