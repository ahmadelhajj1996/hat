import { useMemo } from "react";
import { usePost, useDeleteMutation, useGet } from "../useApi";
import notify from "../../utils/toastr";
import useConfirm from "../useConfirm";
import useSearch from "../useSearch";

export default function useDepartments({
  modalMode,
  modalData,

  closeModal,
  i18n,
}) {
  const {
    data = [],
    isFetched,
    refetch,
  } = useGet(["departments"], "departments", {
    enabled: true,
    keepPreviousData: false,

    select: (response) => response?.data || [],
  });

  const { search, setSearch, filteredData } = useSearch(data ?? [], [
    "name.en",
    "name.ar",
    "description.en",
    "description.ar",
  ]);

  const initialValues = useMemo(() => {
    const lang = i18n.language;

    if (modalMode === "edit" && modalData) {
      const { id, name, description, is_active } = modalData;

      return {
        lang,
        id,
        name: name?.[lang] ?? "",
        description: description?.[lang] ?? "",
        is_active: Boolean(is_active),
      };
    }
    return {
      lang,
      name: "",
      description: "",
      is_active: true,
    };
  }, [modalMode, modalData, i18n]);

  const addItem = usePost({
    invalidateQueries: ["departments"],
    onSuccess: async () => {
      notify("done", "success", i18n.language);
      await refetch();
    },
    onError: () => {
      notify("something went wrong!", "error", i18n.language);
    },
  });

  const deleteItem = useDeleteMutation({
    invalidateQueries: ["departments"],
    onSuccess: async () => {
      notify("done", "success", i18n.language);
      await refetch();
    },
    onError: () => {
      notify("something went wrong!", "error", i18n.language);
    },
  });

  const { confirmOpen, openConfirm, closeConfirm, confirm } = useConfirm(
    async (deletedItem) => {
      try {
        await deleteItem.mutateAsync({
          url: `/warehouses/${deletedItem.id}`,
          id: deletedItem.id,
        });
        closeConfirm();
      } catch (error) {
        console.error(error);
      }
    },
  );

  // -----------------------
  // SUBMIT
  // -----------------------
  const handleSubmit = async (values, { resetForm, setSubmitting }) => {
    try {
      const payload = {
        ...values,
        is_active: values.is_active === true,
      };

      const request =
        modalMode === "add"
          ? addItem.mutateAsync({
              url: "/departments",
              data: payload,
            })
          : addItem.mutateAsync({
              url: `/departments/${modalData.id}`,
              data: { ...payload, _method: "PUT" },
            });

      await request;

      closeModal();
      resetForm();
    } catch (error) {
      console.error("Submission error:", error?.response.data);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = (row) => {
    if (row.careers_count > 0) {
      notify("this Department has Carrier", "warning");
    } else openConfirm(row);
  };

  return {
    data,
    isFetched,
    refetch,
    search,
    setSearch,
    filteredData,
    initialValues,
    handleSubmit,
    handleDelete,
    confirmOpen,
    openConfirm,
    closeConfirm,
    confirm,
  };
}
