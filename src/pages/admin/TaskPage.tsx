import FormTask from "@/components/tasks/FormTask";
import ListTasks from "@/components/tasks/ListTasks";
import { Suspense } from "react";

const TaskPage = () => {
  return (
    <div className="container">
      <h1 className="text-3xl text-center">Tasks</h1>
      <FormTask />
      <Suspense fallback={<div>Loading...</div>}>
        <ListTasks />
      </Suspense>
    </div>
  );
};
export default TaskPage;
