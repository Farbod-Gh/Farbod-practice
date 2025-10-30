export default function SideBar({ onTap, projects, onVeiw }) {
  return (
    <div className="bg-gray-900 rounded-r-2xl mt-8 fixed items-center left-0 top-0 h-screen w-64 flex flex-col p-4">
      <h2 className=" uppercase text-white  mb-6">Your Projects</h2>
      <button
        onClick={onTap}
        className="bg-gray-600 text-gray-400 rounded mb-4 px-4 py-2 hover:bg-green-500 hover:text-white"
      >
        + Add projects
      </button>
      {projects.map((tit, index) => (
        <button
          onClick={onVeiw}
          key={index}
          className="bg-gray-300 text-black rounded text-left px-4 py-2 w-36 mt-2 hover:bg-green-700 hover:text-white"
        >
          {tit.title}
        </button>
      ))}
    </div>
  );
}
