import React from "react";
import TaskItem from "./TaskItem";
import { useTaskSelector } from "../hooks/reduxHooks";
import type { RootState } from "../store/store";

interface TaskListProps {
  className?: string;
}

const TaskList: React.FC<TaskListProps> = ({ className }) => {
  const tasks = useTaskSelector((state: RootState) => state.todos.items);
  if (!tasks || tasks.length === 0) {
    return <p className={className}>No tasks</p>;
  }

  return (
    <ul className={`${className} flex flex-col gap-4`}>
      {tasks.map((t) => (
        <TaskItem key={t.id} {...t} />
      ))}
    </ul>
  );
};

export default TaskList;
