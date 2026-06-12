import { JOBS } from "~/data/jobs";

export default function Jobs() {
  return (
    <section className="grid gap-8 px-4 sm:px-8 lg:grid-cols-[2fr_6fr]">
      <h2 className="mb-4 text-md font-semibold text-green-500">
        Job Experience
      </h2>

      <div className="grid gap-4">
        {JOBS.map((job) => (
          <article key={job.id} className="border-l-4 border-white pl-4">
            <p className="text-xs text-green-500">{job.period}</p>
            <h3 className="my-3 text-sm font-semibold">
              {job.role} / {job.company}
            </h3>
            <ul className="flex flex-col gap-3 text-xs leading-6 text-gray-300">
              {job.points.map((point) => (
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
