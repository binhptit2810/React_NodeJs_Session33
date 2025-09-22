const initialState = {
  products: [
    {
      id: 1,
      name: "Pizza",
      price: 30,
      image:
        "https://upload.wikimedia.org/wikipedia/commons/b/bb/Pizza_Vi%E1%BB%87t_Nam_%C4%91%E1%BA%BF_d%C3%A0y%2C_x%C3%BAc_x%C3%ADch_%28SNaT_2018%29_%287%29.jpg",
      stock: 10,
    },
    {
      id: 2,
      name: "Hamburger",
      price: 15,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSP2ua2cf6K783R1XEfVtWvQ0rNxpGCcesXfw&s",
      stock: 5,
    },
    {
      id: 3,
      name: "Bread",
      price: 20,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSB6JkOpY4cEYCDKQOVjDgWUV9kQCSQRPzPow&s",
      stock: 7,
    },
    {
      id: 4,
      name: "Cake",
      price: 10,
      image:
        "https://media.istockphoto.com/id/1472849554/photo/birthday-cake-with-a-blue-ganache-drip-and-colorful-sprinkles-isolated-on-a-white-background.jpg?s=612x612&w=0&k=20&c=5imrP5Ie01Z9ZqzU8s-njtYW-UC5V-vUYONbljm_XBk=",
      stock: 3,
    },
  ],
};

export default function productReducer(state = initialState, action: any) {
  switch (action.type) {
    case "DECREASE_STOCK":
      return {
        ...state,
        products: state.products.map((p) =>
          p.id === action.payload && p.stock > 0
            ? { ...p, stock: p.stock - 1 }
            : p
        ),
      };

    case "INCREASE_STOCK":
      return {
        ...state,
        products: state.products.map((p) =>
          p.id === action.payload.id
            ? { ...p, stock: p.stock + action.payload.quantity }
            : p
        ),
      };

    default:
      return state;
  }
}
