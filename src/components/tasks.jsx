import React, { useReducer, useState } from "react";
import { IoRemoveCircleSharp } from "react-icons/io5";
import { FaCheck } from "react-icons/fa";
import { useTasks } from "./taskscontext";
import { useParams } from "react-router-dom";

export default function Tasks() {
  const { tasks, dispatch } = useTasks();
  const [newTask, setNewTask] = useState("");
  const [itemDragged, setItemDragged] = useState(null);
  const { path } = useParams()

  const taskList = tasks.find(t => t.path == path)
  if (!taskList) {
    return <h1 className="text-red-500">Lista no encontrada: {path}</h1>;
  }


  const addTask = (id) => {
    if(newTask.trim() !== ""){
      dispatch({type: "add_task", id, task: newTask})
      setNewTask("");
    }
  }

  const handleDragStart = (li) => {
    setItemDragged(li);
  };

  const handleDrop = (id, li) => {
   dispatch({type: "move_task", id, from: itemDragged, to: li})
  };

  return (
    <>
      <div className="w-full h-screen bg-indigo-700 bg-opacity-35" key={taskList.id}>
        <h1 className="text-slate-600 dark:text-gray-50 inline-block my-10 w-full text-center text-3xl font-bold">{taskList.title}</h1>
        <div className="flex flex-col gap-5 md:ml-32 md:mr-10 items-center">
          <div className="flex items-center justify-center gap-2 w-4/5  md:w-2/4 lg:w-1/3">
              <input type="text" className="w-full bg-gray-100 px-4 py-2 rounded outline-none shadow-xl border-2 border-lightpurple focus:border-white dark:bg-slate-700 dark:border-transparent dark:text-slate-100" value={newTask} onChange={(e) => setNewTask(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addTask(taskList.id)} />
              <button className="bg-purple border-2 border-purple hover:bg-lightpurple text-white px-4 py-2 rounded dark:bg-darkpurple dark:border-darkpurple dark:hover:bg-darklightpurple" onClick={() => addTask(taskList.id)}>Agregar</button>
          </div>
          <ul className="w-11/12 md:w-2/3"> 
              {taskList.list.map((l, li) => 
                <li className="bg-gray-100 px-4 py-2 mb-4 rounded font-bold flex justify-between items-center shadow dark:bg-slate-700 dark:text-slate-100" draggable onDragStart={() => handleDragStart(li)} onDragOver={(e) => e.preventDefault()} onDrop={() => handleDrop(taskList.id, li)} key={li}>
                  <h2 className={`flex-1 break-words overflow-hidden mr-2 md:mr-4 ${l.checked ? "line-through decoration-2" : ""}`}>
                    {l.task}
                  </h2>
                  <div className="flex gap-4 items-center">
                      <label className="cursor-pointer">
                          <input type="checkbox" className="hidden peer" checked={l.checked} onChange={() => dispatch({type: "toggle_check", id: taskList.id, li})} />
                          <div className="w-7 h-7 rounded border-2 border-gray-400 hover:border-green-500 peer-checked:bg-purple-600 peer-checked:border-green-500 transition">
                            <FaCheck className={`${l.checked ? "text-green-500 h-full mx-auto" : "hidden"}`} />
                          </div>
                      </label>
                      <IoRemoveCircleSharp className="h-full w-7 text-red-400 hover:cursor-pointer hover:text-red-500" onClick={() => dispatch({type: "delete_task", id: taskList.id, li})} />
                  </div>
                </li>
                )}
          </ul>
        </div>
      </div>

    </>);
}
