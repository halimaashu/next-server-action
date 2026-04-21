import tasks from "@/data/task.json";
export const getTask = async () => {
  return tasks;
};
export const postATask = async (newTask) => {
  newTask.id = tasks.tasks.length + 1;
  tasks.tasks.push(newTask);
  console.log(newTask, "new tasks from task pages");
  return { ok: true, massage: "this is complete" };
};
