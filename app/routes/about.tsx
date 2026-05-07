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
  const [open, setOpen] = useState(true)

  return (
    <div className="flex flex-col min-h-screen gap-4 mt-10">
      {/* <Draggable nodeRef={draggableRef}>
      <div ref={draggableRef} className="w-[50px] h-[50px] bg-amber-300" />
      </Draggable> */}
      <button className="w-[50px] h-[50px] bg-amber-300" onClick={() => setOpen(true)} />
        <CustomDialog draggableRef={draggableRef} open={open} setOpen={setOpen} />
      <OneLiner text="This is the about page. It has some information about me." />

      <TwoLiner columnOneTitle="Column One"
        columnOneText="I have no idea what to write here, 
        but I hope you enjoy my portfolio! 
        If you have any questions or would like to work with me, 
        please don't hesitate to reach out."
        columnTwoTitle="Column Two"
        columnTwoText="I have no idea what to write here, 
        but I hope you enjoy my portfolio! 
        If you have any questions or would like to work with me, 
        please don't hesitate to reach out." />

        <CustomLiner>
          <h2 className="text-md text-center font-semibold my-2">Skills</h2>
          <div className="flex justify-evenly" >
          <Skill percentage={95} skillName="React" />
          <Skill percentage={95} skillName="Javascript" />
          <Skill percentage={95} skillName="Typescript" />
          <Skill percentage={65} skillName="Java" />
          </div>
        </CustomLiner>

        <CustomLiner>
          <div className="flex px-5 justify-evenly " >

          <img src="https://picsum.photos/200/300" alt="Random Image" className="w-85 h-95 rounded-lg" />

          <div className="flex flex-col justify-center" >
            <p>
              This is the character description or smt like that idk man
            </p>

          </div>

          </div>
        </CustomLiner>

    </div>
  );
}
