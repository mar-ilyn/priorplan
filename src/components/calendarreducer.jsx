export const initialEvent = [
  {
    id: '1',
    title: 'Reunión importante',
    start: '2025-08-25T10:00:00',
    className: 'hover:bg-red-500 bg-red-500 bg-opacity-40 text-white border-l-8 border-red-500 pl-1',
    editable: true,
    extendedProps: {
      descripcion: 'Reunión con el equipo de marketing',
      prioridad: 'alta',
      color: "rojo"
    },},
];

const colorMap = {
  red: "hover:bg-red-500 hover:bg-opacity-60 bg-red-500 border-red-500",
  green: "hover:bg-green-500 hover:bg-opacity-60 bg-green-500 border-green-500",
  blue: "hover:bg-blue-500 hover:bg-opacity-60 bg-blue-500 border-blue-500",
  yellow: "hover:bg-yellow-500 hover:bg-opacity-60 bg-yellow-500 border-yellow-500",
  pink: "hover:bg-pink-500 hover:bg-opacity-60 bg-pink-500 border-pink-500",
  violet: "hover:bg-violet-500 hover:bg-opacity-60 bg-violet-500 border-violet-500",
};

export function calendarReducer(state, action) {
  switch (action.type) {
    case "add_event":
      console.log(action.start, action.sinHorario)
    const color = colorMap[action.color];
      return [...state, {id: Date.now(), title: action.title, start: action.start, allDay: !!action.sinHorario, className:`${color} bg-opacity-20 text-white border-l-8 pl-1 font-bold`, editable: true,
        extendedProps: {
            descripcion: action.description,
            prioridad: 'alta',
            color: action.color,
            sinHorario: action.sinHorario,
            },
      }];

    case "delete_event":
      return state.filter((ev) => String(ev.id) !== action.id);

    case "edit_event":
      const editcolor = colorMap[action.color];
      return state.map((ev) => String(ev.id) == action.id ? {...ev, title: action.title, start: action.start, allDay: !!action.sinHorario, className:`${editcolor} bg-opacity-40 text-white border-l-8 pl-1`, editable: true,
        extendedProps: {
            descripcion: action.description,
            prioridad: 'alta',
            color: action.color,
            sinHorario: action.sinHorario,
            },} : ev) 

    default:
      state
  }
}