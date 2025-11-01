import { useState, useMemo } from "react";

export default function Projects(props) {
  const { currentProject, onDeleteProject, onUpdateProject } = props;
  const [textInput, setTextInput] = useState("");

  const handleDeleteTask = (id) => {
    const updatedTasks = currentProject.tasks.filter((task) => task.id !== id);
    const updatedProject = { ...currentProject, tasks: updatedTasks };
    onUpdateProject(updatedProject);
  };
  const handleCreateTask = () => {
    if (!textInput) return;
    const newTask = {
      text: textInput,
      id: Math.random()
    };
    const newProject = {
      ...currentProject,
      tasks: [...(currentProject.tasks || []), newTask]
    };

    onUpdateProject(newProject);
    setTextInput("");
  };

  return (
    <section className=" bg-stone-50 rounded">
      <div>
        <div className="flex justify-between gap-5">
          <h2 className="text-2xl text-gray-700 font-bold ">
            {currentProject.title}
          </h2>
          <button
            className="py-1 px-2 rounded text-red-400 bg-gray-600 items-end"
            onClick={() => onDeleteProject(currentProject.id)}
          >
            Delete
          </button>
        </div>
        <div className="text-left gap-5">
          <p className="text-black/50">{currentProject.date}</p>
          <p className="whitespace-pre-wrap">{currentProject.description}</p>
        </div>
      </div>

      <hr className="my-4 border-t-2  border-gray-500" />
      <div className="flex flex-col mb-4">
        <h2 className="text-black font-bold ">Tasks</h2>
        <div className="flex justify-between mb-4 ">
          <input
            type="text"
            value={textInput}
            onChange={(event) => setTextInput(event.target.value)}
            className="w-64 rounded bg-gray-200 px-2 py-1 focus:outline-none focus:ring-2 focus:ring-green-400"
          />
          <button
            onClick={handleCreateTask}
            className="bg-green-500 text-white px-4 py-1 rounded hover:bg-green-600"
          >
            Add task
          </button>
        </div>
      </div>
      {currentProject.tasks.length > 0
        ? currentProject.tasks.map((task) => (
            <div
              key={task.id}
              className="flex justify-between bg-gray-400 p-2 rounded mb-5"
            >
              <span>{task.text}</span>
              <button
                className="text-red-500 hover:text-red-700 justify-between"
                onClick={() => handleDeleteTask(task.id)}
              >
                Clear
              </button>
            </div>
          ))
        : "No tasks yet please enter some"}
    </section>
  );
}
