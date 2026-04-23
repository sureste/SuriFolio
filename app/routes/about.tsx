import type { Route } from "./+types/about";


export function meta({}: Route.MetaArgs) {
  return [
    { title: "About me" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function About() {
  return (
    <div>about</div>
  );
}
