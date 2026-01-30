import { Form } from "@remix-run/react";
import type { Todo } from "~/types";

export function TodoItem({
  todo,
  todos,
}: {
  todo: Todo;
  todos: Todo[];
}) {
  const children = todos.filter((t) => t.parentId === todo.$id);

  return (
    <div className="ml-4 mt-2">
      <div>
        <Form method="post" style={{ display: "inline" }}>
          <input type="hidden" name="intent" value="toggle" />
          <input type="hidden" name="id" value={todo.$id} />
          <input
            type="hidden"
            name="completed"
            value={String(!todo.completed)}
          />
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={(e) => e.currentTarget.form?.submit()}
          />
        </Form>
        {" "}{todo.title}
      </div>

      {children.map((child) => (
        <TodoItem key={child.$id} todo={child} todos={todos} />
      ))}

      <Form method="post">
        <input type="hidden" name="intent" value="add" />
        <input type="hidden" name="parentId" value={todo.$id} />
        <input name="title" placeholder="Sub-task title" required />
        <button type="submit">+ Subtask</button>
      </Form>
    </div>
  );
}
