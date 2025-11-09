
import { setTodos } from '../store/todoSlice';
import { getAllTasks } from '../hooks/db';
import type { AppDispatch } from '../store/store';

export async function loadTasksIntoRedux(dispatch: AppDispatch) {
  const tasks = await getAllTasks();
  dispatch(setTodos(tasks));
}