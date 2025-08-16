import { useFirestore, useUser, useFirestoreCollectionData } from "reactfire";
import { collection, query, where } from "firebase/firestore";
import type { Room } from "@/schemas/RoomSchema";

export const useRoomActions = () => {
  const db = useFirestore();
  const { data: user } = useUser();

  const roomsRef = collection(db, "rooms");

  const roomsQuery = query(
    roomsRef,
    where("participants", "array-contains", user?.uid)
  );

  const { data: rooms } = useFirestoreCollectionData(roomsQuery, {
    idField: "id",
    suspense: true,
  });
  return { rooms: rooms as Room[] };
};
