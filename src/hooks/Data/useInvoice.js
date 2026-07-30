import { useMemo } from "react";
import { useGet } from "../useApi";

export default function useInvoice({ type, order_id = null }) {
  const orderParam =
    type === "purchase"
      ? "purchase_order_id"
      : type === "sales"
        ? "sales_order_id"
        : "order_id";

  const endpoint = `invoice?type=${type}&${orderParam}=${order_id}`;

  
  const {
    data = null,
    isFetched,
    refetch,
  } = useGet(["invoice", type, order_id], endpoint, {
    enabled: !!type,
    keepPreviousData: false,

    select: (response) => response?.data || null,
  });
  
  const partner = useMemo(() => {
    return data?.type == "purchase" ? data?.supplier : data?.customer;
  }, [data]);

  const invoice_type = useMemo(() => {
    return data?.type == "purchase" ? "purchase" : "sale";
  }, [data]);

  return {
    data,
    isFetched,
    refetch,
    partner,
    invoice_type
  };
}
