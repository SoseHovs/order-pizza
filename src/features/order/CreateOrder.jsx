import { useState } from "react";
import { Form, useActionData, useNavigation } from "react-router-dom";
import Button from "../ui/Button";
import { useSelector } from "react-redux";
import { getCart, getTotalCartPrice } from "../cart/cartSlice";
import EmptyCart from "../cart/EmptyCart";
import { formatCurrency } from "../utils/helpers";
import { useDispatch } from "react-redux";
import { fetchAddress } from "../users/userSlice";

// https://uibakery.io/regex-library/phone-number

function CreateOrder() {
  const {
    username,
    status: addressStatus,
    position,
    address,
    error: errorAddress,
  } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const isLoadingAddress = addressStatus === "loading";

  const [withPriority, setWithPriority] = useState(false);
  const cart = useSelector(getCart);
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";
  const formErrors = useActionData();

  const totalCartPrice = useSelector(getTotalCartPrice);

  const priorityPrice = withPriority ? totalCartPrice * 0.2 : 0;
  const totalPrice = totalCartPrice + Math.floor(priorityPrice);

  if (!cart.length) return <EmptyCart />;
  return (
    <div className="px-4">
      <h2 className="mb-7 text-xl font-extrabold sm:text-2xl">
        Ready to order? Let's go!
      </h2>

      <Form method="POST" className="space-y-4">
        <div className="flex flex-col gap-2 sm:flex-row">
          <label className="sm:basis-40">First Name</label>
          <div className="grow">
            <input
              className="input-solid input-base input-order w-full"
              type="text"
              name="customer"
              required
              defaultValue={username}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <label className="sm:basis-40">Phone number</label>
          <div className="grow">
            <input
              className="input-solid input-base input-order w-full"
              type="tel"
              name="phone"
              required
            />
            {formErrors?.phone && (
              <p className="mt-2 rounded-md bg-red-200 p-2 text-xs text-red-700">
                {formErrors.phone}
              </p>
            )}
          </div>
        </div>

        <div className="relative mb-5 flex flex-col gap-2 sm:flex-row sm:items-center">
          <label className="sm:basis-40">Address</label>
          <div className="grow">
            <input
              className="input-solid input-base input-order w-full"
              type="text"
              name="address"
              disabled={isLoadingAddress}
              defaultValue={address}
              required
            />
            {addressStatus === "error" && (
              <p className="mt-2 rounded-md bg-red-100 p-2 text-xs text-red-700">
                {errorAddress}
              </p>
            )}
          </div>

          {!position.latitude && !position.longitude && (
            <span className="absolute top-12.5 right-0 z-50 -translate-y-1/2 sm:top-4.5">
              <Button
                disabled={isLoadingAddress}
                type="small"
                onClick={(e) => {
                  e.preventDefault();
                  dispatch(fetchAddress());
                }}
              >
                Get position
              </Button>
            </span>
          )}
        </div>

        <div className="my-3 mb-8 inline-flex items-center gap-x-4">
          <input
            className="size-6 accent-yellow-400 ring-offset-2 focus:ring focus:ring-yellow-500 focus:outline-none"
            type="checkbox"
            name="priority"
            id="priority"
            value={withPriority}
            onChange={(e) => setWithPriority(e.target.checked)}
          />
          <label className="text-sm font-bold sm:text-base" htmlFor="priority">
            Want to give to your order priority?
          </label>
        </div>

        <input type="hidden" name="cart" value={JSON.stringify(cart)} />

        <div>
          <Button type="primary" disabled={isSubmitting || isLoadingAddress}>
            {isSubmitting
              ? "Placing order..."
              : `Order now, ${formatCurrency(totalPrice)}`}
          </Button>
        </div>
      </Form>
    </div>
  );
}

export default CreateOrder;
