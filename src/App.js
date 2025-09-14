import React, { useState } from "react";
import OrderList from "./components/OrderList";
import OrderSearch from "./components/OrderSearch";
import useOrderList from "./hooks/useOrderList";

const App = () => {
  const [filters, setFilters] = useState({
    status: "",
    startDate: null,
    endDate: null,
  });

  const { orders, loading, error } = useOrderList(filters);

  if (loading) return <p className="p-4">Loading orders...</p>;
  if (error) return <p className="p-4 text-red-500">Error: {error}</p>;

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Order List</h1>
      <OrderSearch filters={filters} onFiltersChange={setFilters} />
      <OrderList orders={orders} />
    </div>
  );
};

export default App;
