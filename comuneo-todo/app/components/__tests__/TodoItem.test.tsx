import { render, screen } from "@testing-library/react";
import { test, expect } from "vitest";
import { TodoItem } from "../TodoItem";

test("renders todo", () => {
  render(
    <TodoItem
      todo={{ $id: "1", title: "Test Task", completed: false, userId: "u1" }}
      todos={[]}
    />
  );

  expect(screen.getByText("Test Task")).toBeInTheDocument();
});
