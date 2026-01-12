import React, { useState } from "react";
import ReactModal from "react-modal";
import { useTasks } from "./taskscontext";
import { useNavigate, useParams } from "react-router-dom";

ReactModal.setAppElement("#root"); 

export default function DeleteTasksModal({ isOpen, onClose, taskId }) {
    if (!isOpen) return null;
    const { dispatch } = useTasks()
    const { path } = useParams();
    const navigate = useNavigate();

  return (
    <ReactModal
      isOpen={isOpen}
      onRequestClose={onClose}
      className="bg-white p-5 md:p-7 md:px-10 h-1/3 w-10/12 md:w-1/2 lg:1/4 rounded shadow-md max-w-sm mx-auto mt-20 flex flex-col dark:bg-slate-600 dark:text-slate-100"
      overlayClassName="fixed inset-0 bg-black/50 flex items-center justify-center"
    >
        <h2 className="text-xl font-bold">Desea eliminar este cuadro de tareas?</h2>
    
        <button
          className="mt-5 bg-purple hover:bg-lightpurple text-white px-4 py-2 rounded dark:bg-darkpurple dark:border-darkpurple dark:hover:bg-darklightpurple" 
          onClick={() => {onClose(); dispatch({type: "delete_tasks", payload: taskId}); if(path){navigate("/calendario")} } }>Eliminar</button>
          <button
          className="mt-5 bg-purple hover:bg-lightpurple text-white px-4 py-2 rounded dark:bg-darkpurple dark:border-darkpurple dark:hover:bg-darklightpurple" 
          onClick={() => {onClose();} }>Cancelar</button>
    </ReactModal>
  );
}