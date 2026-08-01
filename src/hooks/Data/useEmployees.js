import { useMemo } from "react";
import { usePost, useDeleteMutation, useGet } from "../useApi";
import notify from "../../utils/toastr";
import useConfirm from "../useConfirm";
import useSearch from "../useSearch";

export const useCareerOptions = (departmentId) => {
  // const department = departments?.find(
  //   (d) => String(d.id) === String(departmentId),
  // );

  const endpoint = useMemo(() => {
    if (!departmentId) return "careers";
    return `careers?department_id=${departmentId}`;
  }, [departmentId]);

  const { data = [] } = useGet(["careers", departmentId], endpoint, {
    enabled: true,
    keepPreviousData: false,

    select: (response) => response?.data || [],
  });

  console.log(data);

  // if (!department) return [];

  // return (department.careers ?? []).map((career) => ({
  //   value: career.id,
  //   label: career.title?.[language] ?? career.title?.en ?? "",
  // }));

  return {
    data,
  };
};

export const useEmployees = ({ modalMode, modalData, closeModal, i18n }) => {
  const { data: departments = [] } = useGet(["departments"], "departments", {
    enabled: true,
    keepPreviousData: false,

    select: (response) => response?.data || [],
  });

  const departmentOptions = useMemo(() => {
    const lang = i18n.language;
    return departments?.map((department) => ({
      value: department.id,
      label: department.name?.[lang] || "",
    }));
  }, [departments, i18n]);

  const {
    data = [],
    isFetched,
    refetch,
  } = useGet(["employees"], "employees", {
    enabled: true,
    keepPreviousData: false,

    select: (response) => response?.data || [],
  });

  const { search, setSearch, filteredData } = useSearch(data ?? [], [
    "name",
    "email",
    "code",
  ]);

  const total = data?.length ?? 0;

  const initialValues = useMemo(() => {
    if (modalMode === "edit" && modalData) {
      const {
        id,
        department_id,
        career_id,
        name,
        email,
        password,
        status,
        hire_date,
        salary,
        is_active,
      } = modalData;

      return {
        id,
        department_id: department_id ?? "",
        career_id: career_id ?? "",
        name: name ?? null,
        email: email ?? null,
        password: password ?? "",
        password_confirmation: password ?? "",
        status: status ?? "active",
        hire_date: hire_date ?? "",
        salary: salary ?? "",
        is_active: is_active ?? true,
      };
    }

    return {
      department_id: "",
      career_id: "",
      code: "",
      name: "",
      email: "",
      password: "",
      password_confirmation: "",
      status: "active",
      hire_date: "",
      salary: "",
      is_active:  true,
    };
  }, [modalMode, modalData]);

  const addItem = usePost({
    invalidateQueries: ["employees"],
    onSuccess: async () => {
      notify("done", "success", i18n.language);
      await refetch();
    },
    onError: () => {
      notify("something went wrong!", "error", i18n.language);
    },
  });

  // -----------------------
  // DELETE
  // -----------------------
  const deleteItem = useDeleteMutation({
    invalidateQueries: ["employees"],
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
          url: `/employees/${deletedItem.id}`,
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
      const payload = {
        ...values,
        is_active: values.is_active === true,
      };

      const request =
        modalMode === "add"
          ? addItem.mutateAsync({
              url: "/employees",
              data: payload,
            })
          : addItem.mutateAsync({
              url: `/employees/${modalData.id}`,
              data: { ...payload, _method: "PUT" },
            });

      await request;

      closeModal();
      resetForm();
    } catch (error) {
      console.error("Submission error:", error.response.data);
    } finally {
      setSubmitting(false);
    }
  };

  return {
    data,
    total,
    isFetched,
    refetch,
    search,
    setSearch,
    filteredData,

    departments,
    departmentOptions,
    initialValues,
    handleSubmit,
    addItem,
    confirmOpen,
    openConfirm,
    handleDelete: openConfirm, // alias so Employees.js's onDelete works
    closeConfirm,
    confirm,
  };
};
