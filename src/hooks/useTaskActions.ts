import { useFirestore, useFirestoreCollectionData, useUser } from "reactfire";
import {
  collection,
  query,
  where,
  addDoc,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
import type { Task } from "@/schemas/TaskSchema";

export const useTaskActions = () => {
  const { data: user } = useUser();

  if (!user) {
    throw new Error("User not found");
  }
  const db = useFirestore();

  console.log(user);

  const collectionRef = collection(db, "tasks");
  const collectionQuery = query(
    collectionRef,
    where("userId", "==", user?.uid)
  );

  const { status, data: tasks } = useFirestoreCollectionData(collectionQuery, {
    idField: "id",
    suspense: true,
  });

  // Create

  const createTask = async (task: { title: string; description?: string }) => {
    const newTask = {
      ...task,
      completed: false,
      userId: user!.uid,
    };

    return await addDoc(collectionRef, newTask);
  };

  // Delete

  const deleteTask = async (id: string) => {
    const taskRef = doc(db, "tasks", id);
    return await deleteDoc(taskRef);
  };

  // Toggle Task Completed

  const toggleTaskCompleted = async (id: string) => {
    const found = tasks.find((task) => task.id === id);

    if (!found) {
      throw new Error("Task not found");
    }
    const taskRef = doc(db, "tasks", id);

    return await updateDoc(taskRef, { completed: !found.completed });
  };

  return {
    tasks: tasks as Task[],
    isLoading: status === "loading",
    createTask,
    deleteTask,
    toggleTaskCompleted,
  };
};
