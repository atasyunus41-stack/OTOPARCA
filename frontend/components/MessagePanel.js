import { useEffect, useState } from 'react';
import useSocket from '../hooks/useSocket';
import api from '../services/api';

export default function MessagePanel({ peerId }) {
  const socket = useSocket();
  const [messages, setMessages] = useState([]);
  const [body, setBody] = useState('');

  useEffect(() => { if (peerId) api.get(`/messages/${peerId}`).then(r => setMessages(r.data)); }, [peerId]);
  useEffect(() => { socket.on('message:new', msg => setMessages(m => [...m, msg])); return () => socket.off('message:new'); }, [socket]);

  const send = async () => {
    const { data } = await api.post(`/messages/${peerId}`, { body });
    setMessages(m => [...m, data]);
    setBody('');
  };

  return <div className="bg-white rounded-xl p-3"><div className="h-80 overflow-y-auto">{messages.map(m => <p key={m._id}>{m.body}</p>)}</div><div className="flex gap-2"><input value={body} onChange={e => setBody(e.target.value)} className="border flex-1" /><button onClick={send}>Send</button></div></div>;
}
