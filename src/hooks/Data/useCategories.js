import { useMemo } from "react";
import { usePost, useDeleteMutation, useGet } from "../useApi";
import notify from "../../utils/toastr";
import useConfirm from "../useConfirm";
import useSearch from "../useSearch";
import useFilter from "../useFilter";

export default function useCategories({
  modalMode,
  modalData,
  closeModal,
  i18n,
}) {
  const {
    data = [],
    isFetched,
    refetch,
  } = useGet(["categories"], "categories", {
    enabled: true,
    keepPreviousData: false,
    refetchOnMount: true,

    select: (response) => response?.data || [],
  });

  const total= useMemo(() => {
    return data?.total;
  }, [data]);

  const { filterKey, filteredItems, handleFilterChange } = useFilter(
    data?.categories ?? [],
    {
      filterKey: "all",
      filterOptions: ["all", "true", "false"],
      filterProperty: "is_active",
      storageKey: "category-active-filter",
    },
  );

  const { search, setSearch, filteredData } = useSearch(filteredItems ?? [], [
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
    invalidateQueries: ["categories"],
    onSuccess: async () => {
      notify("done", "success", i18n.language);
      await refetch();
    },
    onError: () => {
      notify("something went wrong!", "error", i18n.language);
    },
  });

  const deleteItem = useDeleteMutation({
    invalidateQueries: ["categories"],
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
          url: `/categories/${deletedItem.id}`,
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
              url: "/categories",
              data: values,
            })
          : addItem.mutateAsync({
              url: `/categories/${modalData.id}`,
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

  const handleDelete = (row) => {
    if(row.products_count > 0)
      {
        notify('this category has products','warning')
      } else
      openConfirm(row)
  }

  const options = [
    { label: "All", value: "all" },
    { label: "Active", value: "true" },
    { label: "Inactive", value: "false" },
  ];

  return {
    total,
    isFetched,
    refetch,
    filterKey,
    handleFilterChange,
    search,
    setSearch,
    filteredData,
    initialValues,
    handleSubmit,
    addItem,
    options,
    handleDelete,
    confirmOpen,
    openConfirm,
    closeConfirm,
    confirm,

  };
}
