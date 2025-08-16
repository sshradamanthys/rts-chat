import {
  collection,
  doc,
  updateDoc,
  query,
  orderBy,
  serverTimestamp,
  addDoc,
  Timestamp,
} from "firebase/firestore";
import type { Message, LastMessage } from "@/schemas/RoomSchema";
import { useFirestore, useFirestoreCollectionData, useUser } from "reactfire";

export const useMessagesActions = (roomId: string) => {
  const db = useFirestore();
  const { data: user } = useUser();

  if (!user) {
    throw new Error("User not found");
  }
  const messagesRef = collection(db, `rooms`, roomId, "messages");

  const messagesQuery = query(messagesRef, orderBy("timestamp", "asc"));

  const { data: messages } = useFirestoreCollectionData(messagesQuery, {
    idField: "id",
    suspense: true,
  });

  const sendMessage = async (text: string) => {
    if (!text.trim()) {
      throw new Error("Message is empty");
    }

    const timestamp = serverTimestamp() as Timestamp;

    // create message, update room last message
    const messageData: Omit<Message, "id"> = {
      senderId: user.uid,
      text,
      timestamp,
    };

    const roomRef = doc(db, "rooms", roomId);

    const lastMessage: LastMessage = {
      senderId: user.uid,
      text,
      timestamp,
    };

    await Promise.all([
      addDoc(messagesRef, messageData),
      updateDoc(roomRef, { lastMessage }),
    ]);
  };

  return { messages: messages as Message[], sendMessage };
};
