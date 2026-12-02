// import { useState } from "react";
import { Form, useActionData, useNavigation } from "react-router";
import Button from "../../../ui/Button";
import { useDispatch, useSelector } from "react-redux";
import { type AppDispatch, type RootState } from "../../../store";
import { getCart, getTotalCartPrice } from "../../cart/store/cartSlice";
import EmptyCart from "../../cart/components/EmptyCart";
import { formatCurrency } from "../../../utils/helpers";
import { useState } from "react";
import { fetchAddress } from "../../user/store/userSlice";

function CreateOrder() {
  const [withPriority, setWithPriority] = useState(false);

  const {
    username,
    status: addressStatus,
    position,
    address,
    error: addressError,
  } = useSelector((state: RootState) => state.user);
  const isLoadingAddress = addressStatus === "loading";
  const cart = useSelector(getCart);
  const totalCartPrice = useSelector(getTotalCartPrice);
  const priorityPrice = withPriority ? totalCartPrice * 0.2 : 0;
  const totalPrice = totalCartPrice + priorityPrice;

  const dispatch = useDispatch<AppDispatch>();

  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";

  const formErrors = useActionData();

  if (!cart.length) return <EmptyCart />;

  return (
    <div className="px-4 py-6">
      <h2 className="mb-8 font-semibold text-xl">Ready to order? Let's go!</h2>

      {/* <Form method="POST" action="/order/new"> */}
      <Form method="POST">
        <div className="flex sm:flex-row flex-col sm:items-center gap-2 mb-5">
          <label className="sm:basis-40">First Name</label>
          <input
            type="text"
            name="customer"
            defaultValue={username}
            required
            className="input grow"
          />
        </div>

        <div className="flex sm:flex-row flex-col sm:items-center gap-2 mb-5">
          <label className="sm:self-start sm:mt-2 sm:basis-40">
            Phone number
          </label>
          <div className="grow">
            <input type="tel" name="phone" required className="w-full input" />
            {formErrors?.phone && (
              <p className="bg-red-100 mt-2 p-2 text-red-700 text-xs rounded-md">
                {formErrors.phone}
              </p>
            )}
          </div>
        </div>

        <div className="relative flex sm:flex-row flex-col sm:items-center gap-2 mb-5">
          <label className="sm:basis-40">Address</label>
          <div className="grow">
            <input
              type="text"
              name="address"
              disabled={isLoadingAddress}
              defaultValue={address}
              required
              className="w-full input"
            />
            {addressStatus === "error" && (
              <p className="bg-red-100 mt-2 p-2 text-red-700 text-xs rounded-md">
                {addressError}
              </p>
            )}
          </div>
          {!position?.latitude && !position?.longitude && (
            <span className="top-9 sm:top-1.75 right-0.75 sm:right-1.75 z-50 absolute">
              <Button
                type="small"
                disabled={isLoadingAddress}
                onClick={(e) => {
                  e.preventDefault();
                  dispatch(fetchAddress());
                }}
              >
                Get Position
              </Button>
            </span>
          )}
        </div>

        <div className="flex items-center gap-5 mb-12">
          <input
            type="checkbox"
            name="priority"
            id="priority"
            checked={withPriority}
            // value={withPriority}
            onChange={(e) => setWithPriority(e.target.checked)}
            className="h-6 focus:outline-none focus:ring focus:ring-yellow-400 focus:ring-offset-2 accent-yellow-400"
          />
          <label htmlFor="priority" className="font-medium">
            Want to yo give your order priority?
          </label>
        </div>

        <div>
          <input type="hidden" name="cart" value={JSON.stringify(cart)} />
          <input
            type="hidden"
            name="position"
            value={
              position?.longitude && position.latitude
                ? `${position?.latitude},${position?.longitude}`
                : ""
            }
          />
          <Button disabled={isSubmitting || isLoadingAddress} type="primary">
            {`${isSubmitting ? "Placing order..." : `Order now from ${formatCurrency(totalPrice)}`}`}
          </Button>
        </div>
      </Form>
    </div>
  );
}

export default CreateOrder;
