import { useState } from "react";
import axios from "axios";

function ProjectForm() {

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");

    const saveProject = async () => {

        await axios.post(
            "http://localhost:5050/projects",
            {
                name,
                description
            }
        );

        alert("Project Created");

        setName("");
        setDescription("");

        window.location.reload();
    };

    return (
        <div>

            <h2>Create Project</h2>

            <input
                value={name}
                placeholder="Project Name"
                onChange={(e) =>
                    setName(e.target.value)
                }
            />

            <input
                value={description}
                placeholder="Description"
                onChange={(e) =>
                    setDescription(e.target.value)
                }
            />

            <button onClick={saveProject}>
                Create
            </button>

        </div>
    );
}

export default ProjectForm;