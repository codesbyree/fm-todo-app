import { motion, type HTMLMotionProps } from "motion/react";
import { useShallow } from "zustand/shallow";

import { cn } from "../../../libs/cn.utils";
import { useTodoStore } from "../store/todo.store";
import type { Todo } from "../types/todo.types";

import Button from "../../../components/ui/button";

import checkIcon from "../../../assets/images/icon-check.svg";
import crossIcon from "../../../assets/images/icon-cross.svg";

interface Props extends HTMLMotionProps<"li"> {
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
    <motion.li initial={{ opacity: 0, x: 4 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 4 }} className={cn("flex gap-4 p-4 bg-white border-b border-gray-300 last:border-none first:rounded-tl-lg first:rounded-tr-lg last:rounded-bl-lg last:rounded-br-lg", className)} {...rest}>
      <Button onClick={() => toggleTodoState(data.id)} className={cn("rounded-full w-6 h-6 grid place-items-center border border-gray-200", data.checked && "bg-linear-45 from-blue-400 to-purple-500 border-transparent")}>
        <img src={checkIcon} alt="" aria-hidden="true" className={cn("w-3 h-3 hidden", data.checked && "block")} />
      </Button>

      <p className={cn("text-gray-600 text-base line-clamp-1", data.checked && "opacity-30 line-through")}>{data.text}</p>

      <Button onClick={() => removeTodo(data.id)} className="rounded-full w-6 h-6 grid place-items-center ml-auto">
        <img src={crossIcon} alt="" aria-hidden="true" className="w-3 h-3" />
      </Button>
    </motion.li>
  );
}
