import CustomLiner from "~/components/CustomLiner";
import OneLiner from "~/components/OneLiner";
import type { Route } from "./+types/about";
import TwoLiner from "~/components/TwoLiner";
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
  return (
    <div className="flex flex-col min-h-screen gap-6 mt-10 pb-12">
      <OneLiner
        title="About"
        text="I am Antonio Madrigal, a software developer with backend, full stack, and game development experience. I like building things that feel clear, useful, and a little alive."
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
      <CustomLiner
      >
                <section className="grid gap-8 px-4 sm:px-8 lg:grid-cols-2">

          <div>

        <h4 className="text-green-500" >More about me</h4>
        <span className="text-xs leading-6 text-gray-300">
          Hello! I am a backend-oriented software developer with full stack experience
          , currently working as a Solutions Developer and studying game development. 
          I have a passion for creating clear, useful, and engaging software that brings ideas to life.
        </span>
          </div>

                  <div>
            <h2 className="mb-4 text-md font-semibold text-green-500">What I Care About</h2>
            <ul className="flex flex-col gap-3 text-xs leading-6 text-gray-300">
              
                <li key={"pee"} className="grid grid-cols-[1rem_1fr] gap-2">
                  <span className="text-green-500">{">"}</span>
                  <span>I can clean my own ass yay</span>
                </li>
              
            </ul>
          </div>
          </section>
        </CustomLiner>

        <CustomLiner>
        <section className="grid gap-8 px-4 sm:px-8 lg:grid-cols-[2fr_6fr]">
          
        <h2 className="mb-4 text-md font-semibold text-green-500">Job Experience</h2>
          
          <div className="grid gap-4">
            
              <article key={`Acxiom-Solutions Developer`} className="border-l-4 border-white pl-4">
                <p className="text-xs text-green-500">2020-2022</p>
                <h3 className="mt-2 text-sm font-semibold">
                  Solutions developer / Acxiom
                </h3>
                <p className="mt-3 text-xs leading-6 text-gray-300">
                  Developed and maintained backend services for enterprise clients.
                </p>
              </article>
            
          </div>
        </section>
      </CustomLiner>

      <CustomLiner>
        <section className="grid gap-2 px-8 sm:px-8 lg:grid-cols-3">
          <div>
            <h2 className="mb-4 text-md font-semibold text-green-500">Tech Stack</h2>
            <div className="flex flex-wrap gap-8">
              
                <span
                  key={"penis"}
                  className="border-4 border-white bg-black px-3 py-2 text-xs text-gray-200 pixel-frame-sm"
                >
                  Crying monka
                </span>
              
            </div>
          </div>


        </section>
      </CustomLiner>

              <CustomLiner>
        <section className="grid gap-8 px-4 sm:px-8 lg:grid-cols-[2fr_6fr]">
          
        <h2 className="mb-4 text-md font-semibold text-green-500">Education</h2>
          
          <div className="grid gap-4">
            
              <article key={`Acxiom-Solutions Developer`} className="border-l-4 border-white pl-4">
                <p className="text-xs text-green-500">2020-2022</p>
                <h3 className="mt-2 text-sm font-semibold">
                  Esdie
                </h3>
                <p className="mt-3 text-xs leading-6 text-gray-300">
                  I wanna kill myself so fucking bad
                </p>
              </article>
            
          </div>
        </section>
      </CustomLiner>

 
    </div>
  );
}
