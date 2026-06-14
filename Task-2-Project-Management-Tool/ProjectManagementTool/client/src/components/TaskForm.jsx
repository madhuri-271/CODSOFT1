import {useState} from "react";
import axios from "axios";

function TaskForm(){

const [title,setTitle]=useState("");
const [assignedTo,setAssignedTo]=useState("");
const [deadline,setDeadline]=useState("");

const saveTask = async()=>{

await axios.post(
"http://localhost:5050/tasks",
{
title,
assignedTo,
deadline,
status:"Pending"
}
);

alert("Task Added");
setTitle("");
setAssignedTo("");
setDeadline("");
value={title}
value={assignedTo}
value={deadline}
};

return(

<div>

<h2>Create Task</h2>

<input
placeholder="Task"
onChange={(e)=>setTitle(e.target.value)}
/>

<input
placeholder="Assign To"
onChange={(e)=>setAssignedTo(e.target.value)}
/>

<input
type="date"
onChange={(e)=>setDeadline(e.target.value)}
/>

<button onClick={saveTask}>
Add Task
</button>

</div>

);
}

export default TaskForm;