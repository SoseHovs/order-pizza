import LinkButton from "../ui/LinkButton";
import CartItem from "./CartItem";
import Button from "../ui/Button";
import { useDispatch, useSelector } from "react-redux";
import { getCart } from "./cartSlice";
import EmptyCart from "./EmptyCart";
import { clearCart } from "./cartSlice";

function Cart() {
  const cart = useSelector(getCart);
  const username = useSelector((state) => state.user.username);
  const dispatch = useDispatch();

  return cart.length ? (
    <div>
      <LinkButton path="/menu">&larr; Back to Menu</LinkButton>

      <h2 className="my-6 text-2xl font-semibold">Your cart, {username}</h2>
      <ul className="my-6">
        {cart.map((cartItem) => (
          <CartItem item={cartItem} key={cartItem.pizzaId} />
        ))}
      </ul>
      <div className="space-x-2">
        <Button to="/order/new" type="primary">
          Order pizzas
        </Button>

        <Button
          type="secondary"
          onClick={() => {
            dispatch(clearCart());
          }}
        >
          {" "}
          Clear cart
        </Button>
      </div>
    </div>
  ) : (
    <EmptyCart />
  );
}

export default Cart;
