import React, { useState, useEffect } from 'react'
import { LuCircleX } from "react-icons/lu";
import PriorizationListModal from './priorizationmodal';
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

export const Prior = () => {
    const [tasks, setTasks] = useState(() => {
      const saved = localStorage.getItem("priorTasks");
      return saved ? JSON.parse(saved) : [
          { id: 1, task: "Tarea 1", ordered: false, category: "" },
          { id: 2, task: "Tarea 2", ordered: false, category: "" },
          { id: 3, task: "Tarea 3", ordered: false, category: "" },
        ];
    });
    useEffect(() => {
      localStorage.setItem("priorTasks", JSON.stringify(tasks));
    })
  
    const [newTask, setNewTask] = useState("");
    const [modalsOpen, setModalsOpen] = useState({impurg: false, impnurg: false, urgnimp: false, nurgnimp: false})
    const initialModals = {
      impurg: false,
      impnurg: false,
      urgnimp: false,
      nurgnimp: false,
    };

    const unassignedTasks = tasks.filter(t => t.category === "");

    const openCategory = modalsOpen.impurg ? "Importante y urgente" :
                        modalsOpen.impnurg ? "Importante pero no urgente" :
                        modalsOpen.urgnimp ? "Urgente pero no importante" :
                        modalsOpen.nurgnimp ? "Ni urgente ni importante" :
                        null;
    
      const handleInputChange = (event) => {
        setNewTask(event.target.value);
      }
    
       const addTask = () => {
        if (newTask.trim() !== "") {
          setTasks((t) => [
            ...t,
            { id: Date.now(), task: newTask, ordered: false, category: "" },
          ]);
          setNewTask("");
        }
      };

      const handleDragEnd = (result) => {
        if (!result.destination) return;

        const { draggableId, destination } = result;

        setTasks((prev) =>
          prev.map((t) =>
            t.id.toString() === draggableId
              ? { ...t, category: destination.droppableId }
              : t
          )
        );
      };


      const deleteTask = (id) => {
        const filteredTasks = tasks.filter(t => t.id !== id)
        setTasks(filteredTasks)
        }

  return (
    <div className="w-full min-h-screen bg-indigo-700 bg-opacity-35 font-bold">
          <h1 className="text-slate-600 dark:text-gray-50 inline-block p-5 md:py-10 w-full text-center text-3xl">Priorización de actividades</h1>
          <div className="flex flex-col gap-5 md:ml-32 md:mr-10 items-center">
            <div className="flex items-center justify-center gap-2 w-4/5 md:w-2/4 lg:w-1/3">
                <input type="text" className="w-full text-slate-600 bg-gray-100 px-2 py-1 rounded outline-none shadow-xl border-2 border-lightpurple focus:border-white dark:bg-slate-700 dark:border-transparent dark:text-slate-100" value={newTask} onKeyDown={(e) => e.key === "Enter" && add()} onChange={handleInputChange} />
                <button className="bg-purple border-2 border-purple hover:bg-lightpurple text-white px-2 py-1 rounded dark:bg-darkpurple dark:border-darkpurple dark:hover:bg-darklightpurple" onClick={addTask}>Agregar</button>
            </div>
            <DragDropContext onDragEnd={handleDragEnd}>
              <Droppable droppableId="tasks">
                {(provided) => (
                  <ul className="w-fit" {...provided.droppableProps} ref={provided.innerRef}> 
                      {unassignedTasks.length ? (
                          unassignedTasks.map((t, i) => (
                            <Draggable
                              key={t.id}
                              draggableId={t.id.toString()}
                              index={i}
                            >
                              {(provided) => (
                                <li
                                  ref={provided.innerRef}
                                  {...provided.draggableProps}
                                  {...provided.dragHandleProps}
                                  className="flex justify-between items-center py-1 px-4 mx-2 mb-4 bg-gray-100 text-slate-600 rounded-lg shadow-md dark:bg-slate-700 dark:text-slate-100"
                                >
                                  {t.task}
                                  <LuCircleX
                                    className="hover:text-red-500 cursor-pointer ml-2"
                                    onClick={(e) => {
                                      e.stopPropagation(); // 🔴 evita conflictos con drag
                                      deleteTask(t.id);
                                    }}
                                  />
                                </li>
                              )}
                            </Draggable>
                          ))
                        ) : (
                          <h2 className="w-full text-center">No hay tareas</h2>
                        )}
                        {provided.placeholder}
                  </ul>
                   )}
               </Droppable>
              <div className="w-11/12 md:w-2/3 flex justify-between gap-2 md:gap-10 text-white text-center mb-5">
              <div className='flex flex-1 md:flex-row flex-col justify-between gap-2 md:gap-10'>
                 <Droppable droppableId="Importante y urgente">
                  {(provided) => (
                    <div  ref={provided.innerRef} {...provided.droppableProps} className='flex-1 px-10 py-14 bg-red-500 rounded-lg cursor-pointer dark:bg-red-600' onClick={() => setModalsOpen(prevmodals => ({ ...prevmodals, impurg: true }))} >Importante y urgente</div>
                  )}
                 </Droppable>
                 <Droppable droppableId="Importante pero no urgente">
                  {(provided) => (
                    <div ref={provided.innerRef} {...provided.droppableProps} className='flex-1 px-10 py-14 bg-yellow-400 rounded-lg cursor-pointer dark:bg-yellow-500' onClick={() => setModalsOpen(prevmodals => ({ ...prevmodals, impnurg: true }))} >Importante pero no urgente</div>
                  )}
                 </Droppable>
              </div>
              <div className='flex flex-1 md:flex-row flex-col justify-between gap-2 md:gap-10'>
                <Droppable droppableId="Urgente pero no importante">
                  {(provided) => (
                    <div ref={provided.innerRef} {...provided.droppableProps} className='flex-1 px-10 py-14 bg-blue-500 rounded-lg cursor-pointer dark:bg-blue-600' onClick={() => setModalsOpen(prevmodals => ({ ...prevmodals, urgnimp: true }))} >Urgente pero no importante</div>
                  )}
                 </Droppable>
                 <Droppable droppableId="Ni urgente ni importante">
                  {(provided) => (
                    <div ref={provided.innerRef} {...provided.droppableProps} className='flex-1 px-10 py-14 bg-emerald-400 rounded-lg cursor-pointer dark:bg-emerald-500' onClick={() => setModalsOpen(prevmodals => ({ ...prevmodals, nurgnimp: true }))} >Ni urgente ni importante</div>
                  )}
                 </Droppable>
                  <PriorizationListModal isOpen={openCategory} onClose={() => setModalsOpen(initialModals)} modalist={tasks} categoryselected={openCategory} onDelete={deleteTask} />
              </div> 
              </div>
              </DragDropContext>
          </div>
        </div>
  )
}
