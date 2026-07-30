import { useMemo } from "react";
import { useGet } from "../useApi";
import useSearch from "../useSearch";


export default function usePurchaseReceiptItems({ receipt_id :  purchase_receipt_id }) {
  const endpoint = useMemo(() => {
    if (!purchase_receipt_id) return "purchase-receipt-items";
    return `purchase-receipt-items?purchase_receipt_id=${purchase_receipt_id}`;
  }, [purchase_receipt_id]);

  const { data = [], isFetched } = useGet(
    ["purchase-receipt-items", purchase_receipt_id],
    endpoint,
    {
      enabled: true,
      keepPreviousData: false,
  
      select: (response) => response?.data || [],
    },
  );
  
  const { search, setSearch, filteredData } = useSearch(data?.receipt_items ?? [], [
    "order_item.product.en",
    "order_item.product.ar",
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
