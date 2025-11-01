import Logo from "../assets/no-projects.png";

export default function Landing({ onAddProject }) {
  return (
    <section className="flex flex-col  items-center text-center">
      <div className="flex flex-col items-center gap-4">
        <img
          src={Logo}
          alt="lOGO"
          className="w-12 h-12 object-contain mt-10 drop-shadow-md"
        />
        <h2 className="text-gray-700 text-2xl font-bold">
          No Project Selected
        </h2>
        <p className="text-gray-500">
          select a project or start with a new one
        </p>
        <button
          onClick={onAddProject}
          className="bg-gray-600 text-black animate-pulse rounded px-4 py-2 hover:bg-green-600 hover:text-white"
        >
          Create a new Project
        </button>
      </div>
    </section>
  );
}
