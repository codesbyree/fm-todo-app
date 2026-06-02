import { useShallow } from "zustand/shallow";

import { useTodoStore } from "../store/todo.store";

import Button from "../../../components/ui/button";

export default function TodoFilter() {
  const { setDisplayMode, displayMode } = useTodoStore(
    useShallow((s) => ({
      setDisplayMode: s.setDisplayMode,
      displayMode: s.displayMode,
    })),
  );

  return (
    <div className="px-6">
      <div className="p-2 px-4 flex items-center justify-center gap-6 rounded-md shadow-2xl bg-gray-50">
        <Button onClick={() => setDisplayMode("all")}>All</Button>
        <Button onClick={() => setDisplayMode("unchecked")}>Active</Button>
        <Button onClick={() => setDisplayMode("checked")}>Completed</Button>
      </div>
    </div>
  );
}
