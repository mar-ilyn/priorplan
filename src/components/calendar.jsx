import React, { useState, useEffect } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import esLocale from "@fullcalendar/core/locales/es";
import CalendarModal from "./calendarmodal";
import { useCalendar } from "./calendarcontext";
import CalendarEventModal from "./calendareventmodal";


export default function Calendar() {
  const {events} = useCalendar();
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [modalEventIsOpen, setModalEventIsOpen] = useState(false);
  const [clickedDate, setClickedDate] = useState("");
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [selectedDate, setSelectedDate] = useState(null)
  const [isEditing, setIsEditing] = useState(false);
  const [view, setView] = useState("dayGridMonth")

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setView("timeGridWeek")
      } else {
        setView("dayGridMonth")
      }
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])


  const handleDateClick = (info) => {
    const clickedDate = info.date;
    const calendarDate = info.view.currentStart;

    const clickedMonth = clickedDate.getMonth();
    const visibleMonth = calendarDate.getMonth();
    

    const eventsOnDate = events.filter(event =>
      event.start !== undefined && event.start.startsWith(clickedDate)
    );
    
    if (eventsOnDate.length >= 5) {
      alert('Máximo 5 eventos por día');
      return;
    }

    if (clickedMonth !== visibleMonth) {
      return;
    }

    setSelectedDate(clickedDate);
    setModalIsOpen(true);
    setClickedDate(clickedDate.toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
    )
    };

  const handleEventClick = (info) => {
    setSelectedEvent(info.event);
    setModalEventIsOpen(true)
    setClickedDate(info.event.start.toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
    )
    };

  return (
    <div className="w-full h-screen bg-indigo-700 bg-opacity-35 md:pr-20 lg:pr-10">
      <h1 className="text-gray-50 inline-block z-10 relative top-7 w-full text-center text-3xl font-bold">Calendario</h1>
      <div className="md:ml-32 md:mt-14 mt-10 p-4 md:p-7 w-full md:w-11/12 md:h-[85vh] h-[80vh] text-white md:rounded-lg bg-purple bg-opacity-50 text-sm text-wrap md:text-lg border-indigo-200 border-2 border-opacity-80 capitalize dark:bg-opacity-40 dark:bg-darkpurple flex gap-4">
        <FullCalendar
        plugins={[dayGridPlugin, interactionPlugin, timeGridPlugin]}
        initialView={view}
        headerToolbar={{
          start: "title",
          center: "dayGridMonth,timeGridWeek,timeGridDay",
          right: "prev,next today",
        }}

        events={events}
        eventClassNames="border-l-8"
        eventClick={handleEventClick}
        eventColor="none"
        eventTimeFormat={{
          hour: '2-digit',
          minute: '2-digit',
          hour12: false
        }}

        fixedWeekCount={false}
        dateClick={handleDateClick}
        locale={esLocale}
        height="100%"
        />

        <CalendarModal
          isOpen={modalIsOpen}
          onClose={() => {setModalIsOpen(false); setIsEditing(false); setSelectedEvent(null)}}
          date={clickedDate}
          selDate={selectedDate}
          isEditing={isEditing}
          selEvent={selectedEvent}
        />
        <CalendarEventModal
          isOpen={modalEventIsOpen}
          onClose={() => {setModalEventIsOpen(false); isEditing ? "" : setSelectedEvent(null)}}
          date={clickedDate}
          selEvent={selectedEvent}
          selDate={selectedDate}
          onEdit={(event) => {setModalEventIsOpen(false); setSelectedEvent(event); setModalIsOpen(true); setIsEditing(true)}}
        />
      </div>
    </div>
  );
}
