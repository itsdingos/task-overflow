'use client';

import dayjs, { Dayjs } from "dayjs";
import { useState } from "react";
import DashboardItem from "../components/StatCard";
import Link from "next/link";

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
        <input className="flex-1 bg-surface-hover py-3 pl-4 rounded-lg text-text-muted focus:outline-0 theme-colors" placeholder="Search Task by Name" />
        <Link
          href={"/tasks/new"}
          className="
            px-4 py-2 rounded-lg cursor-pointer border-2
            border-brand-primary text-brand-primary
            transition-colors duration-300

            hover:border-brand-hover
            hover:text-ink-on-brand
            hover:bg-brand-hover
        ">
          Add Task
        </Link>
      </div>
      <div>
        <h1 className="text-4xl font-bold my-10">Dashboard</h1>
        <div className="flex justify-between gap-x-4">
          <DashboardItem title="Due Today" value={2} backgroundColor="bg-status-due" textColor="text-primary"/>
          <DashboardItem title="Overdue" value={4} backgroundColor="bg-status-overdue" textColor="text-primary"/>
          <DashboardItem title="Total Tasks" value={12} backgroundColor="bg-surface" textColor="text-primary"/>
          <DashboardItem title="Completion Rate" value="50%" backgroundColor="bg-surface" textColor="text-primary"/>
        </div>
      </div>
    </main>
  );
}
