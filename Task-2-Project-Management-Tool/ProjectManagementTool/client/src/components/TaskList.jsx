import { useEffect, useState } from "react";
import axios from "axios";

function TaskList() {

    const [tasks, setTasks] = useState([]);
    const completedTasks =
    tasks.filter(
        task => task.status === "Completed"
    ).length;

const progress =
    tasks.length === 0
        ? 0
        : Math.round(
            (completedTasks / tasks.length) * 100
        );

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {

        const res = await axios.get(
            "http://localhost:5050/tasks"
        );

        setTasks(res.data);
    };

    const markCompleted = async (id) => {

        await axios.put(
            `http://localhost:5050/tasks/${id}`,
            {
                status: "Completed"
            }
        );

        fetchTasks();
    };
   const deleteTask = async (id) => {

    const confirmDelete =
        window.confirm(
            "Are you sure you want to delete this task?"
        );

    if (!confirmDelete) return;

    await axios.delete(
        `http://localhost:5050/tasks/${id}`
    );

    fetchTasks();
};

   
    return (
        <div>
<h2>
    Project Progress: {progress}%
</h2>
           <h3>Total Tasks: {tasks.length}</h3>

            {tasks.map((task) => (

             <div
  key={task._id}
  className="task-card"
>

                    <h4>{task.title}</h4>

                    <p>Assigned To: {task.assignedTo}</p>

                    <p>Deadline: {task.deadline}</p>

                   <p>
Status:
<span
style={{
color:
task.status === "Completed"
? "green"
: "orange"
}}
>
 {task.status}
</span>
</p>

                    <button
                        onClick={() =>
                            markCompleted(task._id)
                        }
                    >
                        Mark Completed
                    </button>
                    <button
    onClick={() =>
        deleteTask(task._id)
    }
>
    Delete Task
</button>

                    <hr />

                </div>

            ))}

        </div>
    );
}

export default TaskList;