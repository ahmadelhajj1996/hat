// usePurchaseRFQs
import { useMemo } from "react";
import { usePost, useGet, usePatch } from "../useApi";
import notify from "../../utils/toastr";
import { useNavigate } from "react-router-dom";

export default function useRFQs({
  modalMode,
  modalData,
  closeModal,
  i18n,
  id,
  batch_number,
}) {
  const endpoint = useMemo(() => {
    if (id) return `rfqs/${id}`;
    if (batch_number)
      return `rfqs?batch_number=${encodeURIComponent(batch_number)}`;
    return "rfqs";
  }, [id, batch_number]);

  const {
    data = {},
    isFetched,
    refetch,
  } = useGet(["rfqs", id, batch_number], endpoint, {
    enabled: true,
    refetchOnMount: true,
    select: (response) => response?.data ?? (id ? [] : { rfqs: [], total: 0 }),
  });

  const rfqs = useMemo(() => {
    if (Array.isArray(data)) return data;
    return data?.rfqs ?? [];
  }, [data]);

  const total = useMemo(() => {
    if (Array.isArray(data)) return data.length;
    return data?.total ?? 0;
  }, [data]);

  const initialValues = useMemo(() => {
    return {
      supplier_ids: [],
      warehouse_id: "",
      remarks: "",
      days: 5,
      items: [
        {
          product_id: "",
          quantity: 1,
          estimated_price: 0,
          remarks: "",
        },
      ],
    };
  }, []);

  const addItem = usePost({
    invalidateQueries: ["rfqs"],
    onSuccess: async (response) => {
      notify(response.data, "success", i18n.language);
      await refetch();
    },
    onError: () => {
      notify("something went wrong!", "error", i18n.language);
    },
  });

  
  const navigate = useNavigate();

  const handleSubmit = async (values, { resetForm, setSubmitting }) => {
    try {
      const cleanedItems = values.items.filter(
        (item) => item.product_id !== "" && item.product_id != null,
      );
      const payload = {
        ...values,
        items: cleanedItems,
      };

      const response =
        modalMode === "add"
          ? await addItem.mutateAsync({
              url: "/rfqs",
              data: payload,
            })
          : await addItem.mutateAsync({
              url: `/rfqs/${modalData.id}`,
              data: { ...payload, _method: "PUT" },
            });

      navigate(`${response?.data[0]?.batch_number}`);

      closeModal();
      resetForm();
    } catch (error) {
      console.error("Submission error:", error.response);
    } finally {
      setSubmitting(false);
    }
  };

  const updateStatusMutation = usePatch({
    invalidateQueries: ["rfqs"],
    onSuccess: async () => {
      notify("done", "success", i18n?.language);
      await refetch();
    },
    onError: () => {
      notify("something went wrong!", "error", i18n.language);
    },
  });

  const updateStatus = async (rowId, status) => {
    try {
      await updateStatusMutation.mutateAsync({
        url: `/rfqs/${rowId}/status`,
        data: { status },
      });
    } catch (error) {
      console.error("Update status error:", error?.response?.data);
    }
  };

  const quotationValues = useMemo(() => {
    const rfq = Array.isArray(data) ? data[0] : rfqs?.[0];
    return {
      rfq_id: modalData?.id ?? rfq?.id,
      supplier_id: modalData?.supplier_id,
      issue_date: rfq?.requested_date?.split(" ")[0] ?? "",
      valid_until: rfq?.expiry_date?.split(" ")[0] ?? "",
      notes: {
        en: "",
        ar: "",
      },

      items:
        rfq?.items?.map((item) => ({
          rfq_item_id: item.id,
          product_id: item.product_id,
          product_name: item.product?.en ?? "",
          quantity: item.quantity,
          unit_price: "",
          discount_amount: 0,
          tax_amount: 0,
        })) ?? [],
    };
  }, [data, modalData, rfqs]);

  const addQuotation = usePost({
    invalidateQueries: ["quotations", "rfqs"],
    onSuccess: async (response) => {
      notify(response?.data?.message ?? "done", "success", i18n.language);
    },
    onError: () => {
      notify("something went wrong!", "error", i18n.language);
    },
  });

  const handleSubmitQuotation = async (
    values,
    { resetForm, setSubmitting },
  ) => {
    try {
      console.log(values);
      const payload = {
        ...values,
        items: values.items.map((item) => ({
          ...item,
          quantity: Number(item.quantity),
          unit_price: Number(item.unit_price) || 0,
          discount_amount: Number(item.discount_amount) || 0,
          tax_amount: Number(item.tax_amount) || 0,
        })),
      };

      await addQuotation.mutateAsync({
        url: "/quotations",
        data: payload,
      });
      refetch();
      closeModal();
      resetForm();
    } catch (error) {
      console.error("Submission error:", error?.response?.data);
    } finally {
      setSubmitting(false);
    }
  };

  const compareEndpoint = useMemo(
    () => `quotations/compare/${batch_number}`,
    [batch_number],
  );

  const {
    data: comparison,
    isFetching: isComparing,
    isFetched: isComparisonFetched,
    refetch: refetchComparison,
  } = useGet(["quotations", "compare", batch_number], compareEndpoint, {
    enabled: !!batch_number,
    select: (response) => response?.data || response || {},
  });

  const {
    mutate: selectBestQuotation,
    isLoading: isSelectingBest,
    isSuccess: isOrderCreated,
  } = usePost({
    onSuccess: () => {
      notify("done", "success");
      try {
        localStorage.removeItem(`quotation-comparison:${batch_number}`);
      } catch {
        console.log("error");
      }
    },
    onError: (error) => {
      notify(error?.response?.data?.message || "Something went wrong", "error");
    },
    invalidateQueries: ["quotations", batch_number],
  });

  return {
    data,
    rfqs,
    total,
    isFetched,
    refetch,
    initialValues,
    handleSubmit,
    addItem,
    updateStatus,
    quotationValues,
    handleSubmitQuotation,
    comparison,
    isComparing,
    isComparisonFetched,
    refetchComparison,
    selectBestQuotation,
    isSelectingBest,
    isOrderCreated,
  };
}
