import { useState } from "react";
import { Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import Breadcrumbs from "../components/sections/Breadcrumbs";
import Statistics from "../components/Statistics";
import Control from "../components/Control";
import Table from "../components/Table";
import Confirm from "../components/Confirm";
import { departmentcols } from "../utils/columns";
import { useModal } from "../hooks/useModal";
import { useForm } from "../hooks/useForm";
import useDepartments from '../hooks/Data/useDepartments'

import DepartmentsForm from "../components/reusableforms/DepartmentsForm";
import { departmentSchema } from "../utils/validator";

function Departments() {
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const { isOpen, modalMode, modalData, openModal, closeModal } = useModal();

  const {
    total,
    search,
    setSearch,
    filteredData,
    initialValues,
    handleSubmit,
    confirmOpen,
    handleDelete,
    closeConfirm,
    confirm,
  } = useDepartments({ modalMode, modalData, closeModal, i18n });

  const { formikProps } = useForm({
    onSubmit: handleSubmit,
    initialValues,
    validationSchema: departmentSchema,
  });

  return (
    <>
      <Breadcrumbs title={"useDepartments"} />
      <div className="mt-14 flex flex-col gap-y-6 md:ms-18 ">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <Statistics
            items={[
              {
                icon: Users,
                title: total,
                description: "Total useDepartments",
                type: "info",
              },
            ]}
          />
        </div>

        <Control
          rowsPerPage={rowsPerPage}
          search={search}
          setSearch={setSearch}
          setRowsPerPage={setRowsPerPage}
          onClickPostfix={() => console.log("Postfix Clicked")}
          exportExcel={() => console.log("exported")}
          exportPdf={() => console.log("pdf version")}
          onAdd={() => openModal("add")}
          title="Add Department"
        />
        <div className="">
          <Table
            columns={departmentcols}
            data={filteredData ?? []}
            rowsPerPage={rowsPerPage}
            actions={{ showView: true, showEdit: true, showDelete: true }}
            onView={(row) => navigate(`/departments/${row.id}/careers`)}
            onEdit={(item) => openModal("edit", item)}
            onDelete={(row) => handleDelete(row)}
          />
        </div>
      </div>

      <DepartmentsForm
        isOpen={isOpen}
        onClose={closeModal}
        modalMode={modalMode}
        formikProps={formikProps}
        // isLoading={addItem.isPending}
      />

      <Confirm
        isOpen={confirmOpen}
        title={"?"}
        note="You cant retreive this item!."
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={confirm}
        onClose={closeConfirm}
        className=" bg-rose-500 hover:bg-rose-600"
      />
    </>
  );
}

export default Departments;
