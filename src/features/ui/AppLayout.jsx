import Header from "./Header";
import CartOverview from "../cart/CartOverview";
import { Outlet, useNavigation } from "react-router-dom";
import { getCart } from "../cart/cartSlice";

import Loader from "./Loader";
import { useSelector } from "react-redux";

export default function AppLayout() {
  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";
  const cart = useSelector(getCart);
  return (
    <div className="grid h-screen grid-rows-[auto_1fr_auto] gap-8">
      {isLoading && <Loader />}
      <Header />
      <div className="overflow-auto">
        <main className="mx-auto max-w-3xl px-4">
          <Outlet />
        </main>
      </div>
      {cart.length !== 0 ? <CartOverview /> : ""}
    </div>
  );
}
