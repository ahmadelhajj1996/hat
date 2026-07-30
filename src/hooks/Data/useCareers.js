import { useMemo } from "react";
import { usePost, useDeleteMutation, useGet } from "../useApi";
import notify from "../../utils/toastr";
import useSearch from "../useSearch";
import useConfirm from "../useConfirm";

export default function useCareers({
  modalMode,
  modalData,
  closeModal,
  i18n,
  id,
}) {
  const endpoint = useMemo(() => {
    if (!id) return "careers";
    return `careers?department_id=${id}`;
  }, [id]);

  const {
    data = [],
    isFetched,
    refetch,
  } = useGet(["careers", id], endpoint, {
    enabled: true,
    keepPreviousData: false,

    select: (response) => response?.data || [],
  });

  const careerOptions = data.map((career) => ({
    value: career.id,
    label: career.title?.[i18n.language] ?? career.title?.en ?? "",
  }));

  const { search, setSearch, filteredData } = useSearch(data ?? [], [
    "title.en",
    "title.ar",
    "description.en",
    "description.ar",
  ]);

  const initialValues = useMemo(() => {
    if (modalMode === "edit" && modalData) {
      const { title, description, is_active, min_salary, max_salary } =
        modalData;
      const lang = i18n.language;
      return {
        department_id: id,
        title: title?.[lang] ?? "",
        description: description?.[lang] ?? "",
        is_active: Boolean(is_active),
        max_salary,
        min_salary,
      };
    }

    return {
      department_id: id,
      title: "",
      description: "",
      is_active: true,
      min_salary: 0,
      max_salary: 0,
    };
  }, [modalMode, modalData, id, i18n]);

  const addItem = usePost({
    invalidateQueries: ["careers"],
    onSuccess: async () => {
      notify("done", "success", i18n.language);
      await refetch();
    },
    onError: () => {
      notify("something went wrong!", "error", i18n.language);
    },
  });

  const deleteItem = useDeleteMutation({
    invalidateQueries: ["careers"],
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
          url: `/careers/${deletedItem.id}`,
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
      console.log(values);

      const payload = {
        ...values,
        is_active: values.is_active === true,
      };

      const request =
        modalMode === "add"
          ? addItem.mutateAsync({
              url: "/careers",
              data: payload,
            })
          : addItem.mutateAsync({
              url: `/careers/${modalData.id}`,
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

  return {
    data,
    careerOptions,
    isFetched,
    refetch,
    search,
    setSearch,
    filteredData,
    initialValues,
    handleSubmit,
    addItem,
    confirmOpen,
    openConfirm,
    closeConfirm,
    confirm,

  };
}
