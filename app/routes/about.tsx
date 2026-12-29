import { Link } from "react-router";

export function meta() {
  return [{ title: "About · My new website" }, { name: "description", content: "An introduction to the people and purpose behind this website." }];
}

export default function About() {
  return (
    <main>
      <h1>About this site</h1>
      <p>Use this space to introduce yourself, your team, or your project. Tell visitors what you do and what they can find here.</p>
      <p><Link to="/app">Open the launch checklist</Link></p>
    </main>
  );
}
