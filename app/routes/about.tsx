import CustomLiner from "~/components/CustomLiner";
import OneLiner from "~/components/OneLiner";
import type { Route } from "./+types/about";
import Jobs from "~/components/Jobs";
import TechStack from "~/components/TechStack";
import Education from "~/components/Education";
import selfie from "/Selfie.jpeg"
export function meta({}: Route.MetaArgs) {
  return [
    { title: "SuriFolio | About" },
    { name: "description", content: "Learn more about Antonio Madrigal." },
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
            <p className="text-green-500">Name:</p>
            <p>Antonio Madrigal</p>
            <p className="text-green-500">Class:</p>
            <p>Software developer</p>
            <p className="text-green-500">SubClass:</p>
            <p>Game Developer</p>
            <p className="text-green-500">BirthDate:</p>
            <p>29/03/2001</p>
          </div>
          <img
            src={selfie}
            alt="Antonio Madrigal"
            className="w-85 h-95 rounded-lg object-center-right object-cover"
          />
        </div>
      </CustomLiner>

      <CustomLiner>
        <TechStack />
      </CustomLiner>

      <CustomLiner>
        <section className="grid gap-8 px-4 sm:px-8 lg:grid-cols-2">
          <div>
            <h4 className="text-green-500">More about me</h4>
            <span className="text-xs leading-6 text-gray-300">
              Hello! I am a backend-oriented software developer with full stack
              experience , currently working as a Solutions Developer and
              studying game development. I have a passion for creating clear,
              useful, and engaging software that brings ideas to life.
            </span>
          </div>

          <div>
            <h2 className="mb-4 text-md font-semibold text-green-500">
              My core values
            </h2>
            <ul className="flex flex-col gap-3 text-xs leading-6 text-gray-300">
              <li key={"vl1"} className="grid grid-cols-[1rem_1fr] gap-2">
                <span className="text-green-500">{">"}</span>
                <span>Flexibility</span>
              </li>
              <li key={"vl2"} className="grid grid-cols-[1rem_1fr] gap-2">
                <span className="text-green-500">{">"}</span>
                <span>Scalability</span>
              </li>
              <li key={"vl3"} className="grid grid-cols-[1rem_1fr] gap-2">
                <span className="text-green-500">{">"}</span>
                <span>Security</span>
              </li>
            </ul>
          </div>
        </section>
      </CustomLiner>

      <CustomLiner>
        <Jobs />
      </CustomLiner>

      <CustomLiner>
        <Education />
      </CustomLiner>
    </div>
  );
}
