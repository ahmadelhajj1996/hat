import { useMemo } from "react";
import { usePost, useGet, usePatch } from "../useApi";
import notify from "../../utils/toastr";

export default function useSaleRfqs({
  modalMode,
  modalData,
  closeModal,
  i18n,
  id,
  batch_number,
  row_id,
}) {
  const endpoint = useMemo(() => {
    if (!id) `sales-rfqs?customer_id=${id}`;
    return "sales-rfqs";
  }, [id]);

  const {
    data = [],
    isFetched,
    refetch,
  } = useGet(["sales-rfqs", id], endpoint, {
    enabled: true,
    keepPreviousData: false,
    refetchOnMount: true,

    select: (response) => response?.data || [],
  });

  const quotationendpoint = useMemo(() => {
    if (!batch_number) return "sales_quotations";
    return `sales_quotations/${batch_number}`;
  }, [batch_number]);
  const { data: quotation = {}, isFetched: quotationFetched } = useGet(
    ["sales_quotations", batch_number],
    quotationendpoint,
    {
      enabled: true,
      keepPreviousData: false,
      refetchOnMount: true,
      select: (response) => response?.data || [],
    },
  );

  const total = useMemo(() => {
    return data?.total;
  }, [data]);

  const initialValues = useMemo(() => {
    return {
      customer_id: id,
      days: 5,
      remarks: "",
      items: [
        {
          product_id: "",
          quantity: 1,
          estimated_price: 0,
          remarks: "",
        },
      ],
    };
  }, [id]);

  const addItem = usePost({
    invalidateQueries: ["sales-rfqs"],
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
      const request =
        modalMode === "add"
          ? addItem.mutateAsync({
              url: "/sales-rfqs",
              data: values,
            })
          : addItem.mutateAsync({
              url: `/sales-rfqs/${modalData.id}`,
              data: { ...values, _method: "PUT" },
            });

      await request;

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
      notify("done", "success", i18n.language);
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
    return {
      rfq_id: modalData?.id ?? null,
      customer_id: modalData?.customer_id ?? null,
      issue_date: modalData?.requested_date?.split(" ")[0] ?? "",
      valid_until: modalData?.expiry_date?.split(" ")[0] ?? "",
      notes: {
        en: "",
        ar: "",
      },
      items: (modalData?.items ?? []).map((item) => ({
        rfq_item_id: item.id,
        product_id: item.product_id,
        product_name: item.product?.[i18n.language],
        last_unit_price: item.last_unit_price,
        available_quantity: item.available_quantity,
        quantity: item.quantity,
        unit_price: "",
        discount_amount: 0,
        tax_amount: 0,
      })),
    };
  }, [modalData, i18n.language]);

  const addQuetation = usePost({
    invalidateQueries: ["quotations", "rfqs"],
    onSuccess: async () => {
      notify("done", "success", i18n.language);
      await refetch();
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
      const payload = {
        ...values,
        items: values.items.map(({ ...rest }) => ({
          ...rest,
          quantity: Number(rest.quantity),
          unit_price: Number(rest.unit_price) || 0,
          discount_amount: Number(rest.discount_amount) || 0,
          tax_amount: Number(rest.tax_amount) || 0,
        })),
      };

      await addQuetation.mutateAsync({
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

  const updateQuotationStatusMutation = usePatch({
    invalidateQueries: ["sales_quotations"],
    onSuccess: async () => {
      notify("done", "success", i18n.language);
      await refetch();
    },
    onError: (error) => {
      console.error("Submission error:", error?.response?.data?.message);
      notify(
        error?.response?.data?.message || "something went wrong!",
        "error",
        i18n.language,
      );
    },
  });

  const updateQuotationStatus = async (quotationId, status) => {
    try {
      await updateQuotationStatusMutation.mutateAsync({
        url: `/quotations/${quotationId}/status`,
        data: { status },
      });
    } catch (error) {
      console.error("Update quotation status error:", error?.response?.data);
    }
  };

  const {
    mutate: convertToSalesOrder,
    isLoading: isConverting,
    // isSuccess: isSalesOrderCreated,
  } = usePost({
    onSuccess: () => {
      notify("done", "success", i18n.language);
      refetch();
    },
    onError: (error) => {
      console.log("convert clicked, id:", error.response.data);
      notify(
        error?.response?.data?.message || "Something went wrong",
        "error",
        i18n.language,
      );
    },
    invalidateQueries: ["quotations", "sales-rfqs"],
  });

  const handleConvertToSalesOrder = (quotationId) => {
    console.log("convert clicked, id:", quotationId);
    convertToSalesOrder({
      url: `/quotations/${quotationId}/convert-to-sales-order`,
    });
  };

  const currentEndpoint = useMemo(() => {
    return row_id ? `rfqs/${row_id}/get` : null;
  }, [row_id]);

  const { data: current = {}, isFetched: currentFetched } = useGet(
    ["rfqs", row_id],
    currentEndpoint,
    {
      enabled: !!currentEndpoint,
      refetchOnMount: true,
      select: (response) => response?.data,
    },
  );

  return {
    data,
    total,
    isFetched,
    refetch,
    initialValues,
    addItem,
    handleSubmit,
    updateStatus,
    addQuetation,
    quotationValues,
    handleSubmitQuotation,
    quotation,
    quotationFetched,
    updateQuotationStatus,
    isConverting,
    handleConvertToSalesOrder,
    current,
    currentFetched,
  };
}
