import { useFirestore, useUser } from "reactfire";
import {
  collection,
  query,
  where,
  addDoc,
  deleteDoc,
  updateDoc,
  doc,
} from "firebase/firestore";

export const useTaskActions = () => {
  const { data: user } = useUser();
  const db = useFirestore();

  return {
    user,
    db,
    collection,
    query,
    where,
    addDoc,
    deleteDoc,
    updateDoc,
    doc,
  };
};
