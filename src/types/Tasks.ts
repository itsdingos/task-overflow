import type { Dayjs } from "dayjs";

export interface Task {
  id: number | string;
  name: string;
  description?: string;
  dueDate?: Dayjs;
  important: boolean;
  completed: boolean;
};