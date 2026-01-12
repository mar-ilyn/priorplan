import { createContext, useReducer, useContext, useEffect } from "react";
import { usersReducer, initialState } from "./usersreducer";

const UsersContext = createContext();

export function UsersProvider({ children }) {
  const [users, dispatch] = useReducer(usersReducer, initialState, (init) => {
    const saved = localStorage.getItem("users");
    return saved ? JSON.parse(saved) : init
  });

useEffect(() => {
  localStorage.setItem("users", JSON.stringify(users));
}, [users])

  return (
    <UsersContext.Provider value={{ users, dispatch }}>
      {children}
    </UsersContext.Provider>
  );
}

export function useUsers() {
  return useContext(UsersContext);
}
