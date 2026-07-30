import { useMemo } from "react";
import { usePost, useGet } from "../useApi";
import notify from "../../utils/toastr";
import useSearch from "../useSearch";

export default function useProductSuppliers({
  modalMode,
  modalData,
  closeModal,
  i18n,
  id,
}) {
  const {
    data = [],
    isFetched,
    refetch,
  } = useGet(["products", id], `/products/${id}/prices`, {
    enabled: Boolean(id),
    keepPreviousData: false,

    select: (response) => response || [],
  });

  const { data: suppliers = [] } = useGet(["suppliers"], "suppliers", {
    enabled: true,
    keepPreviousData: false,

    select: (response) => response?.data || [],
  });

  const suppliersOptions = useMemo(() => {
    return suppliers.map((supplier) => ({
      value: supplier.id,
      label: supplier.name?.[i18n.language] || supplier.name?.en || "",
    }));
  }, [suppliers, i18n.language]);

  const { search, setSearch, filteredData } = useSearch(data ?? [], [
    "supplier_id",
    "cost_price",
  ]);

  
  const initialValues = useMemo(() => {
    if (modalMode === "edit" && modalData) {
      return {
        suppliers:
          modalData.suppliers?.map((supplier) => ({
            supplier_id: supplier.id ?? supplier.supplier_id ?? "",

            cost_price: supplier.pivot?.cost_price ?? supplier.cost_price ?? "",

            // lead_time:
            //   supplier.pivot?.lead_time ??
            //   supplier.lead_time ??
            //   "",

            // is_default:
            //   Boolean(
            //     supplier.pivot?.is_default ??
            //     supplier.is_default
            //   ),
          })) ?? [],
      };
    }

    return {
      suppliers: [
        {
          supplier_id: "",
          cost_price: "",
          // lead_time: "",
          // is_default: false,
        },
      ],
    };
  }, [modalMode, modalData]);

  const addItem = usePost({
    invalidateQueries: ["products", id],

    onSuccess: async () => {
      notify("done", "success", i18n.language);
      await refetch();
    },

    onError: (error) => {
      console.log("Validation error:", error?.response?.data);

      notify("something went wrong!", "error", i18n.language);
    },
  });

  const handleSubmit = async (values, { resetForm, setSubmitting }) => {
    try {
      const payload = {
        suppliers: values.suppliers.map((item) => ({
          supplier_id: Number(item.supplier_id),

          cost_price: item.cost_price === "" ? null : Number(item.cost_price),

          lead_time: item.lead_time === "" ? null : Number(item.lead_time),

          is_default: Boolean(item.is_default),
        })),
      };

      console.log("Payload:", payload);

      await addItem.mutateAsync({
        url: `/products/${id}/suppliers`,
        data: payload,
      });

      closeModal();
      resetForm();
    } catch (error) {
      console.error("Submission error:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return {
    data,
    isFetched,
    refetch,
    initialValues,
    suppliersOptions,
    handleSubmit,
    addItem,
    search,
    setSearch,
    filteredData
  };
}
