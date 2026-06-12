import Skill from "~/components/Skill";
import { FEATURED_SKILL_GROUPS, TECH_STACK_CATEGORIES } from "~/data/techStack";

export default function TechStack() {
  return (
    <div className="flex flex-col gap-6">
      {FEATURED_SKILL_GROUPS.map((group) => (
        <section key={group.id}>
          <h2 className="text-md text-center font-semibold my-2">
            {group.title}
          </h2>
          <div className="flex flex-wrap justify-evenly gap-6">
            {group.skills.map((skill) => (
              <Skill
                key={skill.name}
                percentage={skill.percentage}
                skillName={skill.name}
              />
            ))}
          </div>
        </section>
      ))}

      <section className="w-full px-8">
        <h2 className="my-4 text-md font-semibold text-green-500">
          Tech Stack
        </h2>
        <div className="grid gap-6 lg:grid-cols-2">
          {TECH_STACK_CATEGORIES.map((category) => (
            <div key={category.id} className="flex flex-col gap-3">
              <h3 className="text-xs text-green-500">{category.title}</h3>
              <div className="flex flex-wrap gap-3">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="border-4 border-white bg-black px-3 py-2 text-xs text-gray-200 pixel-frame-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
