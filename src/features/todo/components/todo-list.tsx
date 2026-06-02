import { motion } from "motion/react";
import { useShallow } from "zustand/shallow";

import { useTodoStore } from "../store/todo.store";
import { getTodoByDisplayMode } from "../utils/todo.utils";

import TodoItem from "./todo-item";
import { AnimatePresence } from "motion/react";

export default function TodoList() {
  const { todos, displayMode } = useTodoStore(
    useShallow((s) => ({
      todos: s.todos,
      displayMode: s.displayMode,
    })),
  );

  return (
    <div className="px-6 pb-4">
      <section className="flex flex-col overflow-hidden shadow-2xl max-h-100 overflow-y-auto">
        <motion.ul>
          <AnimatePresence initial={false}>
            {getTodoByDisplayMode(todos, displayMode).map((todo) => (
              <TodoItem data={todo} key={todo.id} />
            ))}
          </AnimatePresence>
        </motion.ul>
      </section>
    </div>
  );
}
