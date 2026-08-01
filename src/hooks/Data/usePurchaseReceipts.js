import { useMemo } from "react";
import { usePost, useGet } from "../useApi";
import notify from "../../utils/toastr";
import useSearch from "../useSearch";


export default function usePurchaseReceipts({
  closeModal,
  i18n,
  id: purchase_order_id,
}) {
  const endpoint = useMemo(() => {
    if (!purchase_order_id) return "purchase-receipts";
    return `purchase-receipts?purchase_order_id=${purchase_order_id}`;
  }, [purchase_order_id]);

  const { data = [], isFetched } = useGet(
    ["purchase-receipts", purchase_order_id],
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
    ["purchase-receipts-info", purchase_order_id],
    `purchase-receipts/${purchase_order_id}/delivered`,
    {
      enabled: true,
      keepPreviousData: false,
  
      select: (response) => response?.data || [],
    },
  );

  const items = useMemo(() => inventory_info.result , [inventory_info]) ;

  const status =  useMemo(() => inventory_info.status , [inventory_info]) ;

  const { search, setSearch, filteredData } = useSearch(data?.receipts ?? [], [
    "receipt_number",
  ]);

  const initialValues = useMemo(() => {
    return {
      purchase_order_id: purchase_order_id,

      items: (items ?? []).map((item) => ({
        purchase_order_item_id: item.item_id,
        product: item.product,
        ordered_quantity: item.ordered_quantity,
        already_delivered: item.already_delivered,
        remaining_quantity: item.remaining_quantity,
        quantity_received: "",
      })),
    };
  }, [purchase_order_id, items]);



  const addItem = usePost({
    invalidateQueries: ["purchase-receipts"],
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
        url: "/purchase-receipts",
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
    status
    // order_items,
  };
}
