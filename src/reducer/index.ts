import { combineReducers } from "redux";
import productReducer from "./productReducer";
import cartReducer from "./cartReducer";
import notificationReducer from "./notificationReducer";

const rootReducer = combineReducers({
  productState: productReducer,
  cartState: cartReducer,
  notificationState: notificationReducer,
});

export default rootReducer;
