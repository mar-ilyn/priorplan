import React, { useEffect, useState } from "react";
import ReactModal from "react-modal";
import TimePicker from 'react-time-picker';
import 'react-time-picker/dist/TimePicker.css';
import { useCalendar } from "./calendarcontext";
import { useForm } from "react-hook-form";

ReactModal.setAppElement("#root"); // necesario para accesibilidad

export default function CalendarModal({ isOpen, onClose, date, selEvent, selDate, isEditing }) {
  const {events, dispatch} = useCalendar()
  const [sinHorario, setSinHorario] = useState(false)
  const [time, setTime] = useState('10:00');
  const colors = [{color:"red", hex:'#FF5733'}, {color:"green", hex:'#60eb85'}, {color:"blue", hex:'#3357FF'}, {color:"yellow", hex:'#eefa2f'}, {color:"pink", hex:'#f54cbf'}, {color:"violet", hex:'#b45ffa'}]
  const fullDateTime = new Date(selDate || selEvent?.start);
  const [hours, minutes] = time.split(":");
  fullDateTime.setHours(hours, minutes);

  const { register, handleSubmit, setValue, reset, formState: { errors }, watch,} = useForm({
    defaultValues: { title: "", description: "", color: "" },
  });
  const selectedColor = watch("color");

  useEffect(() => {
    if (isEditing && selEvent) {
      reset({ title: selEvent.title || "",
        description: selEvent.extendedProps?.descripcion || "",
        color: selEvent.extendedProps?.color || "",});

      const eventDate = new Date(selEvent.start);
      setTime(eventDate.toTimeString().slice(0, 5));
    } else {
      reset({ title: "", description: "", color: "" });
      setTime("10:00");
    }
  }, [isEditing, selEvent, reset]);

  const handleSave = (data) => {
    const y = fullDateTime.getFullYear();
    const m = String(fullDateTime.getMonth() + 1).padStart(2, '0');
    const d = String(fullDateTime.getDate()).padStart(2, '0');
    const localDateOnly = `${y}-${m}-${d}`;

    const startValue = sinHorario ? localDateOnly : fullDateTime.toISOString();

    console.log(sinHorario)
    if(isEditing){
      dispatch({id:selEvent.id, type: "edit_event", title: data.title, start: startValue, allDay: sinHorario, description: data.description, color: data.color, sinHorario})
    }
    else { dispatch({type: "add_event", title: data.title, start: sinHorario ? fullDateTime.toISOString().split("T")[0] : fullDateTime.toISOString(), allDay: sinHorario, description: data.description, color: data.color, sinHorario});
    }
    onClose(); 
    setTime("10:00");
    setSinHorario(false)
  };  


  return (
    <ReactModal
      isOpen={isOpen}
      onRequestClose={onClose}
      className="bg-white p-7 pb-7 px-7 w-4/5 md:w-1/2 lg:1/4 rounded shadow-md max-w-sm mx-auto mt-20 flex flex-col outline-none dark:bg-slate-600 dark:text-slate-100"
      overlayClassName="fixed inset-0 bg-black/50 z-50 flex items-center justify-center"
    >
    <h2 className="text-xl font-bold capitalize">{date}</h2>
    <form className="w-full font-bold" onSubmit={handleSubmit(handleSave)}>
          <div className="mt-4 flex flex-col">
            <label htmlFor="nota" className="text-lg">Titulo:</label>
            <input type="text" name="nota" id="nota" placeholder="Reunion..." autoComplete="off" className="p-1 px-2 rounded-sm outline-none border-2 border-gray-200 focus:border-gray-400 dark:bg-slate-700 dark:border-gray-400 dark:focus:border-gray-200" {...register("title", { required: "El título es obligatorio" })} />
            {errors.title && <p className="text-red-500 pl-2">{errors.title.message}</p>}
          </div>
          <div className="mt-4 flex flex-col">
            <label htmlFor="nota" className="text-lg">Descripción:</label>
            <input type="text" name="nota" id="nota" placeholder="Reunion de trabajo..." autoComplete="off" className="p-1 px-2 rounded-sm outline-none border-2 border-gray-200 focus:border-gray-400 dark:bg-slate-700 dark:border-gray-400 dark:focus:border-gray-200" {...register("description", { required: "La descripción es obligatoria" })} />
          </div>
          {errors.description && <p className="text-red-500 pl-2">{errors.description.message}</p>}
          <div className="mt-4">
            <h2 htmlFor="horario" className="text-lg">Horario:</h2>
            <div className="flex gap-5 items-center">
                <div className="custom-time-picker outline-none border-none">
                <TimePicker onChange={setTime} value={time} disableClock={true} format="HH:mm" clearIcon={null}
                  className={`border-white outline-white py-5 p-1 text-gray-700 ${sinHorario ? "text-gray-400" : "text-gray-700"} dark:text-slate-100 font-bold`}/>
              </div>
            <div className={` text-white px-2 py-1 rounded cursor-pointer ${sinHorario ? "bg-lightpurple" : "bg-purple hover:bg-lightpurple"} dark:bg-darkpurple dark:border-darkpurple dark:hover:bg-darklightpurple`} onClick={() => setSinHorario(!sinHorario)}>Sin horario</div>
            </div>
          </div>
          <div className="mt-4 flex flex-col">
            <label className="text-lg mb-2">Marcar evento con un color:</label>
            <div className="flex justify-between mx-2">
              {colors.map((color) =>
              (<button key={color.hex} type="button" className={`w-8 h-8 rounded-full shadow-md transition-all ${color.color === selectedColor  ? "scale-125" : "hover:scale-125"} `} style={{ backgroundColor: color.hex }} onClick={() => setValue("color", color.color, { shouldValidate: true })} aria-label={`Color ${color.color}`}/>)
            )}
            </div>
          </div>
      
          <button type="submit" className="w-full mt-5 bg-purple hover:bg-lightpurple text-white px-4 py-2 rounded dark:bg-darkpurple dark:border-darkpurple dark:hover:bg-darklightpurple"> {isEditing ? "Guardar cambios" : "Anotar"}</button>
      </form>
    </ReactModal>
  );
}
