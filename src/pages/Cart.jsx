import { useDispatch, useSelector } from "react-redux";
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} from "../store/cartSlice";

const CartPage = () => {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  if (items.length === 0) {
    return <h3 className="text-center mt-5"> Your cart is empty</h3>;
  }

  return (
    <div className="container my-5">
      <h3>Your Cart</h3>
      <ul className="list-group">
        {items.map((item) => (
          <li
            key={item.id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <div className="d-flex align-items-center gap-3">
              <img
                src={item.thumbnail}
                alt={item.title}
                style={{ width: "60px", height: "60px", objectFit: "cover" }}
              />
              <div>
                <h6>{item.title}</h6>
                <p className="mb-0">{item.price} EGP</p>
              </div>
            </div>

            <div className="d-flex align-items-center gap-2">
              <button
                className="btn btn-sm btn-outline-secondary"
                onClick={() => dispatch(decreaseQuantity(item.id))}
              >
                -
              </button>
              <span>{item.quantity}</span>
              <button
                className="btn btn-sm btn-outline-secondary"
                onClick={() => dispatch(increaseQuantity(item.id))}
              >
                +
              </button>

              <button
                className="btn btn-sm btn-danger ms-3"
                onClick={() => dispatch(removeFromCart(item.id))}
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-3 text-end">
        <button className="btn btn-warning" onClick={() => dispatch(clearCart())}>
          Clear Cart
        </button>
      </div>
    </div>
  );
};

export default CartPage;
