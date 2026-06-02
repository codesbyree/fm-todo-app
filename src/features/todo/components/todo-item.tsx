import { motion, type HTMLMotionProps } from "motion/react";
import { useShallow } from "zustand/shallow";

import { cn } from "../../../libs/cn.utils";
import { useTodoStore } from "../store/todo.store";
import type { Todo } from "../types/todo.types";

import Button from "../../../components/ui/button";

import checkIcon from "../../../assets/images/icon-check.svg";
import crossIcon from "../../../assets/images/icon-cross.svg";

interface Props extends HTMLMotionProps<"div"> {
  data: Todo;
}

export default function TodoItem(props: Props) {
  const { removeTodo, toggleTodoState } = useTodoStore(
    useShallow((s) => ({
      removeTodo: s.removeTodo,
      toggleTodoState: s.toggleTodoState,
    })),
  );

  const { data, className, ...rest } = props;

  return (
    <motion.div initial={{ opacity: 0, height: 0, filter: "blur(10px)" }} animate={{ opacity: 1, height: 57, filter: "blur(0px)" }} exit={{ opacity: 0, height: 0, filter: "blur(10px)" }} className={cn("flex items-center gap-4 px-4 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 first:rounded-t-lg", className)} {...rest}>
      <Button onClick={() => toggleTodoState(data.id)} className={cn("rounded-full shrink-0 w-6 h-6 grid place-items-center border border-gray-200 dark:border-gray-600", data.checked && "bg-linear-45 from-blue-300 to-purple-500 border-transparent")}>
        <img src={checkIcon} alt="" aria-hidden="true" className={cn("w-3 h-3 hidden", data.checked && "block")} />
      </Button>

      <p className={cn("text-gray-600 dark:text-gray-50 text-base line-clamp-1", data.checked && "opacity-30 line-through")}>{data.text}</p>

      <Button onClick={() => removeTodo(data.id)} className="rounded-full w-6 h-6 grid place-items-center ml-auto shrink-0">
        <img src={crossIcon} alt="" aria-hidden="true" className="w-3 h-3" />
      </Button>
    </motion.div>
  );
}
