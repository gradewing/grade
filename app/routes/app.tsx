import { useState } from "react";

const tasks = [
  "Introduce yourself on the home page",
  "Update the contact email",
  "Review the site on a phone",
];

export function meta() {
  return [{ title: "Launch checklist · My new website" }];
}

export default function App() {
  const [checked, setChecked] = useState<boolean[]>(tasks.map(() => false));

  return (
    <main>
      <h1>Launch checklist</h1>
      <ul className="checklist">
        {tasks.map((task, index) => (
          <li key={task}>
            <label>
              <input
                type="checkbox"
                checked={checked[index]}
                onChange={event => {
                  const value = event.currentTarget.checked;
                  setChecked(current => current.map((done, position) => position === index ? value : done));
                }}
              />
              {task}
            </label>
          </li>
        ))}
      </ul>
      <p aria-live="polite">{checked.filter(Boolean).length} of {tasks.length} complete</p>
    </main>
  );
}
