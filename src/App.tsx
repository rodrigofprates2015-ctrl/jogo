import { useState } from 'react';
import GameRoom from './GameRoom';

export default function App() {
  const [roomCode, setRoomCode] = useState('');
  const [name, setName] = useState('');
  const [joined, setJoined] = useState(false);

  const join = () => {
    if (roomCode && name) setJoined(true);
  };

  if (joined) return <GameRoom roomCode={roomCode} playerName={name} />;

  return (
    <div>
      <h1>Impostor Word Game</h1>
      <input placeholder="Seu nome" value={name} onChange={e=>setName(e.target.value)}/>
      <input placeholder="Código da sala" value={roomCode} onChange={e=>setRoomCode(e.target.value)}/>
      <button onClick={join}>Entrar</button>
    </div>
  );
}