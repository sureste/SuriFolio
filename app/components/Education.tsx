import { EDUCATION } from "~/data/education";

export default function Education() {
  return (
    <section className="grid gap-8 px-4 sm:px-8 lg:grid-cols-[2fr_6fr]">
      <h2 className="my-4 text-md font-semibold text-green-500">
        Education
      </h2>

      <div className="grid gap-4">
        {EDUCATION.map((entry) => (
          <article key={entry.id} className="border-l-4 border-white pl-4">
            <p className="text-xs text-green-500">{entry.period}</p>
            <h3 className="my-4 text-sm font-semibold">
              {entry.program} / {entry.school}
            </h3>
            <ul className="flex flex-col gap-3 text-xs leading-6 text-gray-300">
              {entry.points.map((point) => (
                <li key={point} className="grid grid-cols-[1rem_1fr] gap-2">
                  <span className="text-green-500">{">"}</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
