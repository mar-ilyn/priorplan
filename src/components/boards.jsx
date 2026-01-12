import React, { useState } from "react";
import { LuCircleX } from "react-icons/lu";
import { useBoards } from "./boardscontext";
import { useParams } from "react-router-dom";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

export default function Boards() {
  const { boards, dispatch } = useBoards();
  const [newTask, setNewTask] = useState("");
  const { path } = useParams();

  const boardsTasks = boards.find((t) => t.path === path);
  if (!boardsTasks) {
    return <h1 className="text-red-500">Lista no encontrada: {path}</h1>;
  }

  const add = (id) => {
    if (newTask.trim() !== "") {
      dispatch({ type: "add_task", id, task: newTask });
      setNewTask("");
    }
  };

  const handleDragEnd = (result) => {
    const { source, destination, draggableId } = result;

    if (!destination) return; // no se soltó en ningún lado
    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) {
      return; // misma posición
    }

    // columna de destino = phase
    const newphase = destination.droppableId;
    dispatch({
      type: "move_task_phase",
      newphase,
      task_id: parseInt(draggableId),
      board_id: boardsTasks.id,
    });
  };

  const columns = {
    todo: {
      title: "Pendiente",
      tasks: boardsTasks.list.filter((t) => t.phase === "todo"),
    },
    doing: {
      title: "En progreso",
      tasks: boardsTasks.list.filter((t) => t.phase === "doing"),
    },
    done: {
      title: "Terminado",
      tasks: boardsTasks.list.filter((t) => t.phase === "done"),
    },
  };

  return (
    <div className="w-full min-h-screen md:h-screen md:pl-56 md:pr-36 bg-indigo-700 bg-opacity-35">
      <h1 className="text-gray-50 py-5 md:py-10 w-full text-center text-3xl font-bold">
        Tablero
      </h1>
      <div className="flex flex-col py-5 gap-5 items-center text-gray-100 md:rounded-lg bg-lightpurple bg-opacity-50 border-indigo-200 border-2 border-opacity-80 h-4/5 dark:bg-opacity-40 dark:bg-darkpurple">
        <h2 className="mt-5 text-xl font-bold">{boardsTasks.title}</h2>
        <div className="flex items-center justify-center gap-2 w-4/5 md:w-1/3">
          <input
            type="text"
            className="w-full text-slate-600 bg-gray-100 px-2 py-1 rounded outline-none shadow-xl border-2 border-lightpurple focus:border-white dark:bg-slate-700 dark:border-transparent dark:text-slate-100"
            value={newTask}
            onKeyDown={(e) => e.key === "Enter" && add(boardsTasks.id)}
            onChange={(e) => setNewTask(e.target.value)}
          />
          <button
            className="bg-purple border-2 border-purple hover:bg-lightpurple text-white px-2 py-1 rounded dark:bg-darkpurple dark:border-darkpurple dark:hover:bg-darklightpurple"
            onClick={() => add(boardsTasks.id)}
          >
            Agregar
          </button>
        </div>

        <DragDropContext onDragEnd={handleDragEnd}>
          <div className="flex flex-col md:flex-row gap-2 md:gap-10 mt-2 px-2 md:px-14 justify-between w-full h-4/6">
            {Object.entries(columns).map(([phase, column]) => (
              <Droppable droppableId={phase} key={phase}>
                {(provided) => (
                  <div
                    className="flex-1 rounded-t-sm shadow"
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                  >
                    <h3 className="w-full pl-4 py-2 bg-orange-400 rounded-t-md font-bold dark:bg-orange-600">
                      {column.title}
                    </h3>
                    <ul className="bg-orange-200 bg-opacity-80 md:h-full rounded-b-md md:p-2 py-4 dark:bg-orange-400 dark:bg-opacity-60">
                      {column.tasks.length === 0 ? (
                        <li className="px-2 text-white text-center">
                          No hay tareas en esta columna
                        </li>
                      ) : (
                        column.tasks.map((task, index) => (
                          <Draggable
                            key={task.id}
                            draggableId={task.id.toString()}
                            index={index}
                          >
                            {(provided) => (
                              <li
                                className="flex justify-between items-center py-1 px-2 mx-2 mb-4 bg-gray-100 text-slate-600 rounded-lg shadow-md dark:bg-slate-700 dark:text-slate-100"
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                              >
                                {task.task}
                                <LuCircleX
                                  className="hover:text-red-500 hover:cursor-pointer"
                                  onClick={() =>
                                    dispatch({
                                      type: "delete_task",
                                      board_id: boardsTasks.id,
                                      task_id: task.id,
                                    })
                                  }
                                />
                              </li>
                            )}
                          </Draggable>
                        ))
                      )}
                      {provided.placeholder}
                    </ul>
                  </div>
                )}
              </Droppable>
            ))}
          </div>
        </DragDropContext>
      </div>
    </div>
  );
}