import { useMemo } from "react";
import { usePost, useDeleteMutation, useGet } from "../useApi";
import notify from "../../utils/toastr";
import useConfirm from "../useConfirm";
import useSearch from "../useSearch";
import useFilter from "../useFilter";

export default function useSuppliers({
  modalMode,
  modalData,
  closeModal,
  i18n,
}) {
  const {
    data = [],
    isFetched,
    refetch,
  } = useGet(["suppliers"], "suppliers", {
    enabled: true,
    keepPreviousData: false,
    refetchOnMount: true,

    select: (response) => response?.data || [],
  });


  const total = useMemo(() => {
    return data?.total;
  }, [data]);

  const { filterKey, filteredItems, handleFilterChange } = useFilter(
    data?.suppliers ?? [],
    {
      filterKey: "all",
      filterOptions: ["all", "true", "false"],
      filterProperty: "is_active",
      storageKey: "category-active-filter",
    },
  );

  const supplieroptions = useMemo(() => {
    return (data?.suppliers ?? []).map((supplier) => ({
      value: supplier.id,
      label: supplier.name?.[i18n.language] ?? supplier.name?.en ?? "",
    }));
  }, [data?.suppliers, i18n.language]);


  const { search, setSearch, filteredData } = useSearch(filteredItems ?? [], [
    "name.en",
    "name.ar",
    "country",
    "city",
    "phone",
    "email",
    "tax_number",
  ]);

  const initialValues = useMemo(() => {
    const lang = i18n.language;
    if (modalMode === "edit" && modalData) {
      const {
        id,
        name,
        email,
        phone,
        country,
        city,
        tax_number,
        contact_person,
        notes,
        is_active,
      } = modalData;

      return {
        lang,
        id,
        name: name?.[lang] ?? "",
        email: email ?? "",
        phone: phone ?? "",
        country: country ?? "",
        city: city ?? "",
        tax_number: tax_number ?? "",
        contact_person: contact_person?.[lang] ?? "",
        notes: notes?.[lang] ?? "",
        is_active: Boolean(is_active),
      };
    }
    return {
      lang,
      name: "",
      email: "",
      phone: "",
      country: "",
      city: "",
      tax_number: "",
      contact_person: "",
      notes: "",
      is_active: true,
    };
  }, [modalMode, modalData, i18n]);

  const addItem = usePost({
    invalidateQueries: ["suppliers"],
    onSuccess: async () => {
      notify("done", "success", i18n.language);
      await refetch();
    },
    onError: () => {
      notify("something went wrong!", "error", i18n.language);
    },
  });

  const deleteItem = useDeleteMutation({
    invalidateQueries: ["suppliers"],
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
          url: `/suppliers/${deletedItem.id}`,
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
              url: "/suppliers",
              data: values,
            })
          : addItem.mutateAsync({
              url: `/suppliers/${modalData.id}`,
              data: { ...values, _method: "PUT" },
            });

      await request;

      closeModal();
      resetForm();
    } catch (error) {
        console.log(error.response?.status); 
        console.log(error.response?.data);
      console.error("Submission error:", error);
    } finally {
      setSubmitting(false);
    }
  };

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

  return {
    total,
    isFetched,
    refetch,
    filterKey,
    supplieroptions,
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
