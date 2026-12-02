// usePurchaseRFQs
import { useMemo } from "react";
import { usePost, useGet, usePatch } from "../useApi";
import notify from "../../utils/toastr";
import { useNavigate } from "react-router-dom";

export default function useRFQs({
  modalData,
  closeModal,
  i18n,
  id,
  supplier_id,
  batch_number,
  row_id,
  quotation_rfq_id,
}) {
  const endpoint = useMemo(() => {
    if (id) return `rfqs/${id}`;
    if (supplier_id)
      return `rfqs?supplier_id=${encodeURIComponent(supplier_id)}`;
    if (batch_number)
      return `rfqs?batch_number=${encodeURIComponent(batch_number)}`;
    return "rfqs";
  }, [id, supplier_id, batch_number]);

  const {
    data = {},
    isFetched,
    refetch,
  } = useGet(["rfqs", id, supplier_id, batch_number], endpoint, {
    enabled: true,
    refetchOnMount: true,
    
    select: (response) => response?.data ?? (id ? [] : { rfqs: [], total: 0 }),
  });

  const rfqs = useMemo(() => {
    // if (Array.isArray(data)) return data;
    return data?.rfqs ?? [];
  }, [data]);

  const supplierRows = useMemo(() => {
    return (rfqs ?? []).map((batch) => {
      const supplierEntry = batch.suppliers?.[0] ?? {};
      return {
        ...batch,
        ...supplierEntry, // id, status, supplier, remarks, approved_at now at top level
      };
    });
  }, [rfqs]);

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

      const response = await addItem.mutateAsync({
        url: "/rfqs",
        data: payload,
      });

      navigate(`$/purchase-rfqs/${response?.data[0]?.batch_number}`);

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
      await refetch();
      notify("done", "info", i18n?.language);
      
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
      await refetch()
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
      refetch()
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
        refetch()
      } catch {
        console.log("error");
      }
    },
    onError: (error) => {
      notify(error?.response?.data?.message || "Something went wrong", "error");
    },
    invalidateQueries: ["quotations", batch_number],
  });

  const currentEndpoint = useMemo(() => {
    return row_id ? `rfqs/${row_id}/get` : null;
  }, [row_id]);

  const { data: current = {}, isFetched: currentFetched } = useGet(
    ["rfqs", row_id],
    currentEndpoint,
    {
      enabled: !!currentEndpoint, // ✅ was `enabled: true` — same undefined-request bug
      refetchOnMount: true,
      select: (response) => response?.data,
    },
  );

  const quotationendpoint = useMemo(() => {
    if (!quotation_rfq_id) return null;
    return `quotations/${encodeURIComponent(quotation_rfq_id)}/get`;
  }, [quotation_rfq_id]);

  const { data: quotation = {}, isFetched: quotationFetched } = useGet(
    ["quotations", "byRfq", quotation_rfq_id],
    quotationendpoint,
    {
      enabled: !!quotationendpoint,
      keepPreviousData: false,
      refetchOnMount: true,
      select: (response) => response?.data || [],
    },
  );

  const handlePrint = (row) => {
    console.log(row.id)
  }

  return {
    data,
    rfqs,
    supplierRows,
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
    current,
    currentFetched,
    quotation,
    quotationFetched,
    handlePrint
  };
}
