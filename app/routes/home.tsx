import type { Route } from "./+types/home";
import TitleScreen from "~/welcome/TitleScreen";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Start Suring" },
    { name: "description", content: "Welcome to SuriFolio!" },
  ];
}

export default function Home() {
  return <TitleScreen />;
}
