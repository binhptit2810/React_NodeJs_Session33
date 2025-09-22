// Load giỏ hàng từ localStorage
const loadCart = () => {
  const data = localStorage.getItem("cart");
  return data ? JSON.parse(data) : [];
};

const initialState = {
  cart: loadCart(),
};

export default function cartReducer(state = initialState, action: any) {
  switch (action.type) {
    case "ADD_TO_CART": {
      const item = action.payload;
      const existItem = state.cart.find((x: any) => x.id === item.id);

      let updatedCart;
      if (existItem) {
        updatedCart = state.cart.map((x: any) =>
          x.id === item.id ? { ...x, quantity: x.quantity + 1 } : x
        );
      } else {
        updatedCart = state.cart.concat({ ...item, quantity: 1 });
      }

      localStorage.setItem("cart", JSON.stringify(updatedCart));
      return { cart: updatedCart };
    }

    case "UPDATE_QUANTITY": {
      const updatedCart = state.cart.map((x: any) =>
        x.id === action.payload.id
          ? { ...x, quantity: action.payload.quantity }
          : x
      );
      localStorage.setItem("cart", JSON.stringify(updatedCart));
      return { cart: updatedCart };
    }

    case "REMOVE_FROM_CART": {
      const updatedCart = state.cart.filter(
        (x: any) => x.id !== action.payload
      );
      localStorage.setItem("cart", JSON.stringify(updatedCart));
      return { cart: updatedCart };
    }

    default:
      return state;
  }
}
