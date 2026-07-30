import { useMemo } from "react";
import { useGet } from "../useApi";
import useSearch from "../useSearch";

export default function useSaleShipmentItems({ shipment_id: sales_shipment_id }) {

  const endpoint = useMemo(() => {
    if (!sales_shipment_id) return "sale-shipment-items";
    return `sale-shipment-items?sales_shipment_id=${sales_shipment_id}`;
  }, [sales_shipment_id]);

  const { data = [], isFetched } = useGet(
    ["sale-shipment-items", sales_shipment_id],
    endpoint,
    {
      enabled: true,
      keepPreviousData: false,
  
      select: (response) => response?.data || [],
    },
  );

  const { search, setSearch, filteredData } = useSearch(
    data?.shipment_items ?? [],
    ["order_item.product.en", "order_item.product.ar"],
  );

  const total = useMemo(() => {
    return data?.total;
  }, [data]);

  return {
    total,
    search,
    setSearch,
    filteredData,
    isFetched,
  };
}
