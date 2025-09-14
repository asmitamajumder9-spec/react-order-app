import React from "react";

const OrderDetails = ({ order }) => {
  return (
    <div className="border rounded-2xl shadow p-4 mb-4">
      <p><strong>Order Number:</strong> {order.number}</p>
      <p><strong>Date:</strong> {order.date}</p>
      <p><strong>Status:</strong> {order.status}</p>
    </div>
  );
};

export default OrderDetails;
