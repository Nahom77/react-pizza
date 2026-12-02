import { redirect, type ActionFunctionArgs } from "react-router";
import { createOrder } from "../../../services/apiRestaurant";
import type { ErrorsType, OrderType } from "../types/type";
import { isValidPhone } from "../../../utils/helpers";
import store from "../../../store";
import { clearCart } from "../../cart/store/cartSlice";
// import type { OrderType } from "../types/type";

export async function action({ request }: ActionFunctionArgs) {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);

  const order: OrderType = {
    ...data,
    cart: JSON.parse(String(data.cart)),
    priority: data.priority === "on",
  } as OrderType;

  const errors: ErrorsType = {};
  if (!isValidPhone(order.phone))
    errors.phone = "Please give us your correct phone number.";

  if (Object.keys(errors).length > 0) return errors;

  const newOrder = await createOrder(order);

  store.dispatch(clearCart());

  return redirect(`/order/${newOrder.id}`);
}
