import { createContext, useReducer, useContext, useEffect } from "react";
import { calendarReducer, initialEvent } from "./calendarreducer";

const CalendarContext = createContext();

export function CalendarProvider({ children }) {
  const [events, dispatch] = useReducer(calendarReducer, initialEvent, (init) => {
    const saved = localStorage.getItem("events");
    return saved ? JSON.parse(saved) : init
  });

useEffect(() => {
  localStorage.setItem("events", JSON.stringify(events));
})

  return (
    <CalendarContext.Provider value={{ events, dispatch }}>
      {children}
    </CalendarContext.Provider>
  );
}

export function useCalendar() {
  return useContext(CalendarContext);
}
