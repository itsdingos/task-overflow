'use client'

import dayjs from "dayjs";
import { useState } from "react"
import { IMaskInput } from "react-imask";

export default function NewTask() {
  const today = dayjs();
  const datePattern = 'DD/MM/YYYY'
  const [date, setDate] = useState(today.format(datePattern));

  return (
    <main className="flex-1 min-h-full p-16">
      <div>
        <h1>New Task</h1>
        <h2>Please give a brief description of your task!</h2>
      </div>

      <form>
        <fieldset className="flex">
          <legend>Due Date:</legend>
          <div>
            <IMaskInput
              mask="00/00/0000"
              overwrite={true}
              placeholder={datePattern}
              value={date}
              onAccept={
                (value) => {
                  setDate(value)
                }
              }
              onKeyDown={(e) => {
                if (e.key === "Backspace" || e.key === "Delete")
                  e.preventDefault();
              }}
            />
          </div>
        </fieldset>
        <label htmlFor="input-name">Name</label>
        <input id="input-name" type="text" title="Input your task's name" placeholder="Task name..." />
        <label htmlFor="input-desc">Description <span>(optional)</span></label>
        <input id="input-desc" type="text" title="Input your task's description" placeholder="Task description..." />
      </form>
    </main>
  )
}