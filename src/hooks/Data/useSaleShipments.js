import { useMemo } from "react";
import { usePost, useGet } from "../useApi";
import notify from "../../utils/toastr";
import useSearch from "../useSearch";

export default function useSaleShipments({
  closeModal,
  i18n,
  id: sales_order_id,
}) {
  const endpoint = useMemo(() => {
    if (!sales_order_id) return "sale-shipments";
    return `sale-shipments?sales_order_id=${sales_order_id}`;
  }, [sales_order_id]);

  const { data = [], isFetched } = useGet(
    ["sale-shipments", sales_order_id],
    endpoint,
    {
      enabled: true,
      keepPreviousData: false,
  
      select: (response) => response?.data || [],
    },
  );

  const total = useMemo(() => {
    return data?.total;
  }, [data]);

  const { data: inventory_info = [], refetch } = useGet(
    ["sale-shipments-info", sales_order_id],
    `sale-shipments/${sales_order_id}/shipped`,
    {
      enabled: true,
      keepPreviousData: false,
  
      select: (response) => response?.data || [],
    },
  );

  const items = useMemo(() => inventory_info?.result?.filter((item)=> item.remaining_quantity > 0  ), [inventory_info]);

  const status = useMemo(() => inventory_info.status, [inventory_info]);

  const { search, setSearch, filteredData } = useSearch(data?.shipments ?? [], [
    "shipment_number",
  ]);

  const initialValues = useMemo(() => {
    return {
      sales_order_id: sales_order_id,

      items: (items ?? []).map((item) => ({
        sales_order_item_id: item.item_id,
        product: item.product,
        ordered_quantity: item.ordered_quantity,
        already_shipped: item.already_shipped,
        remaining_quantity: item.remaining_quantity,
        quantity_shipped: 0,
        warehouse_id: "",
        warehouses: item.warehouses ?? [],
      })),
    };
  }, [sales_order_id, items]);

  const addItem = usePost({
    invalidateQueries: ["sale-shipments"],
    onSuccess: async () => {
      notify("done", "success", i18n.language);
      await refetch();
    },
    onError: () => {
      notify("something went wrong!", "error", i18n.language);
    },
  });

  const handleSubmit = async (values, { resetForm, setSubmitting }) => {
    try {
      console.log(values);
      const request = addItem.mutateAsync({
        url: "/sale-shipments",
        data: values,
      });
      await request;
      closeModal();
      resetForm();
    } catch (error) {
      console.error("Submission error:", error.response.data);
    } finally {
      setSubmitting(false);
    }
  };

  return {
    total,
    isFetched,
    search,
    addItem,
    setSearch,
    filteredData,
    initialValues,
    handleSubmit,
    inventory_info,
    status,
    // order_items,
  };
}
