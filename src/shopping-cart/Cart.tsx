import { useSelector } from "react-redux";
import "./Shopping.css";

export default function Cart() {
    const cart = useSelector((state: any) => state.cartState.cart);

    return (
        <div className="cart">
            <h3 className="cart-header">Your Cart</h3>
            <table className="cart-table">
                <thead>
                    <tr>
                        <th>STT</th>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {cart.length === 0 ? (
                        <tr>
                            <td colSpan={5} style={{ textAlign: "center", color: "gray" }}>
                                Empty product in your cart
                            </td>
                        </tr>
                    ) : (
                        cart.map((item: any, index: number) => (
                            <tr key={item.id}>
                                <td>{index + 1}</td>
                                <td>{item.name}</td>
                                <td>{item.price} USD</td>
                                <td>{item.quantity}</td>
                                <td>
                                    <button className="update-btn">Update</button>
                                    <button className="delete-btn">Delete</button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}
