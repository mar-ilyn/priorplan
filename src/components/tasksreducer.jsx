export const initialState = [
  {
    id: 1,
    title: "Tarea",
    path: "tarea",
    list: [
      { task: "Esta es una tarea", checked: false },
      { task: "Otra tarea", checked: false },
      { task: "Más tarea", checked: false },
    ],
  },
];

export function tasksReducer(state, action) {
  switch (action.type) {
    case "add_list":
      return [...state, {id: Date.now(), path: action.title.toLowerCase().replace(/\s+/g, '-'), title: action.title, list:[]}];

    case "add_task":
      return state.map((t) =>
        t.id === action.id ? { ...t, list: [...t.list, { task: action.task, checked: false }] }
        : t);

    case "toggle_check":
      return state.map((t) =>
        t.id === action.id ? {...t, list: t.list.map((item, li) => li === action.li ? { ...item, checked: !item.checked } : item),}
          : t);

    case "delete_task":
      return state.map((t) => t.id === action.id ? { ...t, list: t.list.filter((_, i) => i !== action.li) }
          : t);

    case "move_task":
      const newState = [...state];
      const ti = newState.findIndex(t => t.id === action.id);
      const newList = [...newState[ti].list];
      const [removed] = newList.splice(action.from, 1);
      newList.splice(action.to, 0, removed);
      newState[ti] = { ...newState[ti], list: newList };
      return newState;

    case "delete_tasks":
      console.log(action.payload)
      return state.filter(b => b.id !== action.payload);

    default:
      return state;
  }
}