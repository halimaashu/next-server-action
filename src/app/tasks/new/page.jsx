"use client";
import { newTaskAction } from "@/lib/actions";
import {
  Button,
  Input,
  Label,
  TextField,
  ListBox,
  Select,
  Form,
  FieldError
} from "@heroui/react";

const ModalPage = () => {
  return (
    <div className="w-11/12 mx-auto">
      <h1>Add a new Tasks</h1>
      

      <Form action={newTaskAction} className="flex flex-col gap-4">
        <TextField
        isRequired
        minLength={4}
         validate={(value) => {
          if (value.length < 4) {
            return "Title must be at least 4 characters";
          }
        }}
         className="w-full"
          name="title" 
          type="text">
          <Label>title</Label>
          <Input placeholder=" your task title" />
            <FieldError />
        </TextField>
        <TextField className="w-full" name="description" type="text">
          <Label>Description</Label>
          <Input placeholder="Enter task description" />
        </TextField>

        <Select
          name="priority"
          className="w-full"
          placeholder="Select priority"
        >
          <Label>Priority</Label>
          <Select.Trigger>
            <Select.Value />
            <Select.Indicator />
          </Select.Trigger>
          <Select.Popover>
            <ListBox>
              <ListBox.Item id="low" textValue="Low">
                Low
                <ListBox.ItemIndicator />
              </ListBox.Item>
              <ListBox.Item id="medium" textValue="Medium">
                Medium
                <ListBox.ItemIndicator />
              </ListBox.Item>
              <ListBox.Item id="high" textValue="High">
                High
                <ListBox.ItemIndicator />
              </ListBox.Item>
            </ListBox>
          </Select.Popover>
        </Select>

        <Select name="status" className="w-full" placeholder="Select status">
          <Label>Status</Label>
          <Select.Trigger>
            <Select.Value />
            <Select.Indicator />
          </Select.Trigger>
          <Select.Popover>
            <ListBox>
              <ListBox.Item id="pending" textValue="Pending">
                Pending
                <ListBox.ItemIndicator />
              </ListBox.Item>
              <ListBox.Item id="in-progress" textValue="In Progress">
                In Progress
                <ListBox.ItemIndicator />
              </ListBox.Item>
              <ListBox.Item id="completed" textValue="Completed">
                Completed
                <ListBox.ItemIndicator />
              </ListBox.Item>
            </ListBox>
          </Select.Popover>
        </Select>

        <TextField className="w-full" name="addTask">
          <Label>Add Task</Label>
          <Input placeholder="Added your task" />
        </TextField>

        <Button slot="close" variant="secondary">
          Cancel
        </Button>
        <Button type="submit">Add Task</Button>
      </Form>
    </div>
  );
};

export default ModalPage;
