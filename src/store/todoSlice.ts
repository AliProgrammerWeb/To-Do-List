import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { deleteTask, saveTask } from "../hooks/db";
import type { Todo } from "../utils/typesAndInterface";


interface TodoState {
  items: Todo[];
}

const initialState: TodoState = {
  items: [],
};

const todoSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    setTodos: (state, action: PayloadAction<Todo[]>) => {
      state.items = action.payload;
    },

    addTodo: (
      state,
      action: PayloadAction<Todo>
    ) => {
        saveTask({
        id : action.payload.id,
        title: action.payload.title,
        description: action.payload.description,
        dueDate: action.payload.dueDate,
        completed: false,
      })
      state.items.push({
        id : action.payload.id,
        title: action.payload.title,
        description: action.payload.description,
        dueDate: action.payload.dueDate,
        completed: false,
      });
    },
    toggleTodo: (state, action: PayloadAction<number>) => {
      const todo = state.items.find((t) => t.id === action.payload);
      if (todo) todo.completed = !todo.completed;
    },
    deleteTodo: (state, action: PayloadAction<number>) => {
        deleteTask(action.payload);
      state.items = state.items.filter((t) => t.id !== action.payload);
    },
    searchTodos: (state, action: PayloadAction<string>) => {
      const searchTerm = action.payload.toLowerCase();
      const storeAny = state as any;
      if (!storeAny._allItems) storeAny._allItems = state.items.slice();

      if (searchTerm.trim() === "") {
        state.items = storeAny._allItems.slice();
        delete storeAny._allItems;
        return;
      }

      state.items = storeAny._allItems.slice();
      state.items = state.items.filter(
        (todo) =>
          todo.title.toLowerCase().includes(searchTerm) ||
          (todo.description?.toLowerCase() ?? "").includes(searchTerm)
      );
    },
    editTodo: (
      state,
      action: PayloadAction<{
        id:number
       title: string;
        description?: string | undefined;
        dueDate?: string | null;
      }>
    ) => {
      const todo = state.items.find((t) => t.id === action.payload.id);
      if (todo) {
        todo.title = action.payload.title;
        todo.description = action.payload.description;
        todo.dueDate = action.payload.dueDate;
      }
    },
  },
});

export const { addTodo, toggleTodo, deleteTodo, searchTodos, editTodo,setTodos } =
  todoSlice.actions;
export default todoSlice.reducer;
