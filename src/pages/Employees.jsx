import { useEffect, useState } from "react";
import { Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate } from "react-router-dom";
import Breadcrumbs from "../components/sections/Breadcrumbs";
import Statistics from "../components/Statistics";
import Control from "../components/Control";
import Table from "../components/Table";
import Confirm from "../components/Confirm";
import { employeecols } from "../utils/columns";
import { useModal } from "../hooks/useModal";
import { useForm } from "../hooks/useForm";
import { useEmployees } from "../hooks/Data/useEmployees";

import EmployeesForm from "../components/reusableforms/EmployeesForm";
import {employeeSchema} from '../utils/validator'
function Employees() {
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const location =  useLocation()
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const { isOpen, modalMode, modalData, openModal, closeModal } = useModal();
  
  useEffect(() => {
    if (location.state?.openAdd) {
      openModal("add");
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.state , location.pathname , navigate , openModal]);


  

  const {
    total,
    search,
    setSearch,
    filteredData,
    initialValues,
    departmentOptions,
    handleSubmit,
    addItem,
    confirmOpen,
    handleDelete,
    closeConfirm,
    confirm,
  } = useEmployees({ modalMode, modalData, closeModal, i18n });

  const { formikProps } = useForm({
    onSubmit: handleSubmit,
    initialValues,
    validationSchema: employeeSchema
  });

  return (
    <>
      <Breadcrumbs title={"Employees"} />
      <div className="mt-14 flex flex-col gap-y-6 md:ms-18 ">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <Statistics
            items={[
              {
                icon: Users,
                title: total,
                description: "Total Employees",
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
          title="Add Employee.."
        />
        <div className="">
          <Table
            columns={employeecols}
            data={filteredData ?? []}
            rowsPerPage={rowsPerPage}
            actions={{ showView: true, showEdit: true, showDelete: true }}
            onView={(row) => navigate(`/employees/${row.id}`)}
            onEdit={(item) => openModal("edit", item)}
            onDelete={(row) => handleDelete(row)}
          />
        </div>
      </div>

      <EmployeesForm
        isOpen={isOpen}
        onClose={closeModal}
        modalMode={modalMode}
        formikProps={formikProps}
        isLoading={addItem.isPending}
        departmentOptions={departmentOptions}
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

export default Employees;