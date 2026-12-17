'use client'

import dayjs from "dayjs";
import { useState, Dispatch, SetStateAction } from "react"
import { IMaskInput } from "react-imask";
import customParseFormat from "dayjs/plugin/customParseFormat";
import { Task } from "@/types/Tasks";
import { useRouter } from "next/navigation";

dayjs.extend(customParseFormat);

interface NewTaskProps {
  setTasks: Dispatch<SetStateAction<Task[]>>
}

export default function NewTask({ setTasks }: NewTaskProps) {
  const router = useRouter();
  const today = dayjs();
  const datePattern = 'DD/MM/YYYY'
  const [date, setDate] = useState(today.format(datePattern));
  const [name, setName] = useState("");
  const [nameError, setNameError] = useState(false);
  const [desc, setDesc] = useState("");

  function validateDate(value: string) {
    let [day, month, year] = value.split('/');

    if (Number(year) < today.year())
      year = String(today.year());

    if (Number(month) > 12) month = String(12);

    if (today.isAfter(`${year}-${month}`, 'M')) {
      month = String(today.month() + 1);
    }

    if (Number(day) < 1) day = '01';

    if (today.isAfter(`${year}-${month}-${day}`, 'D')) {
      day = String(today.date());
    }

    const builtDate = dayjs(`${year}-${month}`, 'YYYY-MM');

    if (Number(day) > builtDate.daysInMonth()) {
      day = String(builtDate.daysInMonth())
    }

    return `${day}/${month}/${year}`;
  }

  function handleSubmit() {
    if (!name.trim()) {
      setNameError(true);
      return;
    }

    const validatedDate:string = validateDate(date);

    const newTask:Task = {
      id: crypto.randomUUID(),
      name: name,
      description: desc,
      dueDate: dayjs(validatedDate, datePattern, true),
      important: false,
      completed: false
    }

    setTasks(prev => [...prev, newTask])
  }

  return (
    <main className="flex-1 min-h-full p-16">
      <div>
        <h1>New Task</h1>
        <h2>Please give a brief description of your task!</h2>
      </div>

      <form onSubmit={
        (e) => {
          e.preventDefault();
          handleSubmit();
        }
      }>
        <fieldset>
          <legend>Task Details</legend>

          <label htmlFor="input-name" className={nameError ? "text-status-overdue" : "text-ink-primary"}>Name</label>
          <input
            id="input-name"
            type="text"
            title="Input your task's name"
            placeholder="Task name..."
            value={name}
            onChange={
              (e) => {
                setName(e.target.value)
                if (nameError) {
                  setNameError(!e.target.value.trim());
                }
              }
            }
            onBlur={
              () => {
                setName(name.trim());
                setNameError(!name.trim());
              }
            }
          />

          <label htmlFor="input-desc">Description <span>(optional)</span></label>
          <textarea
            id="input-desc"
            title="Input your task's description"
            placeholder="Task description..."
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          />
        </fieldset>
        <fieldset className="flex">
          <legend>Due Date</legend>

          <label htmlFor="input-date">Date</label>
          <IMaskInput
            id="input-date"
            mask="00/00/0000"
            placeholder={datePattern}
            value={date}
            onAccept={
              (value) => {
                setDate(value);
              }
            }
            onComplete={
              (value) => setDate(validateDate(value))
            }
          />


        </fieldset>

        <button type="submit">Accept</button>
        <button type="button" onClick={() => router.back()}>Cancel</button>
      </form>
    </main>
  )
}