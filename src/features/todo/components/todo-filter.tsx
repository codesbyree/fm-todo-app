import { useShallow } from "zustand/shallow";
import { useTodoStore } from "../store/todo.store";
import { cn } from "../../../libs/cn.utils";
import type { DisplayMode } from "../types/todo.types";
import Button from "../../../components/ui/button";

const filters: { value: DisplayMode; label: string }[] = [
  { value: "all", label: "All" },
  { value: "unchecked", label: "Active" },
  { value: "checked", label: "Completed" },
];

export default function TodoFilter() {
  const { setDisplayMode, displayMode } = useTodoStore(
    useShallow((s) => ({
      setDisplayMode: s.setDisplayMode,
      displayMode: s.displayMode,
    })),
  );

  return (
    <section className="px-6 pb-20 space-y-15 lg:px-0 lg:mx-auto lg:w-full lg:max-w-xl">
      <div className="p-4 flex items-center justify-center gap-6 rounded-md shadow-2xl shadow-gray-500/30 bg-white dark:bg-gray-800">
        {filters.map((filter) => (
          <Button className={cn("text-gray-400 hover:text-gray-700 dark:hover:text-gray-400 dark:text-gray-500 transition-all font-semibold", displayMode === filter.value && "text-purple-600 dark:text-purple-400 hover:text-purple-500")} key={filter.value} onClick={() => setDisplayMode(filter.value)}>
            {filter.label}
          </Button>
        ))}
      </div>

      <p className="font-semibold text-gray-400 dark:text-gray-600 text-center">Drag and drop to reorder list</p>
    </section>
  );
}
