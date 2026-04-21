"use server";

import { revalidatePath } from "next/cache";
import { postATask } from "./task";
import { redirect } from "next/navigation";

export const createATask = async (formData) => {
  const newTAsk = Object.fromEntries(formData.entries());
  console.log("adding a task with data", newTAsk);

  const res = await postATask(newTAsk);
  if (res.ok) {
    revalidatePath("/tasks");
  }
  return res;
};
export const newTaskAction=async(formData)=>{
const newTAsk = Object.fromEntries(formData.entries());
console.log("added more tasks",newTAsk)

const res =await postATask(newTAsk);
if(res.ok){
  revalidatePath("/tasks")
  redirect("/tasks")
 
}
return res;
}
