import { db } from './firebaseClient';
import { doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore';
import { Room } from './types';

export const roomRef = (code: string) => doc(db, "rooms", code);

export async function getRoom(code: string): Promise<Room | null> {
  const snap = await getDoc(roomRef(code));
  return snap.exists() ? (snap.data() as Room) : null;
}

export async function saveRoom(room: Room) {
  await setDoc(roomRef(room.code), room, { merge: true });
}

export function subscribeRoom(code: string, cb: (room: Room | null)=>void) {
  return onSnapshot(roomRef(code), snap => {
    cb(snap.exists() ? (snap.data() as Room) : null);
  });
}