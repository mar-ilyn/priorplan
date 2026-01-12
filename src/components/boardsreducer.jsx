export const initialState = [
  {
    id: 1,
    title: "Board",
    path: "board",
    list: [
      {id: 1, task: "Esta es una tarea de ejemplo", phase: "todo"},
      {id: 2,task: "Otra tarea", phase: "doing"},
      {id: 3,task: "Más tarea", phase: "done"},
    ],
  },
];

export function boardsReducer(state, action) {
  switch (action.type) {
    case "add_list":
      return [...state, {id: Date.now(), path: action.title.toLowerCase().replace(/\s+/g, '-'), title: action.title, 
        list:[
            {id: 1, task: "Esta es una tarea de ejemplo", phase: "todo"},
            {id: 2, task: "Otra tarea", phase: "doing"},
            {id: 3, task: "Más tarea", phase: "done"}
      ]}];

    case "add_task":
      return state.map((b) =>
        b.id === action.id ? { ...b, list: [...b.list, { id:Date.now(), task: action.task, phase: "todo" }] }
        : b);

    case "delete_task":
      return state.map((b) => b.id === action.board_id ? { ...b, list: b.list.filter((t) => t.id !== action.task_id) }
          : b);

    case "move_task_phase":
      return state.map((b) => b.id === action.board_id ?  { ...b, list: b.list.map((t, i) => t.id == action.task_id ? { ...t, phase: action.newphase } : t)} : b);

    case "reorder_tasks":
      return state.map((b) => {
        if(b.id === action.id){
          const newList = [...b.list];
          const [removed] = newList.splice(action.from, 1);
          newList.splice(action.to, 0, removed);
          return { ...b, list: newList };}
    })

    case "delete_board":
      console.log(action.payload)
      return state.filter(b => b.id !== action.payload);


    default:
      return state;
  }
}