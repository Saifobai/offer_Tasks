import { json, redirect } from "@remix-run/node"; // Added redirect
import type { ActionFunctionArgs } from "@remix-run/node";
import { useLoaderData, Form } from "@remix-run/react";
import { account } from "~/lib/server";
import { getTodos, createTodo, toggleTodo } from "~/lib/todos.server";
import { TodoItem } from "~/components/TodoItem";
import type { Todo } from "~/types";

export async function loader() {
  try {
    // Attempt to get the logged-in user
    const user = await account.get();
    const todos = await getTodos(user.$id);

    // Convert DefaultDocument[] to Todo[] by mapping required fields
    const todosTyped: Todo[] = (todos.documents as unknown as any[]).map((doc) => ({
      ...(doc as any),
      title: doc.title,
      completed: doc.completed,
      userId: doc.userId,
    }));

    return json({
      todos: todosTyped,
      userId: user.$id,
    });
  } catch (error) {
    // If account.get() fails (401 Unauthorized), redirect to signup
    return redirect("/signup");
  }
}

export async function action({ request }: ActionFunctionArgs) {
  try {
    const user = await account.get();
    const form = await request.formData();
    const intent = form.get("intent");

    if (intent === "add") {
      const title = form.get("title") as string;
      const parentId = form.get("parentId") as string | null;

      await createTodo({
        title,
        parentId: parentId || null,
        userId: user.$id,
      });
    }

    if (intent === "toggle") {
      const id = form.get("id") as string;
      const completed = form.get("completed") === "true";
      await toggleTodo(id, completed);
    }

    return json({ success: true });
  } catch (error) {
    // If they try to perform an action while logged out
    return redirect("/signup");
  }
}

export default function Home() {
  const data = useLoaderData<typeof loader>();

  // If data is null (during redirect), render nothing
  if (!data) return null;

  const { todos } = data;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Your Todos</h1>

      <Form method="post" className="mb-6">
        <input type="hidden" name="intent" value="add" />
        <input 
          name="title" 
          placeholder="Task name" 
          required 
          className="border p-2 mr-2 rounded"
        />
        <button 
          type="submit" 
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          + Add Root Task
        </button>
      </Form>

      <div className="space-y-2">
        {todos
          .filter((t) => !t.parentId)
          .map((todo) => (
            <TodoItem key={todo.$id} todo={todo} todos={todos} />
          ))}
      </div>
    </div>
  );
}