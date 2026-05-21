import { useRef, useState } from "react";
import CustomDialog from "~/components/CustomDialog";
import OneLiner from "~/components/OneLiner";

type ProjectCard = {
  id: number;
  title: string;
  summary: string;
  details: string;
  images: string[];
  links: {
    label: string;
    href: string;
  }[];
};

const projectCards: ProjectCard[] = [
  {
    id: 1,
    title: "School Project",
    summary: "A class project focused on building and polishing a complete interactive experience.",
    details:
      "This project was built while practicing the full development flow: planning the feature set, implementing the main screens, testing interactions, and polishing the final presentation.",
    images: [
      "https://picsum.photos/seed/suri-project-1/900/600",
      "https://picsum.photos/seed/suri-project-1b/900/600",
      "https://picsum.photos/seed/suri-project-1c/900/600",
    ],
    links: [
      { label: "Repository", href: "https://github.com/" },
      { label: "Demo", href: "https://example.com/" },
    ],
  },
  {
    id: 2,
    title: "Game Prototype",
    summary: "A small game prototype made to experiment with mechanics and feel.",
    details:
      "The goal here was to get a playable loop working quickly, then tune the controls, feedback, and pacing until it felt clear and responsive.",
    images: [
      "https://picsum.photos/seed/suri-project-2/900/600",
      "https://picsum.photos/seed/suri-project-2b/900/600",
    ],
    links: [{ label: "Play", href: "https://example.com/" }],
  },
  {
    id: 3,
    title: "Portfolio Site",
    summary: "This portfolio, styled like a game menu with draggable dialogs.",
    details:
      "A personal site for showing projects, experiments, skills, and little interactive details. The focus is making it feel playful while still being easy to navigate.",
    images: [
      "https://picsum.photos/seed/suri-project-3/900/600",
      "https://picsum.photos/seed/suri-project-3b/900/600",
    ],
    links: [{ label: "Source", href: "https://github.com/" }],
  },
  {
    id: 4,
    title: "Professional Work",
    summary: "A professional job where the focus was shipping practical product features.",
    details:
      "This work involved turning requirements into production UI and backend behavior, keeping the experience reliable and straightforward for real users.",
    images: [
      "https://picsum.photos/seed/suri-project-4/900/600",
      "https://picsum.photos/seed/suri-project-4b/900/600",
    ],
    links: [{ label: "Case Study", href: "https://example.com/" }],
  },
  {
    id: 5,
    title: "React Experiment",
    summary: "A frontend experiment for practicing components, state, and UI polish.",
    details:
      "This project explored React component structure, state transitions, and reusable interface pieces while keeping the visual style consistent.",
    images: [
      "https://picsum.photos/seed/suri-project-5/900/600",
      "https://picsum.photos/seed/suri-project-5b/900/600",
    ],
    links: [{ label: "Repository", href: "https://github.com/" }],
  },
  {
    id: 6,
    title: "Tooling Project",
    summary: "A utility project made to automate repetitive work.",
    details:
      "This one is about reducing manual steps, organizing data, and making a common workflow faster and less annoying to repeat.",
    images: [
      "https://picsum.photos/seed/suri-project-6/900/600",
      "https://picsum.photos/seed/suri-project-6b/900/600",
    ],
    links: [{ label: "Demo", href: "https://example.com/" }],
  },
];

const Projects = () => {
  const draggableRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectCard>(projectCards[0]);
  const [imageIndex, setImageIndex] = useState(0);

  const openProject = (project: ProjectCard) => {
    setSelectedProject(project);
    setImageIndex(0);
    setOpen(true);
  };

  const showPreviousImage = () => {
    setImageIndex((currentIndex) =>
      currentIndex === 0 ? selectedProject.images.length - 1 : currentIndex - 1
    );
  };

  const showNextImage = () => {
    setImageIndex((currentIndex) =>
      currentIndex === selectedProject.images.length - 1 ? 0 : currentIndex + 1
    );
  };

  return (
    <div className="flex flex-col min-h-screen gap-4 mt-10">
      <OneLiner
        text="Here are some of my projects, some of them from school and some professional jobs I have taken on my developmend journey."
        title="My projects"
      />
      <div className="grid grid-cols-1 gap-6 px-8 sm:grid-cols-2 lg:grid-cols-3">
        {projectCards.map((project) => (
          <div key={project.id} className="flex flex-col items-center gap-3">
            <img
              src={project.images[0]}
              alt={project.title}
              className="aspect-square w-full max-w-72 border-4 border-white object-cover pixel-frame-sm"
            />
            <button
              type="button"
              aria-label={`Open ${project.title}`}
              onClick={() => openProject(project)}
              className="flex h-12 w-12 items-center justify-center border-4 border-white bg-white text-black pixel-frame-sm cursor-pointer"
            >
              i
            </button>
          </div>
        ))}
      </div>

      <CustomDialog
        draggableRef={draggableRef}
        open={open}
        setOpen={setOpen}
        Title={selectedProject.title}
        dialogClassName="w-full max-w-[min(92vw,760px)]"
        bodyClassName="items-stretch w-full max-h-[70vh] overflow-y-auto"
      >
        <div className="flex flex-col gap-5 text-left">
          <div className="flex flex-col gap-3">
            <div className="relative border-4 border-white pixel-frame-sm bg-black">
              <img
                src={selectedProject.images[imageIndex]}
                alt={`${selectedProject.title} screenshot ${imageIndex + 1}`}
                className="h-64 w-full object-cover sm:h-80"
              />
              {selectedProject.images.length > 1 && (
                <div className="absolute inset-x-0 bottom-3 flex items-center justify-between px-3">
                  <button
                    type="button"
                    onClick={showPreviousImage}
                    aria-label="Show previous image"
                    className="h-10 w-10 border-4 border-white bg-white text-black pixel-frame-sm cursor-pointer"
                  >
                    {"<"}
                  </button>
                  <p className="border-4 border-white bg-black px-3 py-2 text-xs text-white pixel-frame-sm">
                    {imageIndex + 1}/{selectedProject.images.length}
                  </p>
                  <button
                    type="button"
                    onClick={showNextImage}
                    aria-label="Show next image"
                    className="h-10 w-10 border-4 border-white bg-white text-black pixel-frame-sm cursor-pointer"
                  >
                    {">"}
                  </button>
                </div>
              )}
            </div>
            <div className="flex justify-center gap-2">
              {selectedProject.images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setImageIndex(index)}
                  aria-label={`Show image ${index + 1}`}
                  className={`h-3 w-3 border-2 border-white ${
                    imageIndex === index ? "bg-white" : "bg-black"
                  }`}
                />
              ))}
            </div>
          </div>

          <section className="flex flex-col gap-3">
            <h3 className="text-sm text-green-500">Details</h3>
            <p className="text-xs leading-6 text-gray-300">{selectedProject.summary}</p>
            <p className="text-xs leading-6 text-gray-300">{selectedProject.details}</p>
          </section>

          <section className="flex flex-col gap-3">
            <h3 className="text-sm text-green-500">Links</h3>
            <div className="flex flex-wrap gap-3">
              {selectedProject.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="border-4 border-white bg-white px-3 py-2 text-xs text-black pixel-frame-sm"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </section>
        </div>
      </CustomDialog>
    </div>
  );
};

export default Projects;
