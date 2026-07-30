import { useMemo } from "react";
import { usePost, useDeleteMutation, useGet } from "../useApi";
import notify from "../../utils/toastr";
import useConfirm from "../useConfirm";
import useSearch from "../useSearch";

export default function useCustomers({
  modalMode,
  modalData,
  closeModal,
  i18n,
}) {
  const {
    data = [],
    isFetched,
    refetch,
  } = useGet(["customers"], "customers", {
    enabled: true,
    keepPreviousData: false,
    refetchOnMount: true,

    select: (response) => response?.data || [],
  });

  const total = useMemo(() => {
    return data?.total;
  }, [data]);

  const { search, setSearch, filteredData } = useSearch(data?.customers ?? [], [
    "name.en",
    "name.ar",
  ]);

  const initialValues = useMemo(() => {
    const lang = i18n.language;
    if (modalMode === "edit" && modalData) {
      const {
        id,
        name,
        email,
        phone,
        address,
        city,
        country,
        tax_number,
        contact_person,
        notes,
        is_active,
      } = modalData;

      return {
        lang,
        id,
        name: name?.[lang] ?? "",
        email: email ?? null,
        phone: phone ?? null,
        address: address ?? null,
        city: city ?? null,
        country: country ?? null,
        tax_number: tax_number ?? null,
        contact_person: contact_person ?? null,
        notes: notes ?? null,
        is_active: Boolean(is_active),
      };
    }
    return {
      lang,
      name: "",
      email: "",
      phone: "",
      address: null,
      city: null,
      country: null,
      tax_number: null,
      contact_person: null,
      notes: null,
      is_active: true,
    };
  }, [modalMode, modalData, i18n]);

  const addItem = usePost({
    invalidateQueries: ["customers"],
    onSuccess: async () => {
      notify("done", "success", i18n.language);
      await refetch();
    },
    onError: () => {
      notify("something went wrong!", "error", i18n.language);
    },
  });

  const deleteItem = useDeleteMutation({
    invalidateQueries: ["customers"],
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
          url: `/customers/${deletedItem.id}`,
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
              url: "/customers",
              data: values,
            })
          : addItem.mutateAsync({
              url: `/customers/${modalData.id}`,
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
    if (row.products_count > 0) {
      notify("this category has products", "warning");
    } else openConfirm(row);
  };

  return {
    total,
    isFetched,
    refetch,
    search,
    setSearch,
    filteredData,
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
