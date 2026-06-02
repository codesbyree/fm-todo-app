import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

import { createNewTodo } from "../utils/todo.utils";
import type { Todo, DisplayMode, TodoPayload } from "../types/todo.types";

interface Store {
  todos: Todo[];
  addTodo: (payload: TodoPayload) => void;
  addTodos: (payload: Todo[]) => void;
  removeTodo: (id: string) => void;
  clearCompleted: () => void;
  toggleTodoState: (id: string) => void;
  displayMode: DisplayMode;
  setDisplayMode: (mode: DisplayMode) => void;
}

export const useTodoStore = create<Store>()(
  persist(
    (set, get) => ({
      todos: [],
      displayMode: "all",
      addTodos: (todos: Todo[]) => {
        set({ todos: [...todos] });
      },
      addTodo: (todo: TodoPayload) => {
        const newTodo = createNewTodo(todo);
        set({ todos: [newTodo, ...get().todos] });
      },
      toggleTodoState: (id: string) => {
        const currentState = get().todos;
        const newState = currentState.map((todo) => {
          if (todo.id === id) return { ...todo, checked: !todo.checked };
          return todo;
        });

        set({ todos: [...newState] });
      },
      removeTodo: (id: string) => {
        const newState = get().todos.filter((todo) => todo.id !== id);
        set({ todos: [...newState] });
      },
      clearCompleted: () => {
        const newState = get().todos.filter((todo) => !todo.checked);
        set({ todos: [...newState] });
      },
      setDisplayMode: (mode: DisplayMode) => set({ displayMode: mode }),
    }),
    {
      name: "todo-store",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        todos: state.todos,
        displayMode: state.displayMode,
      }),
    },
  ),
);
