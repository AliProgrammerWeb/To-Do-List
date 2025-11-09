import React, { useState } from "react";
import { searchTodos } from "../store/todoSlice";
import { useTaskDispatch } from "../hooks/reduxHooks";
import { BiSearch, BiSearchAlt } from "react-icons/bi";

interface SearchTaskProps {
  className?: string;
}

const TaskSearchBox: React.FC<SearchTaskProps> = ({className}) => {
  const dispatch = useTaskDispatch();
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newQuery = event.target.value;
    dispatch(searchTodos(newQuery));
  };

  return (
    <div className={`border border-charcoal rounded-md p-3 text-left flex gap-2 items-center w-full ${className}`}>
      <BiSearchAlt/>
      <input
        type="text"
        onChange={handleChange}
        placeholder="Search tasks..."
        className="focus:outline-none text-textPrimary bg-transparent w-full placeholder:text-textSecondary"
      />
    </div>
  );
};


export default TaskSearchBox;
