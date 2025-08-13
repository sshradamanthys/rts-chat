import { useTaskActions } from "@/hooks/useTaskActions";
import { ItemTask } from "./ItemTask";
import type { Task } from "@/schemas/TaskSchema";

const ListTasks = () => {
  const { tasks } = useTaskActions();
  return (
    <div className="flex flex-col gap-4 mb-16">
      {tasks.map((task: Task) => (
        <ItemTask key={task.id} task={task} />
      ))}
    </div>
  );
};
export default ListTasks;
