import type { Route } from "./+types/home";
import TitleScreen from "~/welcome/TitleScreen";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "SuriFolio" },
    { name: "description", content: "Welcome to SuriFolio!" },
  ];
}

export default function Home() {
  return <TitleScreen />;
}
