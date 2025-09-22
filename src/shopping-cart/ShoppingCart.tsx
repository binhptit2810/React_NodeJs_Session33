import { useDispatch, useSelector } from "react-redux";
import "./Shopping.css";

export default function ShoppingCart() {
    const danhSachSanPham = useSelector((state: any) => state.productState.products);
    const gioHang = useSelector((state: any) => state.cartState.cart);
    const thongBao = useSelector((state: any) => state.notificationState.message);
    const dispatch = useDispatch();
    const themVaoGio = (sanPham: any) => {
        if (sanPham.stock <= 0) {
            alert("Sản phẩm đã hết hàng");
            return;
        }
        dispatch({
            type: "ADD_TO_CART",
            payload: { id: sanPham.id, name: sanPham.name, price: sanPham.price },
        });
        dispatch({ type: "DECREASE_STOCK", payload: sanPham.id });
        dispatch({ type: "SHOW_NOTIFICATION", payload: "Add to cart successfully" });
    };
    const xoaKhoiGio = (sp: any) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this item?");
        if (!confirmDelete) return;

        dispatch({ type: "REMOVE_FROM_CART", payload: sp.id });
        dispatch({
            type: "INCREASE_STOCK",
            payload: { id: sp.id, quantity: sp.quantity },
        });
        dispatch({ type: "SHOW_NOTIFICATION", payload: "Delete cart successfully" });
    };
    const tongTien = gioHang.reduce(
        (tong: number, sp: any) => tong + sp.price * sp.quantity,
        0
    );

    return (
        <div>
            <h2>Shopping Cart</h2>
            <hr />

            <div className="container">
                <div className="products">
                    <div className="products-header">List Products</div>
                    <div className="product-list">
                        {danhSachSanPham.map((sp: any) => (
                            <div key={sp.id} className="product-card">
                                <img src={sp.image} alt={sp.name} className="product-img" />
                                <div className="product-info">
                                    <h3 className="product-title">{sp.name}</h3>
                                    <p className="product-desc">Short description of {sp.name}</p>
                                </div>

                                <div className="product-actions">
                                    {sp.stock > 0 && <div className="stock">{sp.stock}</div>}
                                    <button
                                        className={`price ${sp.stock === 0 ? "disabled" : ""}`}
                                        onClick={() => themVaoGio(sp)}
                                        disabled={sp.stock === 0}
                                    >
                                        {sp.price} USD
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="cart">
                    <div className="cart-box">
                        <h3 className="cart-header">Your Cart</h3>

                        <table className="cart-table">
                            <thead>
                                <tr>
                                    <th>No.</th>
                                    <th>Name</th>
                                    <th>Price</th>
                                    <th>Quantity</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {gioHang.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} style={{ textAlign: "center", color: "gray" }}>
                                            Empty product in your cart
                                        </td>
                                    </tr>
                                ) : (
                                    gioHang.map((item: any, index: number) => (
                                        <tr key={item.id}>
                                            <td>{index + 1}</td>
                                            <td>{item.name}</td>
                                            <td>{item.price} USD</td>
                                            <td>{item.quantity}</td>
                                            <td>
                                                <button className="update-btn">Update</button>
                                                <button
                                                    className="delete-btn"
                                                    onClick={() => xoaKhoiGio(item)}
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>

                        {gioHang.length > 0 && (
                            <>
                                <div className="cart-info">
                                    There are <b>{gioHang.length}</b> items in your shopping cart.
                                </div>
                                <div className="cart-summary">{tongTien} USD</div>
                            </>
                        )}
                    </div>
                    {thongBao && <div className="alert-success">{thongBao}</div>}
                </div>
            </div>
        </div>
    );
}
