import { useMemo } from "react";
import { usePost, useDeleteMutation, useGet } from "../useApi";
import notify from "../../utils/toastr";
import useConfirm from "../useConfirm";
import useSearch from "../useSearch";

export default function useWarehouses({
  modalMode,
  modalData,
  closeModal,
  i18n,
}) {
  const {
    data = [],
    isFetched,
    refetch,
  } = useGet(["warehouses"], "warehouses", {
    enabled: true,
    keepPreviousData: false,
    refetchOnMount: true,

    select: (response) => response?.data || [],
  });

  const total = useMemo(() => {
    return data?.total;
  }, [data]);

  const { search, setSearch, filteredData } = useSearch(
    data?.warehouses ?? [],
    ["name.en", "name.ar", "phone", "email", "address", "code"],
  );

  const warehouseoptions = useMemo(() => {
    return (data?.warehouses ?? []).map((warehouse) => ({
      value: warehouse.id,
      label: warehouse.name?.[i18n.language] ?? warehouse.name?.en ?? "",
    }));
  }, [data?.warehouses, i18n.language]);

  const initialValues = useMemo(() => {
    const lang = i18n.language;
    if (modalMode === "edit" && modalData) {
      const { id, name, email, phone, address, is_active } = modalData;

      return {
        lang,
        id,
        name: name?.[lang] ?? "",
        email: email ?? "",
        phone: phone ?? "",
        address: address?.[lang] ?? "",
        is_active: Boolean(is_active),
      };
    }
    return {
      lang,
      name: "",
      email: "",
      phone: "",
      address: "",
      is_active: true,
    };
  }, [modalMode, modalData, i18n]);

  const addItem = usePost({
    invalidateQueries: ["warehouses"],
    onSuccess: async () => {
      notify("done", "success", i18n.language);
      await refetch();
    },
    onError: () => {
      notify("something went wrong!", "error", i18n.language);
    },
  });

  const deleteItem = useDeleteMutation({
    invalidateQueries: ["warehouses"],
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

  const handleSubmit = async (values, { resetForm, setSubmitting }) => {
    try {
      const request =
        modalMode === "add"
          ? addItem.mutateAsync({
              url: "/warehouses",
              data: values,
            })
          : addItem.mutateAsync({
              url: `/warehouses/${modalData.id}`,
              data: { ...values, _method: "PUT" },
            });

      await request;

      closeModal();
      resetForm();
    } catch (error) {
      console.log(error.response?.status);
      console.log(error.response?.data);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = (row) => {
    if (row.products_count > 0) {
      notify("this category has products", "warning");
    } else openConfirm(row);
  };

  // const options = [
  //   { label: "All", value: "all" },
  //   { label: "Active", value: "true" },
  //   { label: "Inactive", value: "false" },
  // ];

  return {
    total,
    isFetched,
    refetch,
    search,
    setSearch,
    filteredData,
    warehouseoptions,
    initialValues,
    handleSubmit,
    addItem,
    handleDelete,
    confirmOpen,
    openConfirm,
    closeConfirm,
    confirm,
  };
}
