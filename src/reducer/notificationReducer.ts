const initialState = {
  message: "",
};

export default function notificationReducer(state = initialState, action: any) {
  switch (action.type) {
    case "SHOW_NOTIFICATION":
      return Object.assign({}, state, { message: action.payload });

    case "CLEAR_NOTIFICATION":
      return Object.assign({}, state, { message: "" });

    default:
      return state;
  }
}
