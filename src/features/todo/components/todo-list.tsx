import { motion } from "motion/react";
import { useShallow } from "zustand/shallow";
import { AnimatePresence } from "motion/react";

import { useTodoStore } from "../store/todo.store";
import { getTodoByDisplayMode } from "../utils/todo.utils";

import TodoItem from "./todo-item";
import ClearCompleted from "./clear-completed";
import ActiveTodoCounter from "./active-todo-counter";

export default function TodoList() {
  const { todos, displayMode } = useTodoStore(
    useShallow((s) => ({
      todos: s.todos,
      displayMode: s.displayMode,
    })),
  );

  return (
    <section className="flex flex-col px-6 lg:px-0 lg:mx-auto lg:w-full lg:max-w-xl">
      <div className="shadow-2xl mb-4 shadow-gray-500/30">
        <motion.ul className="flex flex-col justify-start h-max">
          <AnimatePresence initial={true}>
            {getTodoByDisplayMode(todos, displayMode).map((todo) => (
              <TodoItem data={todo} key={todo.id} />
            ))}
          </AnimatePresence>
        </motion.ul>

        <div className="w-full p-4 bg-white dark:bg-gray-800 rounded-b-lg flex items-center justify-between">
          <ActiveTodoCounter />
          <ClearCompleted />
        </div>
      </div>
    </section>
  );
}
