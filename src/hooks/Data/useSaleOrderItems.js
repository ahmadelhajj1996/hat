import { useMemo } from "react";
import { useGet } from "../useApi";
import useSearch from "../useSearch";

export default function useSaleOrderItems({ id: sales_order_id }) {
  
  const endpoint = useMemo(() => {
    if (!sales_order_id) return "sale-order-items";
    return `sale-order-items?sales_order_id=${sales_order_id}`;
  }, [sales_order_id]);


  const { data = [], isFetched } = useGet(
    ["sale-order-items", sales_order_id],
    endpoint,
    {
      enabled: true,
      keepPreviousData: false,
  
      select: (response) => response?.data || [],
    },
  );
  
  const { search, setSearch, filteredData } = useSearch(data?.order_items ?? [], [
    "product.en",
    "product.ar",
   ]);


  const total = useMemo(() => {
    return data?.total;
  }, [data]);

  return {
    total,
    search,
    setSearch,
    filteredData,
    isFetched
  };
}
