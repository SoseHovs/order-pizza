import { useSelector } from "react-redux";
import { formatCurrency } from "../utils/helpers";
import DeleteItem from "./DeleteItem";
import UpdateItemQuantity from "./UpdateItemQuantity";
import { getCurrentQuantityById } from "./cartSlice";
function CartItem({ item }) {
  const { pizzaId, name, quantity, totalPrice } = item;

  const currentQuantity = useSelector(getCurrentQuantityById(pizzaId));
  return (
    <li
      className="items-center justify-between border-b border-stone-200 py-5 sm:flex"
      id={pizzaId}
    >
      <p className="grow">
        {quantity}&times; {name}
      </p>

      <div className="flex items-center justify-between gap-x-6">
        <p className="mr-auto">{formatCurrency(totalPrice)}</p>
        <UpdateItemQuantity
          pizzaId={pizzaId}
          currentQuantity={currentQuantity}
        />
        <DeleteItem pizzaId={pizzaId} />
      </div>
    </li>
  );
}

export default CartItem;
