import { motion } from "motion/react";
import { useShallow } from "zustand/shallow";
import { AnimatePresence, Reorder } from "motion/react";

import { useTodoStore } from "../store/todo.store";
import { getTodoByDisplayMode } from "../utils/todo.utils";

import TodoItem from "./todo-item";
import ClearCompleted from "./clear-completed";
import ActiveTodoCounter from "./active-todo-counter";

export default function TodoList() {
  const { todos, displayMode, addTodos } = useTodoStore(
    useShallow((s) => ({
      todos: s.todos,
      displayMode: s.displayMode,
      addTodos: s.addTodos,
    })),
  );

  return (
    <section className="flex flex-col px-6 lg:px-0 lg:mx-auto lg:w-full lg:max-w-xl">
      <div className="shadow-2xl mb-4 shadow-gray-500/30">
        <motion.ul className="flex flex-col justify-start h-max">
          <AnimatePresence>
            <Reorder.Group values={todos} onReorder={addTodos}>
              {getTodoByDisplayMode(todos, displayMode).map((todo) => (
                <Reorder.Item key={todo.id} value={todo}>
                  <TodoItem data={todo} />
                </Reorder.Item>
              ))}
            </Reorder.Group>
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
