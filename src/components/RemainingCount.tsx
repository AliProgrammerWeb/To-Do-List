import React from "react";
import { useTaskSelector } from "../hooks/reduxHooks";
import type { RootState } from "../store/store";

interface RemainingProps {
  className?: string;
}

const RemainingCount: React.FC<RemainingProps> = ({ className }) => {
  const tasks = useTaskSelector((state: RootState) => state.todos.items);
  const remainingFromTasks = Array.isArray(tasks)
    ? tasks.filter((t) => !t?.completed).length
    : undefined;

  const remaining = typeof remainingFromTasks === "number" ? remainingFromTasks : 0;

  return (
    <div className={`${className} text-textPrimary text-lg font-bold`} aria-live="polite">
      Your remaining todos : {remaining}
    </div>
  );
};

export default RemainingCount;