import { useState } from "react";

export default function Projects({ projects, onDelete }) {
  const [tasks, setTasks] = useState("");
  const [showTask, setShowTask] = useState([]);

  return (
    <section className=" bg-stone-50 ml-[285px] w-[750px] mt-20 h-[300px] rounded">
      {projects.map((proj, index) => (
        <div key={index}>
          <div className="flex justify-between gap-5">
            <h2 className="text-2xl text-gray-700 font-bold ">{proj.title}</h2>
            <button
              className="py-1 px-2 rounded text-red-400 bg-gray-600 items-end"
              onClick={() => onDelete(index)}
            >
              Delete
            </button>
          </div>
          <div className="text-left gap-5">
            <p className="text-black/50">{proj.date}</p>
            <p className="whitespace-pre-wrap">{proj.description}</p>
          </div>
        </div>
      ))}
      <hr className="my-4 border-t-2  border-gray-500" />
      <div className="flex flex-col mb-4">
        <h2 className="text-black font-bold ">Tasks</h2>
        <div className="flex justify-between mb-4 ">
          <input
            type="text"
            value={showTask}
            onChange={(event) => setShowTask(event.target.value)}
            className="w-64 rounded bg-gray-200 px-2 py-1 focus:outline-none focus:ring-2 focus:ring-green-400"
          />
          <button
            onClick={() => {
              if (showTask.trim() !== "") {
                setTasks((prev) => [...prev, showTask]);
                setShowTask("");
              }
            }}
            className="bg-green-500 text-white px-4 py-1 rounded hover:bg-green-600"
          >
            Add task
          </button>
        </div>
      </div>
      {tasks.length > 0
        ? tasks.map((task, index) => (
            <div
              key={index}
              className="flex justify-between bg-gray-400 p-2 rounded mb-5"
            >
              <span>{task}</span>
              <button
                className="text-red-500 hover:text-red-700 justify-between"
                onClick={() =>
                  setTasks((prev) => prev.filter((_, i) => i !== index))
                }
              >
                Clear
              </button>
            </div>
          ))
        : "No tasks yet please enter some"}
    </section>
  );
}
