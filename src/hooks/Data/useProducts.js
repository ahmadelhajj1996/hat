import { useMemo } from "react";
import { usePost, useDeleteMutation, useGet } from "../useApi";
import notify from "../../utils/toastr";
import useConfirm from "../useConfirm";
import useSearch from "../useSearch";
import useFilter from "../useFilter";

export default function useProducts({
  modalMode,
  modalData,
  closeModal,
  i18n,
  id: category_id,
}) {
  const endpoint = useMemo(() => {
    if (!category_id) return "products";
    return `products?category_id=${category_id}`;
  }, [category_id]);

  const {
    data = [],
    isFetched,
    refetch,
  } = useGet(["products", category_id], endpoint, {
    enabled: true,
    keepPreviousData: false,

    select: (response) => response?.data || [],
  });

  const total = useMemo(() => {
    return data?.total;
  }, [data]);

  const category = useMemo(() => {
    return data?.category?.[i18n.language];
  }, [data, i18n]);

  const { filterKey, filteredItems, handleFilterChange } = useFilter(
    data?.products ?? [],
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
      const { id, name, description, is_active, is_featured, status } =
        modalData;

      return {
        category_id: category_id,
        lang,
        id,
        name: name?.[lang] ?? "",
        description: description?.[lang] ?? "",
        is_active: Boolean(is_active),
        is_featured: Boolean(is_featured),
        status: status,
      };
    }
    return {
      lang,
      category_id: category_id,
      name: "",
      description: "",
      is_active: true,
      is_featured: false,
      status: "published",
    };
  }, [modalMode, modalData, i18n]);

  const addItem = usePost({
    invalidateQueries: ["products"],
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
      const request =
        modalMode === "add"
          ? addItem.mutateAsync({
              url: "/products",
              data: values,
            })
          : addItem.mutateAsync({
              url: `/products/${modalData.id}`,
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

  const deleteItem = useDeleteMutation({
    invalidateQueries: ["products"],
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
          url: `/products/${deletedItem.id}`,
          id: deletedItem.id,
        });
        closeConfirm();
      } catch (error) {
        console.error(error);
      }
    },
  );

  const handleDelete = (row) => {
    if (row.products_count > 0) {
      notify("this category has products", "warning");
    } else openConfirm(row);
  };

  const options = [
    { label: "All", value: "all" },
    { label: "Active", value: "true" },
    { label: "Inactive", value: "false" },
  ];

  const statusOptions = [
    { label: "Draft", value: "draft" },
    { label: "Published", value: "published" },
    { label: "Archived", value: "archived" },
  ];

    

  const productoptions = useMemo(() => {
    return (data?.products ?? []).map((product) => ({
      value: product.id,
      label: product.name?.[i18n.language] ?? product.name?.en ?? "",
    }));
  }, [data?.products, i18n.language]);

  return {
    total,
    category,
    isFetched,
    refetch,
    productoptions,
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
    statusOptions,
  };
}
