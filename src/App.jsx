import { useState } from "react";
import Creating from "./Components/Creating";
import Landing from "./Components/Landing";
import SideBar from "./Components/SideBar";
import Projects from "./Components/Projects";

function App() {
  const [projects, setProjects] = useState([]);
  const [currentProjectId, setCurrentProjectId] = useState(null);
  const [createMode, setCreateMode] = useState(false);

  const currentProject = projects.find(
    (project) => project.id === currentProjectId
  );

  const handleDeleteProject = (id) => {
    setProjects((state) => {
      const newState = [...state];
      return newState.filter((p) => p.id !== id);
    });
  };

  const handleUpdateProject = (project) => {
    setProjects((state) => {
      const newState = [...state];
      return newState.map((proj) => (proj.id === project.id ? project : proj));
    });
  };
  const onProjectSelect = (id) => {
    setCurrentProjectId(id);
    setCreateMode(false);
  };

  const handleCreateProject = (project) => {
    const id = Math.random();
    setProjects((state) => [...state, { ...project, id }]);
    setCurrentProjectId(id);
    setCreateMode(false);
  };

  return (
    <div className="flex pt-10 h-full">
      <SideBar
        currentProjectId={currentProjectId}
        onProjectSelect={onProjectSelect}
        projects={projects}
        onAddProject={() => {
          setCreateMode(true), setCurrentProjectId(null);
        }}
      />
      <div className="grow shrink p-6">
        {createMode ? (
          <Creating
            onCancel={() => setCreateMode(false)}
            onSave={handleCreateProject}
          />
        ) : currentProject ? (
          <Projects
            currentProject={currentProject}
            onDeleteProject={handleDeleteProject}
            onUpdateProject={handleUpdateProject}
          />
        ) : (
          <Landing onAddProject={() => setCreateMode(true)} />
        )}
      </div>
    </div>
  );
}

export default App;
