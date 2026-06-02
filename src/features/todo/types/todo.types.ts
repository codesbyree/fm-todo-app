export interface Todo {
  id: string;
  text: string;
  checked: boolean;
  created_at: string;
}

export type TodoPayload = Omit<Todo, "id" | "created_at" | "checked">;

export type DisplayMode = "all" | "checked" | "unchecked";
