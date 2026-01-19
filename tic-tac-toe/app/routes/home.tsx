import type { Route } from "./+types/home";
import Game from "../game";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return (  
    <div className="flex flex-col items-center justify-center h-[90vh]">
      <h1>Tic Tac Toe</h1>
      <Game />
    </div>
  )
}
