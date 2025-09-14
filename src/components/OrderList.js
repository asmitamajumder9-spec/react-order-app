import React from "react";
import OrderDetails from "./OrderDetails";

const OrderList = ({ orders }) => {
  return (
    <div>
      {orders.length > 0 ? (
        orders.map((order) => (
          <OrderDetails key={order.number} order={order} />
        ))
      ) : (
        <p className="text-gray-500">No orders found.</p>
      )}
    </div>
  );
};

export default OrderList;
