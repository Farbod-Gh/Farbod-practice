import { useState } from "react";

export default function Creating({ onCancel, onSave }) {
  const [projectdata, setProjectData] = useState({
    title: "",
    description: "",
    date: ""
  });
  function handleProjects(event) {
    const { name, value } = event.target;
    setProjectData((prevs) => ({ ...prevs, [name]: value }));
  }
  function handleSave() {
    onSave(projectdata);
  }
  return (
    <section className="ml-[285px] w-[750px] mt-10">
      <div className="flex justify-end gap-2">
        <button
          onClick={onCancel}
          className="bg-white text-gray-400 rounded px-4 py-2 hover:bg-red-500 hover:text-white"
        >
          Cancel
        </button>
        <button
          onClick={handleSave}
          className="bg-gray-600 text-gray-400 rounded px-4 py-2 hover:bg-green-500 hover:text-white"
        >
          Save
        </button>
      </div>
      <div className="flex flex-col">
        <label htmlFor="" className=" uppercase text-2xl text-gray-800">
          Tilte
        </label>
        <input
          name="title"
          value={projectdata.title}
          type="text"
          onChange={handleProjects}
          className="mb-6 bg-gray-200"
        />
        <label htmlFor="" className=" uppercase text-2xl text-gray-800">
          Description
        </label>
        <textarea
          name="description"
          id="description"
          className="mb-6 bg-gray-200 h-20"
          onChange={handleProjects}
        ></textarea>
        <label htmlFor="" className=" uppercase text-2xl text-gray-800">
          Due date
        </label>
        <input
          name="date"
          value={projectdata.date}
          onChange={handleProjects}
          type="date"
          className="mb-6 bg-gray-200"
        />
      </div>
    </section>
  );
}
