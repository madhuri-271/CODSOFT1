import { useEffect, useState } from "react";
import axios from "axios";

function ProjectList() {

  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {

    const res = await axios.get(
      "http://localhost:5050/projects"
    );

    setProjects(res.data);
  };

  const deleteProject = async (id) => {

    const confirmDelete =
      window.confirm("Delete this project?");

    if (!confirmDelete) return;

    await axios.delete(
      `http://localhost:5050/projects/${id}`
    );

    fetchProjects();
  };

  return (
    <div>

      <h2>All Projects</h2>

      {projects.map((project) => (
<div
  key={project._id}
  className="project-card"
>

          <h4>{project.name}</h4>

<p>
Description:
{project.description}
</p>

          <button
            onClick={() =>
              deleteProject(project._id)
            }
          >
            Delete Project
          </button>

          <hr />

        </div>

      ))}

    </div>
  );
}

export default ProjectList;