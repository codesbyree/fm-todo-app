import Button from "../../../components/ui/button";
import { useTodoStore } from "../store/todo.store";

export default function ClearCompleted() {
  const clearCompleted = useTodoStore((s) => s.clearCompleted);

  return (
    <Button className="text-sm text-gray-400 dark:text-gray-500 dark:hover:text-gray-400 hover:text-gray-700 transition-all" onClick={clearCompleted}>
      Clear Completed
    </Button>
  );
}
