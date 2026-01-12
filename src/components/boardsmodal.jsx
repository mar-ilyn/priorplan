import React, { useState } from "react";
import ReactModal from "react-modal";
import { useBoards } from "./boardscontext";

ReactModal.setAppElement("#root");

export default function NewBoardModal({ isOpen, onClose }) {
    if (!isOpen) return null;
    const [newlist, setNewList] = useState("")
    const { dispatch } = useBoards()

  return (
    <ReactModal
      isOpen={isOpen}
      onRequestClose={onClose}
      className="bg-white p-5 md:p-7 md:px-10 h-1/4 w-10/12 md:w-1/2 lg:1/4 rounded shadow-md max-w-sm mx-auto mt-20 flex flex-col dark:bg-slate-600 dark:text-slate-100"
      overlayClassName="fixed inset-0 z-50 bg-black/50 flex items-center justify-center"
    >
        <h2 className="text-xl font-bold capitalize">Nuevo tablero:</h2>
        <div className="mt-4 flex flex-col">
          <input type="text" name="nota" id="nota" placeholder="Tareas de la facultad..." className="border p-1 px-2 rounded-sm outline-none dark:bg-slate-700" autoComplete="off" value={newlist} onChange={e => setNewList(e.target.value)} />
        </div>
    
        <button
          className="mt-5 bg-purple hover:bg-lightpurple text-white px-4 py-2 rounded dark:bg-darkpurple dark:border-darkpurple dark:hover:bg-darklightpurple" onClick={() => {onClose(); dispatch({type: "add_list", title: newlist})} }>Crear</button>
    </ReactModal>
  );
}