import { useEffect, useState } from 'react';
import { subscribeRoom, saveRoom } from './roomManager';
import { getRandomWord } from './wordList';
import { Room, Player } from './types';

export default function GameRoom({ roomCode, playerName }: { roomCode: string, playerName: string }) {
  const [room, setRoom] = useState<Room|null>(null);
  const [playerId] = useState(() => crypto.randomUUID());

  useEffect(() => {
    const unsub = subscribeRoom(roomCode, setRoom);
    return unsub;
  }, []);

  useEffect(() => {
    if (!room) return;
    const exists = room.players.find(p => p.id === playerId);
    if (!exists) {
      const newPlayers = [...room.players, { id: playerId, name: playerName, isImpostor: false, lastSeen: Date.now() }];
      saveRoom({ ...room, players: newPlayers });
    }
  }, [room]);

  const start = () => {
    if (!room) return;
    const impostorIndex = Math.floor(Math.random() * room.players.length);
    const newPlayers = room.players.map((p,i)=>({ ...p, isImpostor: i === impostorIndex }));
    saveRoom({ ...room, players: newPlayers, word: getRandomWord(), isStarted: true });
  };

  if (!room) return <p>Carregando sala...</p>;

  const me = room.players.find(p=>p.id===playerId);
  const isImpostor = me?.isImpostor;

  return (
    <div>
      <h2>Sala {roomCode}</h2>
      {!room.isStarted && <button onClick={start}>Iniciar</button>}
      {room.isStarted && (
        <div>
          {isImpostor ? <h3>Você é o impostor!</h3> : <h3>Palavra: {room.word}</h3>}
        </div>
      )}
      <h3>Jogadores</h3>
      <ul>
        {room.players.map(p => <li key={p.id}>{p.name}{p.id===playerId && " (você)"}</li>)}
      </ul>
    </div>
  );
}