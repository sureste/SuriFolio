import type { Route } from "./+types/additional";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "SuriFolio | Additional" },
    { name: "description", content: "Additional SuriFolio content." },
  ];
}

const additional = () => {
  return (
    <div>additional</div>
  )
}

export default additional
