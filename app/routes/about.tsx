import type { Route } from "./+types/about";


export function meta({}: Route.MetaArgs) {
  return [
    { title: "About me" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function About() {
  return (
    <div className="flex flex-col min-h-screen gap-4 mt-10">
      <h1 className="text-xl font-bold">About</h1>
      <p className="text-sm text-start w-[80%]">
        Hi, I'm Suri! I'm a software developer with a passion for creating beautiful and functional web applications. I have experience with a variety of technologies, including React, Node.js, and TypeScript. In my free time, I enjoy hiking, cooking, and playing video games.
      </p>
      <hr className="w-full border-t border-gray-300" />


      <div className="grid grid-cols-[1fr_auto_1fr] gap-8 items-stretch">

      <p className="text-sm text-start">
        I have no idea what to write here, 
        but I hope you enjoy my portfolio! 
        If you have any questions or would like to work with me, 
        please don't hesitate to reach out.
      </p>
      <div className="w-px self-stretch bg-gray-300" />
      <p className="text-sm text-start">
        I have no idea what to write here, 
        but I hope you enjoy my portfolio! 
        If you have any questions or would like to work with me, 
        please don't hesitate to reach out.
      </p>
      
      </div>



    </div>
  );
}
