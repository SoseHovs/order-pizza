import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import Home from "./features/ui/Home";
import Menu from "./features/menu/Menu";
import Cart from "./features/cart/Cart";
import CreateOrder from "./features/order/CreateOrder";
import Order from "./features/order/Order";
import AppLayout from "./features/ui/AppLayout";
import { loader as menuLoader } from "./features/menu/loader";
import { loader as getOrderLoader } from "./features/order/loader";
import { action as createOrderAction } from "./features/order/action";
import { action as updateOrder } from "./features/order/UpdateOrder";
import Error from "./features/ui/Error";
import Loader from "./features/ui/Loader";

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    errorElement: <Error />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/menu",
        element: <Menu />,
        loader: menuLoader,
        errorElement: <Error />,
      },
      { path: "/cart", element: <Cart /> },
      {
        path: "/order/new",
        element: <CreateOrder />,
        action: createOrderAction,
      },
      {
        path: "/order/:orderId",
        element: <Order />,
        loader: getOrderLoader,
        errorElement: <Error />,
        action: updateOrder,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} fallbackElement={<Loader />} />;
}

export default App;
