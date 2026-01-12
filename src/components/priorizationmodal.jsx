import React, { useState } from "react";
import ReactModal from "react-modal";
import 'react-time-picker/dist/TimePicker.css';
import { LuCircleX } from "react-icons/lu";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

ReactModal.setAppElement("#root"); // necesario para accesibilidad

export default function PriorizationListModal({ isOpen, onClose, modalist, categoryselected, onDelete }) {
    if (!isOpen) return null;

    const categorylist = modalist.filter(task => task.category === categoryselected);

    const modalbg = categoryselected == "Importante y urgente" ? "bg-red-500 dark:bg-red-600" :
                    categoryselected == "Importante pero no urgente" ? "bg-yellow-500 dark:bg-yellow-500" :
                    categoryselected == "Urgente pero no importante" ? "bg-blue-500 dark:bg-blue-600" :
                    "bg-green-500 dark:bg-green-600";

  return (
    <ReactModal
      isOpen={isOpen}
      onRequestClose={onClose}
      className={`${modalbg} p-7 px-10 w-11/12 md:w-1/4 rounded shadow-md max-w-sm m-auto flex flex-col outline-none`}
      overlayClassName="fixed inset-0 bg-black/50 flex items-center justify-center"
    >
        <h2 className="text-xl font-bold text-slate-600 dark:text-gray-50">{categoryselected}:</h2>
          <ul className=""> 
            {categorylist.length !== 0 ? 
            (categorylist.map((t, i) => t.category !== "" ?
                (<li className="flex w-full justify-between items-center py-1 px-2 mr-2 my-4 bg-gray-100 text-slate-500 rounded-lg shadow-md font-bold dark:bg-slate-700 dark:text-slate-100" draggable key={i}>
                    <span className="break-words overflow-hidden">{t.task}</span>
                    <LuCircleX className="ml-2 flex-shrink-0 hover:text-red-500 hover:cursor-pointer" onClick={() => onDelete(t.id)} />
                </li>) : ""
            )) : <h2 className="w-full text-center mt-2 text-slate-500">No hay tareas</h2>}
          </ul>
    </ReactModal>
  );
}