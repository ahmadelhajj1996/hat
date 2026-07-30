import { useMemo } from "react";
import { usePost, useDeleteMutation, useGet, usePatch } from "../useApi";
import notify from "../../utils/toastr";
import useSearch from "../useSearch";

import useConfirm from "../useConfirm";

export default function useAdvances({
  modalMode,
  modalData,
  closeModal,
  i18n,
  id: employee_id,
}) {
  const endpoint = useMemo(() => {
    if (!employee_id) return "advances";
    return `advances?employee_id=${employee_id}`;
  }, [employee_id]);

  const {
    data: all = [],
    isFetched: allFetched,
    // refetch,
  } = useGet(["advances"], "advances", {
    enabled: true,
    keepPreviousData: false,

    select: (response) => response?.data || [],
  });

  const alltotal = useMemo(() => {
    return all?.total;
  }, [all]);

  const {
    data = [],
    isFetched,
    refetch,
  } = useGet(["advances", employee_id], endpoint, {
    enabled: true,
    keepPreviousData: false,

    select: (response) => response?.data || [],
  });

  const total = useMemo(() => {
    return data?.total;
  }, [data]);

  const employee = useMemo(() => {
    return data?.employee;
  }, [data]);

  const salary = useMemo(() => {
    return data?.salary;
  }, [data]);

  const total_paid_this_month = useMemo(() => {
    return data?.total_paid_this_month;
  }, [data]);

  const { search, setSearch, filteredData } = useSearch(all?.advances ?? [], [
    // "title.en",
    // "title.ar",
    // "description.en",
    // "description.ar",
  ]);

  // "employee_id": 6,
  // "amount": 50,
  // "reason": "Emergency personal expense",
  // "notes": "Requested by employee"

  const initialValues = useMemo(() => {
    if (modalMode === "edit" && modalData) {
      const { title, amount, reason, notes } = modalData;
      const lang = i18n.language;
      return {
        employee_id: employee_id,
        amount: amount,
        reason: reason?.[lang] ?? "",
        notes: notes?.[lang] ?? "",
      };
    }

    return {
      employee_id: employee_id,
      amount: 0,
      reason: "",
      notes: "",
    };
  }, [modalMode, modalData, employee_id, i18n]);

  const addItem = usePost({
    invalidateQueries: ["advances"],
    onSuccess: async () => {
      notify("done", "success", i18n.language);
      await refetch();
    },
    onError: () => {
      notify("something went wrong!", "error", i18n.language);
    },
  });

  const deleteItem = useDeleteMutation({
    invalidateQueries: ["advances"],
    onSuccess: async () => {
      notify("done", "success", i18n.language);
      await refetch();
    },
    onError: (error) => {
      notify("something went wrong!", "error", error?.response);
    },
  });

  const { confirmOpen, openConfirm, closeConfirm, confirm } = useConfirm(
    async (deletedItem) => {
      try {
        await deleteItem.mutateAsync({
          url: `/advances/${deletedItem.id}`,
          id: deletedItem.id,
        });

        closeConfirm();
      } catch (error) {
        console.error(error);
      }
    },
  );

  const handleSubmit = async (values, { resetForm, setSubmitting }) => {
    try {
      const request =
        modalMode === "add"
          ? addItem.mutateAsync({
              url: "/advances",
              data: values,
            })
          : addItem.mutateAsync({
              url: `/advances/${modalData.id}`,
              data: { ...values, _method: "PUT" },
            });
      await request;
      closeModal();
      resetForm();
    } catch (error) {
      console.error("Submission error:", error);
    } finally {
      setSubmitting(false);
    }
  };

  const updateStatusMutation = usePatch({
    invalidateQueries: ["advances"],

    onSuccess: async () => {
      notify("done", "success", i18n.language);
      await refetch();
    },

    onError: () => {
      notify("something went wrong!", "error", i18n.language);
    },
  });

  const updateStatus = async (id, status) => {
    try {
      await updateStatusMutation.mutateAsync({
        url: `/advances/${id}/toggle-status`,
        data: {
          status,
        },
      });
    } catch (error) {
      console.error("Update status error:", error.response.data);
    }
  };

  return {
    all,
    alltotal, 
    allFetched,
    data,
    isFetched,
    refetch,
    search,
    setSearch,
    filteredData,
    total,
    total_paid_this_month,
    salary,
    employee,
    initialValues,
    addItem,
    handleSubmit,
    confirmOpen,
    openConfirm,
    closeConfirm,
    confirm,
    updateStatus,
  };
}
