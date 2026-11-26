import type { LoaderFunctionArgs } from "react-router";
import { getOrder } from "../../../services/apiRestaurant";

export async function loader({ params }: LoaderFunctionArgs) {
  const { orderId } = params;

  if (!orderId) throw Error("Order ID is required");

  return await getOrder(params.orderId);
}
