


import { useState, useEffect } from "react";

function App() {
  
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  
  const addTask = () => {
    if (task.trim() ==="") return;
    setTasks([...tasks, task]);
    setTask("");
  };

  const deleteTask = (index) => {
    const newTasks =tasks.filter((_,i)=> i !==index);
    setTasks(newTasks);
  };
 
useEffect(()=>{
  const saved = JSON.parse(localStorage.getItem("tasks"));
  if (saved) setTasks(saved);
},[]);

useEffect(()=> {
  localStorage.setItem("tasks",JSON.stringify(tasks));
},[tasks]);


  return (
    <div className="app">
      <h1>My to-do list app</h1>
      <input
      type="text"
      value={task}
      onChange={(e)=> setTask(e.target.value)}
      placeholder="enter a task"/>
      <button onClick={addTask}>Add</button>
      <ul>
        {tasks.map((t,i)=>(
          <li key={i}>
            {t}{" "}
            <button  onClick={() => deleteTask(i)}>❌</button>
          </li>
        ))}
      </ul>
      </div>
  );
}
export default App;


