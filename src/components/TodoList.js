import React, { useState } from "react";

function TodoList() {

  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]); 

  const handleAddTask = () => {
    if (task.trim()) {
      setTasks(prevTasks => [...prevTasks, task]);
      setTask("");
    }
  };

  const handleRemoveTask = (indexToRemove) => {
    setTasks(prevTasks => prevTasks.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div>
      {}
      <input
        type="text"
        value={task}
        onChange={e => setTask(e.target.value)}
        placeholder="Nhập"
      />
      <button onClick={handleAddTask}>Thêm</button>
      
      <ul>
        {tasks.map((t, i) => (
          <li key={i}>
            {t}
            <button onClick={() => handleRemoveTask(i)}>Xóa</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;