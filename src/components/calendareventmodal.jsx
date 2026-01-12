import React, { useState } from "react";
import ReactModal from "react-modal";
import 'react-time-picker/dist/TimePicker.css';
import { MdEdit } from "react-icons/md";
import { IoTimeOutline } from "react-icons/io5";
import { FaRegTrashCan } from "react-icons/fa6";
import { FaRegCalendarCheck } from "react-icons/fa6";
import { useCalendar } from "./calendarcontext";

ReactModal.setAppElement("#root"); // necesario para accesibilidad

export default function CalendarEventModal({ isOpen, onClose, selEvent, selDate, onEdit }) {
  const { dispatch} = useCalendar()
  const [time, setTime] = useState('10:00');
  const fullDateTime = new Date(selDate);
  const [hours, minutes] = time.split(":");
  fullDateTime.setHours(hours, minutes);

  if (!isOpen || !selEvent) {
    return null;
  }

  return (
    <ReactModal
      isOpen={isOpen}
      onRequestClose={onClose}
      className="bg-white p-7 pb-7 px-7 w-4/5 md:w-1/2 lg:1/4 rounded shadow-md max-w-sm mx-auto mt-20 flex flex-col outline-none dark:bg-slate-600 dark:text-slate-100"
      overlayClassName="fixed inset-0 bg-black/50 flex items-center justify-center"
    >
      <div className="flex flex-col gap-2">
          <h2 className="text-xl font-bold">Evento:</h2>
          <p className="text-lg font-bold">{selEvent.extendedProps.descripcion}</p>
          <div className="flex gap-5">
            <p className="text-lg flex gap-1 items-center font-bold"><FaRegCalendarCheck />{new Date(selEvent.start).toLocaleDateString()}</p>
            <p className="text-lg flex gap-1 items-center font-bold" ><IoTimeOutline /> {new Date(selEvent.start).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
          </div>
          <div className="w-full flex justify-between">
            <button onClick={() => {onClose(); dispatch({type: "delete_event", id: selEvent.id})}} className="mt-5 bg-red-600 hover:bg-red-500 text-white px-2 py-1 rounded w-fit flex gap-2 items-center justify-end dark:bg-red-800 dark:hover:bg-red-700 font-bold"><FaRegTrashCan />Eliminar</button>
            <button onClick={() => {onClose(); onEdit(selEvent)}} className="mt-5 bg-purple hover:bg-lightpurple text-white px-2 py-1 rounded w-fit flex gap-2 items-center justify-end dark:bg-darkpurple dark:border-darkpurple dark:hover:bg-darklightpurple font-bold"><MdEdit />Editar</button>
          </div>
      </div>
    </ReactModal>
  );
}
