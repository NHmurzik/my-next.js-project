import { Suspense } from "react";
import { db } from "@/db";
import { todos } from "@/db/schema";
import { TodoList } from "./components/TodoList";

async function TodoData() {
  const allTodos = await db.select().from(todos);

  return <TodoList todos={allTodos} />;
}

export default function Home() {
  return (
    <main>
      <Suspense fallback={<p>Загрузка задач...</p>}>
        <TodoData />
      </Suspense>
    </main>
  );
}