import { databases } from "./server";

const DB = process.env.APPWRITE_DATABASE_ID!;
const COLLECTION = process.env.APPWRITE_TASKS_COLLECTION_ID!;

export function getTodos(userId: string) {
  return databases.listDocuments(DB, COLLECTION, [
    `equal("userId", "${userId}")`,
  ]);
}

export function createTodo(data: {
  title: string;
  userId: string;
  parentId?: string | null;
}) {
  return databases.createDocument(DB, COLLECTION, "unique()", {
    ...data,
    completed: false,
  });
}

export function toggleTodo(id: string, completed: boolean) {
  return databases.updateDocument(DB, COLLECTION, id, { completed });
}
