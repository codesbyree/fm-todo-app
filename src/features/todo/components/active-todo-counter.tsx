import { useTodoStore } from "../store/todo.store";
import { countActiveTodo } from "../utils/todo.utils";

export default function ActiveTodoCounter() {
  const todos = useTodoStore((s) => s.todos);

  return <p className="text-sm text-gray-400 dark:text-gray-500 dark:hover:text-gray-400 hover:text-gray-700 transition-all">{countActiveTodo(todos)} items left</p>;
}
