import OneLiner from "~/components/OneLiner";
import type { Route } from "./+types/about";
import TwoLiner from "~/components/TwoLiner";
import CustomLiner from "~/components/CustomLiner";
import Skill from "~/components/Skill";
import Draggable from "react-draggable";
import { useRef, useState } from "react";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import CustomDialog from "~/components/CustomDialog";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "About me" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function About() {
  const draggableRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(true);

  return (
    <div className="flex flex-col min-h-screen gap-4 mt-10">
      <OneLiner
        title="About"
        text="This is the about page. It has some information about me."
      />

      <CustomLiner>
        <div className="flex px-12 justify-evenly ">
          <div className="flex flex-col gap-1 w-1/4  justify-center">
            <p className="text-green-500" >Name:</p>
            <p>Antonio Madrigal</p>
            <p className="text-green-500" >Class:</p>
            <p>Software developer</p>
            <p className="text-green-500" >SubClass:</p>
            <p>Game Developer</p>
            <p className="text-green-500" >BirthDate:</p>
            <p>29/03/2001</p>
            <p className="text-green-500" >Pineapple on pizza:</p>
            <p>I'd rather not say</p>

          </div>
          <img
            src="https://picsum.photos/200/300"
            alt="Random Image"
            className="w-85 h-95 rounded-lg"
          />
        </div>
      </CustomLiner>
     <CustomLiner>
        <h2 className="text-md text-center font-semibold my-2">Skills</h2>
        <div className="flex justify-evenly">
          <Skill percentage={95} skillName="React" />
          <Skill percentage={95} skillName="Javascript" />
          <Skill percentage={95} skillName="Typescript" />
          <Skill percentage={65} skillName="Java" />
        </div>
      </CustomLiner>
      <TwoLiner
        columnOneTitle="Education"
        columnOneText="ESDIE, bachelor on game development, 2023-2026"
        columnTwoTitle="Jobs"
        columnTwoText="OneCarNow!, Fullstack developer, 2020-2022"
      />

 
    </div>
  );
}
