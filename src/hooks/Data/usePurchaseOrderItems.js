import { useMemo } from "react";
import { useGet } from "../useApi";
import useSearch from "../useSearch";

export default function usePurchaseOrderItems({ id: purchase_order_id }) {
  
  const endpoint = useMemo(() => {
    if (!purchase_order_id) return "purchase-order-items";
    return `purchase-order-items?purchase_order_id=${purchase_order_id}`;
  }, [purchase_order_id]);


  const { data = [], isFetched } = useGet(
    ["purchase-order-items", purchase_order_id],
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
