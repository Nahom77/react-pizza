// Test ID: IIDSAT

import { useFetcher, useLoaderData } from "react-router";
import {
  calcMinutesLeft,
  formatCurrency,
  formatDate,
} from "../../../utils/helpers";
import { type OrderType } from "../types/type";
import OrderItem from "./OrderItem";
import { useEffect } from "react";
import type { MenuType } from "../../menu/types/type";
import UpdateOrder from "./UpdateOrder";

function Order() {
  const order = useLoaderData<OrderType>();

  const fetcher = useFetcher<MenuType[]>();

  useEffect(() => {
    if (!fetcher.data && fetcher.state === "idle") fetcher.load("/menu");
  }, [fetcher]);

  // Everyone can search for all orders, so for privacy reasons we're gonna gonna exclude names or address, these are only for the restaurant staff
  const {
    id,
    status,
    priority,
    priorityPrice,
    orderPrice,
    estimatedDelivery,
    cart,
  } = order;
  const deliveryIn = calcMinutesLeft(estimatedDelivery);

  return (
    <div className="space-y-8 px-4 py-6">
      <div className="flex flex-wrap justify-between items-center gap-2">
        <h2 className="font-semibold text-xl">Order #{id} Status</h2>

        <div className="space-x-2">
          {priority && (
            <span className="bg-red-500 px-3 py-1 font-semibold text-red-50 text-sm uppercase tracking-wide rounded-full">
              Priority
            </span>
          )}
          <span className="bg-green-500 px-3 py-1 font-semibold text-green-50 text-sm uppercase tracking-wide rounded-full">
            {status} order
          </span>
        </div>
      </div>

      <div className="flex flex-wrap justify-between items-center gap-2 bg-stone-200 px-6 py-5">
        <p className="font-medium">
          {deliveryIn >= 0
            ? `Only ${calcMinutesLeft(estimatedDelivery)} minutes left 😃`
            : "Order should have arrived"}
        </p>
        <p className="text-stone-500 text-xs">
          (Estimated delivery: {formatDate(estimatedDelivery)})
        </p>
      </div>

      <ul className="px-4 border-stone-200 border-y divide-y divide-stone-200 border-collapse">
        {cart.map((item) => (
          <OrderItem
            item={item}
            key={item.pizzaId}
            isLoadingIngredients={fetcher.state === "loading"}
            ingredients={
              fetcher.data?.find((menuItem) => menuItem.id === item.pizzaId)
                ?.ingredients ?? []
            }
          />
        ))}
      </ul>

      <div className="space-y-2 bg-stone-200 px-6 py-5">
        <p className="font-medium text-stone-600 text-sm">
          Price pizza: {formatCurrency(orderPrice)}
        </p>
        {priority && (
          <p className="font-medium text-stone-600 text-sm">
            Price priority: {formatCurrency(priorityPrice)}
          </p>
        )}
        <p className="font-bold text-stone-600 text-sm">
          To pay on delivery: {formatCurrency(orderPrice + priorityPrice)}
        </p>
      </div>

      {!priority && <UpdateOrder />}
    </div>
  );
}

export default Order;
