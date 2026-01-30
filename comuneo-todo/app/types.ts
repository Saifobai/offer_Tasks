export type Todo = {
  $id: string;
  title: string;
  completed: boolean;
  parentId?: string | null;
  userId: string;
};
