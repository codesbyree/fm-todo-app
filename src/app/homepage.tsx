import Header from "../components/header";
import HeaderBackground from "../components/header-background";
import AddTodo from "../features/todo/components/add-todo";
import TodoFilter from "../features/todo/components/todo-filter";
import TodoList from "../features/todo/components/todo-list";

export default function Homepage() {
  return (
    <div className="min-h-dvh w-full flex flex-col dark:bg-gray-950">
      <HeaderBackground />
      <div className="flex-1 flex flex-col relative z-10">
        <Header />

        <main className="flex-1 flex flex-col">
          <AddTodo />
          <TodoList />
          <TodoFilter />
        </main>
      </div>
    </div>
  );
}
