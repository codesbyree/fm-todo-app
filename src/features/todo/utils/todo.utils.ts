import { v7 as uuidv7 } from "uuid";
import type { DisplayMode, Todo, TodoPayload } from "../types/todo.types";

type CreateFnTodoType = (payload: TodoPayload) => Todo;

export const createNewTodo: CreateFnTodoType = (payload) => {
  const id = uuidv7();
  const currentDate = new Date().toISOString();

  return { ...payload, id, created_at: currentDate, checked: false };
};

export const getTodoByDisplayMode = (todos: Todo[], mode: DisplayMode) => {
  if (mode === "all") return todos;
  else if (mode === "unchecked") return todos.filter((todo) => !todo.checked);
  else return todos.filter((todo) => todo.checked);
};

export const countActiveTodo = (todos: Todo[]) => {
  return todos.filter((todo) => !todo.checked).length;
};
