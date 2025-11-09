import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";
import RemainingCount from "./components/RemainingCount";
import TaskSearchBox from "./components/TaskSearchBox";
import { useDispatch } from "react-redux";
import { loadTasksIntoRedux } from "./utils/loadTask";
import type { AppDispatch } from "./store/store";
import ThemeButton from "./components/ThemeButton";

function App() {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    loadTasksIntoRedux(dispatch);
  }, [dispatch]);

  return (
    <div className="flex flex-col gap-5 ">
      <div className="flex w-full justify-end mb-10">
        <ThemeButton />
      </div>
      <div className="flex flex-col lg:flex-row items-center gap-2 w-full">
        <TaskSearchBox className="order-2 lg:order-1 " />
        <AddTask className="order-1 lg:order-2 w-full lg:w-32" />
      </div>

      <TaskList />
      <RemainingCount />
    </div>
  );
}

export default App;
