import clsx from "clsx";

export default function SideBar({
  onProjectSelect,
  projects,
  onAddProject,
  currentProjectId
}) {
  return (
    <div className="bg-gray-900 rounded-r-2xl w-64 items-center flex flex-col p-4">
      <h2 className=" uppercase text-white  mb-6">Your Projects</h2>
      <button
        onClick={onAddProject}
        className="bg-gray-600 text-gray-400 rounded mb-4 px-4 py-2 hover:bg-green-500 hover:text-white"
      >
        + Add projects
      </button>
      {projects.map((project, index) => (
        <button
          onClick={() => onProjectSelect(project.id)}
          key={index}
          className={clsx(
            "text-black rounded text-left px-4 py-2 w-36 mt-2 hover:bg-green-700 hover:text-white",
            currentProjectId === project.id
              ? "bg-blue-300"
              : currentProjectId === null
              ? "bg-gray-300"
              : "bg-gray-300"
          )}
        >
          {project.title}
        </button>
      ))}
    </div>
  );
}
// ("bg-gray-300");
