import { useState, type ChangeEvent, type SyntheticEvent } from "react";
import { useTodoStore } from "../store/todo.store";

export default function AddTodo() {
  const addTodo = useTodoStore((s) => s.addTodo);

  const [text, setText] = useState("");

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setText(value);
  };

  const handleSubmit = (e: SyntheticEvent) => {
    e.preventDefault();
    addTodo({ text });
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 py-4 lg:px-0 lg:max-w-xl lg:w-full lg:mx-auto">
      <label htmlFor="todo-text" className="sr-only" aria-hidden="true">
        What do you want to do?
      </label>
      <input id="todo-text" onChange={handleChange} value={text} className="w-full bg-white dark:bg-gray-800 dark:placeholder-gray-500 dark:text-gray-50 rounded-md text-gray-950 p-4" placeholder="Create a new todo.." />
    </form>
  );
}
