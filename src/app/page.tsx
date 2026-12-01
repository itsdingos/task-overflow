'use client';

import dayjs, { Dayjs } from "dayjs";
import { useState } from "react";

interface Task {
  id: number;
  name: string;
  description?: string;
  dueDate?: Dayjs;
  important: boolean;
  completed: boolean;
}

export default function Home() {
  const [ tasks, setTasks ] = useState<Task[]>([
    {
      id: 1,
      name: "Test",
      dueDate: dayjs().add(1),
      important: false,
      completed: false,
    }
  ]);

  return (
    <main className="flex-1 min-h-full p-16">
      <div className="min-w-full flex gap-x-10 mb-4">
        <input className="flex-1 bg-surface-elevated py-3 pl-4 rounded-lg text-text-muted focus:outline-0 theme-colors" placeholder="Search Task by Name" />
        <button className="bg-primary px-4 py-2 rounded-lg cursor-pointer text-text-primary font-semibold hover:opacity-50 transition-opacity">Add Task</button>
      </div>
      
        {tasks.map(task => (
          <div key={task.id}>
            {task.name}
          </div>
        ))}
    </main>
  );
}
