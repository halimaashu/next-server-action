import TaskCard from "@/components/TaskCard";

import { WithForm } from "@/components/WithForm";
import { createATask } from "@/lib/actions";
import { getTask } from "@/lib/task";


const TaskPage = async () => {
  const tasks = await getTask();
  // console.log(tasks.tasks, "from tasks pages");
  const mainTask=tasks.tasks;
  return (
    <div>
      <h1>This is tasks page</h1>
      <WithForm createATask={createATask}></WithForm>
      <p>Total tasks: {mainTask.length}</p>
      <div className="grid grid-cols-3 gap-5">
        {mainTask.map((task) => (
          <TaskCard key={task.id}  task={task}/>
        ))}
      </div>
    
    </div>
  );
};

export default TaskPage;
