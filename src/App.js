import React, { useState } from 'react'
import './App.css'

const App = () => {
  const [tasks, setTasks]=useState([])
  const [task, setTask]=useState("")

  const [editId, setEditId]=useState(null)
  const [editTaskText, setEditTaskText]=useState("")

  // add task
  const addTask = () => {
    if(task.trim() === "") return;
    setTasks([...tasks, {id: Date.now(), task, completed: false}]);
    setTask("");
  };

  // toggle complete
  const toggleComplete = (id) => {
    setTasks(tasks.map(t => t.id === id ? {...t, completed: !t.completed} : t));
  };

  // delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };  

  // start edit
  const startEdit = (id, currentText) => {
    setEditId(id);
    setEditTaskText(currentText);
  };

  // save edit
  const saveEdit = () => {
    setTasks(tasks.map(t => t.id === editId ? {...t, task: editTaskText} : t));
    setEditId(null);
    setEditTaskText("");
  };

  return (
    <div className='container'>
      <h1>To-Do List</h1>
      <div className='input-section'>
        <input
          type='text'
          placeholder='Enter a task'
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={addTask}>Add Task</button>
      </div>
      <ul>
        {tasks.map(t => (
          <li key={t.id} className={t.completed ? 'completed' : ''}> 
          {editId === t.id ? (
            <>
            <input
              type='text'
              value={editTaskText}
              onChange={(e) => setEditTaskText(e.target.value)}
            />
            <button onClick={saveEdit}>Save</button>
            </>
          ) : (
            <>
            <span onClick={() => toggleComplete(t.id)}>{t.task}</span>
            <button onClick={() => startEdit(t.id, t.task)}>Edit</button>
            <button onClick={() => deleteTask(t.id)}>Delete</button>
            </>
          )}
          </li>
        ))}
      </ul>
      </div>
  );
}

export default App