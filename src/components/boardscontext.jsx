import { createContext, useReducer, useContext, useEffect } from "react";
import { boardsReducer, initialState } from "./boardsreducer";

const BoardsContext = createContext();

export function BoardsProvider({ children }) {
  const [boards, dispatch] = useReducer(boardsReducer, initialState, (init) => {
    const saved = localStorage.getItem("boards");
    return saved ? JSON.parse(saved) : init
  });

useEffect(() => {
  localStorage.setItem("boards", JSON.stringify(boards));
})

  return (
    <BoardsContext.Provider value={{ boards, dispatch }}>
      {children}
    </BoardsContext.Provider>
  );
}

export function useBoards() {
  return useContext(BoardsContext);
}
