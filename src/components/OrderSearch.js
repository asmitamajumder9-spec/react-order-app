import React from "react";

const OrderSearch = ({ filters, onFiltersChange }) => {
  const handleStatusChange = (e) => {
    onFiltersChange({ ...filters, status: e.target.value });
  };

  return (
    <div className="mb-6">
      <label className="mr-2 font-semibold">Filter by Status:</label>
      <select
        className="border rounded-lg p-2"
        value={filters.status}
        onChange={handleStatusChange}
      >
        <option value="">All</option>
        <option value="Pending">Pending</option>
        <option value="Shipped">Shipped</option>
        <option value="Delivered">Delivered</option>
      </select>
    </div>
  );
};

export default OrderSearch;
