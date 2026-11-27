import { redirect, type ActionFunctionArgs } from "react-router";
import { createOrder } from "../../../services/apiRestaurant";
import type { OrderType } from "../types/type";
// import type { OrderType } from "../types/type";

export async function action({ request }: ActionFunctionArgs) {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);

  const order: OrderType = {
    ...data,
    cart: JSON.parse(String(data.cart)),
    priority: data.priority === "on",
  } as OrderType;

  const newOrder = await createOrder(order);

  return redirect(`/order/${newOrder.id}`);
}
