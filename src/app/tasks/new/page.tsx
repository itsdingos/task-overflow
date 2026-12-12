'use client'

import dayjs from "dayjs";
import { useState } from "react"
import { IMaskInput } from "react-imask";
import customParseFormat from "dayjs/plugin/customParseFormat";

dayjs.extend(customParseFormat);

export default function NewTask() {
  const today = dayjs();
  const datePattern = 'DD/MM/YYYY'
  const [date, setDate] = useState(today.format(datePattern));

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

    setDate(`${day}/${month}/${year}`);
  }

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
              placeholder={datePattern}
              value={date}
              onAccept={
                (value) => {
                  setDate(value);
                }
              }
              onComplete={
                (value) => validateDate(value)
              }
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