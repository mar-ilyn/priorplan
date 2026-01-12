export const initialState = [
  {
    id: 1,
    name: "user1",
    email:"user1@gmail.com",
    password: "1234",
    imagename: "profile.webp",
    imagefile: "",
  },
];

export function usersReducer(state, action) {
  switch (action.type) {
    case "add_user":
      return [...state, {id: Date.now(), name: action.name, email: action.email, password: action.password, imagename: action.imagename, imagefile: action.imagefile}];

    case "edit_user":
      return state.map((u) =>
        u.id === action.id ? { ...u, name: action.name, password: action.password, imagename: action.imagename || u.imagename, imagefile: action.imagefile || u.imagefile}
        : u);

    default:
      return state;
  }
}