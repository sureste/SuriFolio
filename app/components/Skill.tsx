interface SkillProps {
  percentage: number;
  skillName: string;
}

const Skill = ({ percentage, skillName }: SkillProps) => {
  const progress = Math.min(100, Math.max(0, percentage));

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative size-40">
        <svg
          className="rotate-135 size-full"
          viewBox="0 0 36 36"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="18"
            cy="18"
            r="16"
            fill="none"
            className="stroke-current text-green-200 dark:text-green-700"
            strokeWidth="1"
            strokeDasharray="100 100"
            strokeLinecap="round"
          ></circle>

          <circle
            cx="18"
            cy="18"
            r="16"
            fill="none"
            className="stroke-current text-green-500 dark:text-green-500"
            strokeWidth="2"
            strokeDasharray={`${progress} 100`}
            strokeLinecap="round"
          ></circle>
        </svg>

        <div className="absolute top-1/2 inset-s-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
          <span className="text-4xl font-bold text-green-600 dark:text-green-500">
            {progress}%
          </span>
          {/* <span className="text-green-600 dark:text-green-500 block">Score</span> */}
        </div>
      </div>

      <p className="text-center font-medium text-gray-900 dark:text-gray-100">
        {skillName}
      </p>
    </div>
  );
};

export default Skill;
