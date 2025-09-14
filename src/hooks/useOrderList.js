import { useState, useEffect } from "react";

const API_BASE_URL = process.env.REACT_APP_API_URL;

const useOrderList = (
  filters = { status: "", startDate: null, endDate: null }
) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    const fetchOrders = async () => {
      setLoading(true);
      setError(null);

      try {
        let url = `${API_BASE_URL}/orders`;

        const params = new URLSearchParams();
        if (filters?.status) params.append("status", filters.status);
        if (filters?.startDate) params.append("startDate", filters.startDate);
        if (filters?.endDate) params.append("endDate", filters.endDate);

        if ([...params].length > 0) {
          url += `?${params.toString()}`;
        }

        const response = await fetch(url, { signal });
        if (!response.ok) {
          throw new Error("Failed to fetch orders");
        }

        const data = await response.json();
        setOrders(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();

    return () => controller.abort();
  }, [filters]);

  return { orders, loading, error };
};

export default useOrderList;
