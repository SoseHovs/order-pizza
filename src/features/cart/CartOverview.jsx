import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { getTotalCartPrice, getTotalCartQuantity } from "./cartSlice";
function CartOverview() {
  const orderQuantity = useSelector(getTotalCartQuantity);
  const orderPrice = useSelector(getTotalCartPrice);

  return (
    <div className="flex items-center justify-between bg-stone-800 p-4 text-sm text-stone-200 uppercase md:text-base">
      <p className="space-x-4 font-semibold text-stone-300">
        <span>
          {orderQuantity} pizza{orderQuantity > 1 ? "s" : ""}
        </span>
        <span>${orderPrice}</span>
      </p>
      <Link to="/cart">Open cart &rarr;</Link>
    </div>
  );
}

export default CartOverview;
