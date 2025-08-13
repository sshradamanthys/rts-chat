import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "../ui/card";
import { Button } from "../ui/button";
import type { Task } from "@/schemas/TaskSchema";
import { useTransition } from "react";
import { useTaskActions } from "@/hooks/useTaskActions";
import { toast } from "sonner";

interface Props {
  key: string;
  task: Task;
}
export const ItemTask = ({ key, task }: Props) => {
  const [isPending, startTransition] = useTransition();
  const { deleteTask, toggleTaskCompleted } = useTaskActions();

  const handleDeleteTask = async () => {
    startTransition(async () => {
      try {
        await deleteTask(task.id);
        toast.success("Task deleted successfully");
      } catch (error) {
        console.error(error);
        toast.error("Error deleting task");
      }
    });
  };
  const handleToggleTaskCompleted = async () => {
    startTransition(async () => {
      try {
        await toggleTaskCompleted(task.id);
      } catch (error) {
        console.error(error);
        toast.error("Error updating task");
      }
    });
  };

  return (
    <Card key={key}>
      <CardHeader>
        <CardTitle className="text-2xl text-center font-serif">
          {task.title}
        </CardTitle>
        <CardDescription>{task.description}</CardDescription>
      </CardHeader>
      <CardContent>
        {task.completed ? "Completed" : "Not completed"}
      </CardContent>
      <div className="flex flex-row justify-around">
        <Button
          variant="outline"
          onClick={handleToggleTaskCompleted}
          disabled={isPending}
        >
          Update
        </Button>
        <Button
          variant="destructive"
          onClick={handleDeleteTask}
          disabled={isPending}
        >
          Delete
        </Button>
      </div>
    </Card>
  );
};
