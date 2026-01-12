import { createContext, useReducer, useContext, useEffect } from "react";
import { tasksReducer, initialState } from "./tasksreducer";

const TasksContext = createContext();

export function TasksProvider({ children }) {
  const [tasks, dispatch] = useReducer(tasksReducer, initialState, (init) => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : init
  });

useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
})

  return (
    <TasksContext.Provider value={{ tasks, dispatch }}>
      {children}
    </TasksContext.Provider>
  );
}

export function useTasks() {
  return useContext(TasksContext);
}
