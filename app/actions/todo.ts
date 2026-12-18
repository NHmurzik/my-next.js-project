"use server";

import { db } from "@/db";
import { todos } from "@/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function addTodo(title: string, dueDate: string) {
  if (!title.trim() || !dueDate) return;

  await db.insert(todos).values({
    title: title.trim(),
    dueDate: dueDate,
  });

  revalidatePath("/");
}
export async function deleteTodo(id: number) {
  await db.delete(todos).where(eq(todos.id, id));

  revalidatePath("/");
}

export async function editTodo(id: number, title: string) {
  if (!title.trim()) return;

  await db
    .update(todos)
    .set({ title: title.trim() })
    .where(eq(todos.id, id));

  revalidatePath("/");
}

export async function toggleTodo(id: number) {
  const [todo] = await db
    .select()
    .from(todos)
    .where(eq(todos.id, id));

  if (!todo) return;

  await db
    .update(todos)
    .set({ completed: !todo.completed })
    .where(eq(todos.id, id));

  revalidatePath("/");
}