// import { useState } from "react";
import { Form, useActionData, useNavigation } from "react-router";
import Button from "../../../ui/Button";
import { useSelector } from "react-redux";
import type { RootState } from "../../../store";

const fakeCart = [
  {
    pizzaId: 12,
    name: "Mediterranean",
    quantity: 2,
    unitPrice: 16,
    totalPrice: 32,
  },
  {
    pizzaId: 6,
    name: "Vegetale",
    quantity: 1,
    unitPrice: 13,
    totalPrice: 13,
  },
  {
    pizzaId: 11,
    name: "Spinach and Mushroom",
    quantity: 1,
    unitPrice: 15,
    totalPrice: 15,
  },
];

function CreateOrder() {
  const username = useSelector((state: RootState) => state.user.username);

  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";

  const formErrors = useActionData();
  // const [withPriority, setWithPriority] = useState(false);
  const cart = fakeCart;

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

        <div className="flex sm:flex-row flex-col sm:items-center gap-2 mb-5">
          <label className="sm:basis-40">Address</label>
          <div className="grow">
            <input
              type="text"
              name="address"
              required
              className="w-full input"
            />
          </div>
        </div>

        <div className="flex items-center gap-5 mb-12">
          <input
            type="checkbox"
            name="priority"
            id="priority"
            // value={withPriority}
            // onChange={(e) => setWithPriority(e.target.checked)}
            className="h-6 focus:outline-none focus:ring focus:ring-yellow-400 focus:ring-offset-2 accent-yellow-400"
          />
          <label htmlFor="priority" className="font-medium">
            Want to yo give your order priority?
          </label>
        </div>

        <div>
          <input type="hidden" name="cart" value={JSON.stringify(cart)} />
          <Button disabled={isSubmitting} type="primary">
            Order now
          </Button>
        </div>
      </Form>
    </div>
  );
}

export default CreateOrder;
