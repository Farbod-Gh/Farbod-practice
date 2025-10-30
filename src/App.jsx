import { useState } from "react";
import Creating from "./Components/Creating";
import Landing from "./Components/Landing";
import SideBar from "./Components/SideBar";
import Projects from "./Components/Projects";
function App() {
  const [currentproject, setCurrentProject] = useState([]);
  const [creating, setCreating] = useState();
  const [created, setCreated] = useState();
  function handleProject(projectdata) {
    setCurrentProject((prev) => [...prev, projectdata]);
    setCreated(true);
    setCreating(false);
  }
  function handleView() {
    setCreated(true);
  }
  function handleDelete() {
    setCreated(false);
  }
  function handleCreat() {
    setCreating(true);
  }
  function handleCancel() {
    setCreating(false);
  }
  return (
    <>
      {creating ? (
        <Creating onCancel={handleCancel} onSave={handleProject} />
      ) : created ? (
        <Projects
          projects={currentproject}
          title={currentproject.title}
          description={currentproject.description}
          date={currentproject.date}
          onDelete={handleDelete}
        />
      ) : (
        <Landing onUse={handleCreat} />
      )}
      <SideBar
        onVeiw={handleView}
        projects={currentproject}
        title={currentproject?.title}
        onTap={handleCreat}
      />
    </>
  );
}

export default App;
